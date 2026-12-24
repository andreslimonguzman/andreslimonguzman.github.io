import bpy, sys, math, random, time, json
from mathutils import Vector, noise
A=dict(a.split('=') for a in sys.argv[1:] if '=' in a)
W=int(A.get('w',960));H=int(A.get('h',600));S=int(A.get('s',64));OUT=A.get('out','/tmp/x.png')
SHOT=A.get('shot','wide');LAMP=float(A.get('lamp',1));CAMX=float(A.get('dx',0));FOG=float(A.get('fog',0.0));THR=float(A.get('thr',0.03))
UI=A.get('ui');random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;D=bpy.data
# ---------- helpers
def obj(name,v,f,mat=None,smooth=True,bevel=0,seg=3):
    m=D.meshes.new(name);m.from_pydata(v,[],f);m.update()
    if smooth: m.shade_smooth()
    o=D.objects.new(name,m);sc.collection.objects.link(o)
    if mat:m.materials.append(mat)
    if bevel:
        b=o.modifiers.new('b','BEVEL');b.width=bevel;b.segments=seg;b.limit_method='ANGLE'
        b.harden_normals=True
    return o
def box(name,sx,sy,sz,loc,mat,bevel=.002,rot=0,smooth=True):
    x,y,z=sx/2,sy/2,sz/2
    v=[(a*x,b*y,c*z) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=obj(name,v,f,mat,smooth,bevel);o.location=loc;o.rotation_euler=(0,0,rot);return o
def smoothprof(p,n=6):
    # catmull-rom; repeated points make a crisp corner
    out=[]
    for i in range(len(p)-1):
        a,b,c,d=p[max(i-1,0)],p[i],p[i+1],p[min(i+2,len(p)-1)]
        for k in range(n):
            t=k/n
            out.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return out+[p[-1]]
def lathe(name,prof,mat,seg=160,flute=None,loc=(0,0,0)):
    v=[];f=[];n=len(prof)
    for i in range(seg):
        a=2*math.pi*i/seg
        for j,(r,z) in enumerate(prof):
            rr=r+(flute(a,j,r,z) if flute else 0)
            v.append((rr*math.cos(a),rr*math.sin(a),z))
    for i in range(seg):
        for j in range(n-1):
            k=(i+1)%seg
            f.append((i*n+j,k*n+j,k*n+j+1,i*n+j+1))
    o=obj(name,v,f,mat);o.location=loc;return o
def mat(name):
    m=D.materials.new(name);m.use_nodes=True;nt=m.node_tree
    return m,nt,nt.nodes['Principled BSDF'] if 'Principled BSDF' in nt.nodes else None
def N(nt,t,**k):
    n=nt.nodes.new(t)
    for a,b in k.items():
        if a.startswith('i_'): n.inputs[a[2:].replace('_',' ')].default_value=b
        else:setattr(n,a,b)
    return n
def ramp(nt,stops):
    r=N(nt,'ShaderNodeValToRGB');e=r.color_ramp.elements
    while len(e)<len(stops):e.new(.5)
    for x,(p,c) in zip(e,stops):x.position=p;x.color=(*c,1) if len(c)==3 else c
    return r
def mapped(nt,scale):
    t=N(nt,'ShaderNodeTexCoord');m=N(nt,'ShaderNodeMapping');m.inputs['Scale'].default_value=scale
    nt.links.new(t.outputs['Object'],m.inputs['Vector']);return m,t
# ---------- materials
def brass(name='brass',rough=(.15,.30),tint=((.60,.39,.17),(.74,.51,.25))):
    m,nt,b=mat(name);L=nt.links.new
    mp,_=mapped(nt,(1,1,1));n=N(nt,'ShaderNodeTexNoise',i_Scale=38,i_Detail=8,i_Roughness=.65);L(mp.outputs[0],n.inputs['Vector'])
    c=ramp(nt,[(.35,tint[0]),(.62,tint[1])]);L(n.outputs['Fac'],c.inputs[0]);L(c.outputs[0],b.inputs['Base Color'])
    r=ramp(nt,[(.3,(rough[0],)*3),(.75,(rough[1],)*3)]);L(n.outputs['Fac'],r.inputs[0]);L(r.outputs[0],b.inputs['Roughness'])
    # lathe lines
    mp2,_=mapped(nt,(.6,.6,900));n2=N(nt,'ShaderNodeTexNoise',i_Scale=2,i_Detail=2);L(mp2.outputs[0],n2.inputs['Vector'])
    bu=N(nt,'ShaderNodeBump',i_Strength=.10,i_Distance=.0004);L(n2.outputs['Fac'],bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal'])
    b.inputs['Metallic'].default_value=1;return m
def glass(name='glass',col=(.97,.98,.97),rough=0,ior=1.5):
    m,nt,b=mat(name);b.inputs['Base Color'].default_value=(*col,1);b.inputs['Transmission Weight'].default_value=1
    b.inputs['Roughness'].default_value=rough;b.inputs['IOR'].default_value=ior;return m
def wood():
    m,nt,b=mat('walnut');L=nt.links.new
    t=N(nt,'ShaderNodeTexCoord');oi=N(nt,'ShaderNodeObjectInfo')
    add=N(nt,'ShaderNodeVectorMath',operation='ADD');mul=N(nt,'ShaderNodeVectorMath',operation='SCALE');mul.inputs['Scale'].default_value=9
    L(oi.outputs['Random'],mul.inputs[0]);L(t.outputs['Object'],add.inputs[0]);L(mul.outputs[0],add.inputs[1])
    def mapv(s):
        q=N(nt,'ShaderNodeMapping');q.inputs['Scale'].default_value=s;L(add.outputs[0],q.inputs['Vector']);return q
    big=N(nt,'ShaderNodeTexNoise',i_Scale=3.2,i_Detail=3,i_Distortion=.9);L(mapv((.55,5,5)).outputs[0],big.inputs['Vector'])
    # cathedral rings: sine of the low frequency field
    ms=N(nt,'ShaderNodeMath',operation='MULTIPLY');ms.inputs[1].default_value=95;L(big.outputs['Fac'],ms.inputs[0])
    si=N(nt,'ShaderNodeMath',operation='SINE');L(ms.outputs[0],si.inputs[0])
    mr=N(nt,'ShaderNodeMapRange');mr.inputs['From Min'].default_value=-1;L(si.outputs[0],mr.inputs['Value'])
    fine=N(nt,'ShaderNodeTexNoise',i_Scale=30,i_Detail=6,i_Roughness=.7);L(mapv((.35,14,14)).outputs[0],fine.inputs['Vector'])
    mx=N(nt,'ShaderNodeMix',data_type='FLOAT');mx.inputs[0].default_value=.62;L(mr.outputs[0],mx.inputs[2]);L(fine.outputs['Fac'],mx.inputs[3])
    c=ramp(nt,[(.30,(.011,.005,.0026)),(.5,(.055,.026,.0125)),(.70,(.155,.078,.038))]);L(mx.outputs[0],c.inputs[0])
    hs=N(nt,'ShaderNodeHueSaturation');vr=N(nt,'ShaderNodeMapRange');vr.inputs['To Min'].default_value=.65;vr.inputs['To Max'].default_value=1.25
    L(oi.outputs['Random'],vr.inputs['Value']);L(vr.outputs[0],hs.inputs['Value']);L(c.outputs[0],hs.inputs['Color']);L(hs.outputs[0],b.inputs['Base Color'])
    pores=N(nt,'ShaderNodeTexNoise',i_Scale=60,i_Detail=2);L(mapv((.25,16,16)).outputs[0],pores.inputs['Vector'])
    pr=ramp(nt,[(.33,(0,0,0)),(.45,(1,1,1))]);L(pores.outputs['Fac'],pr.inputs[0])
    bu=N(nt,'ShaderNodeBump',i_Strength=.35,i_Distance=.0006);L(pr.outputs[0],bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal'])
    sm=N(nt,'ShaderNodeTexNoise',i_Scale=7,i_Detail=7,i_Roughness=.7);L(mapv((1,1.6,1)).outputs[0],sm.inputs['Vector'])
    rr=ramp(nt,[(.3,(.24,)*3),(.7,(.52,)*3)]);L(sm.outputs['Fac'],rr.inputs[0]);L(rr.outputs[0],b.inputs['Roughness'])
    return m
def cloth(name,c1,scale=900,rough=.95):
    m,nt,b=mat(name);L=nt.links.new;b.inputs['Roughness'].default_value=rough;b.inputs['Sheen Weight'].default_value=.25
    t=N(nt,'ShaderNodeTexCoord');h=None
    outs=[]
    for d in('X','Y'):
        w=N(nt,'ShaderNodeTexWave',i_Scale=scale/ (2*math.pi),i_Distortion=1.2,i_Detail=2);w.bands_direction=d;w.inputs['Detail Scale'].default_value=2;L(t.outputs['Object'],w.inputs['Vector']);outs.append(w)
    mx=N(nt,'ShaderNodeMath',operation='ADD');L(outs[0].outputs['Fac'],mx.inputs[0]);L(outs[1].outputs['Fac'],mx.inputs[1])
    bu=N(nt,'ShaderNodeBump',i_Strength=.5,i_Distance=.0005);L(mx.outputs[0],bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal'])
    cr=ramp(nt,[(.2,tuple(x*.45 for x in c1)),(1,c1)]);dv=N(nt,'ShaderNodeMath',operation='MULTIPLY');dv.inputs[1].default_value=.5;L(mx.outputs[0],dv.inputs[0]);L(dv.outputs[0],cr.inputs[0]);L(cr.outputs[0],b.inputs['Base Color'])
    return m
def emit(name,col,s):
    m=D.materials.new(name);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear()
    e=N(nt,'ShaderNodeEmission');e.inputs[0].default_value=(*col,1);e.inputs[1].default_value=s
    o=N(nt,'ShaderNodeOutputMaterial');nt.links.new(e.outputs[0],o.inputs[0]);return m
def opal():
    m=D.materials.new('opal');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();L=nt.links.new
    tr=N(nt,'ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=(.90,.74,.55,1)
    di=N(nt,'ShaderNodeBsdfDiffuse');di.inputs[0].default_value=(.80,.76,.70,1)
    gl=N(nt,'ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.09
    a=N(nt,'ShaderNodeMixShader');a.inputs[0].default_value=.22;L(tr.outputs[0],a.inputs[1]);L(di.outputs[0],a.inputs[2])
    rf=N(nt,'ShaderNodeBsdfRefraction');rf.inputs[0].default_value=(.95,.78,.58,1);rf.inputs['Roughness'].default_value=.8;rf.inputs['IOR'].default_value=1.4
    a2=N(nt,'ShaderNodeMixShader');a2.inputs[0].default_value=.38;L(a.outputs[0],a2.inputs[1]);L(rf.outputs[0],a2.inputs[2]);a=a2
    fr=N(nt,'ShaderNodeFresnel');fr.inputs[0].default_value=1.5
    b=N(nt,'ShaderNodeMixShader');gm=N(nt,'ShaderNodeNewGeometry');iv=N(nt,'ShaderNodeMath',operation='SUBTRACT');iv.inputs[0].default_value=1;L(gm.outputs['Backfacing'],iv.inputs[1]);ml=N(nt,'ShaderNodeMath',operation='MULTIPLY');L(fr.outputs[0],ml.inputs[0]);L(iv.outputs[0],ml.inputs[1]);L(ml.outputs[0],b.inputs[0]);L(a.outputs[0],b.inputs[1]);L(gl.outputs[0],b.inputs[2])
    o=N(nt,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
BR=brass();GL=glass();WD=wood();OP=opal()
BLK,_,b=mat('blk');b.inputs['Base Color'].default_value=(.008,.008,.009,1);b.inputs['Roughness'].default_value=.45

E=float(A.get('e',0));LX=LY=0
def part(n,dz):
    for o in sc.objects:
        if o.name==n:o.location.z+=dz*E
base=[(0,0),(.066,0),(.066,0),(.0675,.0015),(.0675,.010),(.0665,.0125),(.0665,.0125),(.058,.0145),(.030,.0175),(.0135,.024),(.0135,.024),(0,.024)]
lathe('plato',smoothprof(base,6),BR,192)
tallo=[(0,.024),(.0125,.024),(.0125,.024),(.0088,.036),(.0072,.06),(.0068,.12),(.0068,.175),(.0072,.186),(.0072,.186),(.0125,.188),(.0135,.191),(.0125,.194),(.0085,.196),(.0085,.196),(0,.196)]
lathe('tallo',smoothprof(tallo,6),BR,192)
soc=[(0,.196),(.0085,.196),(.0085,.196),(.0085,.214),(.015,.217),(.015,.217),(.015,.226),(.015,.226),(0,.226)]
lathe('soq',smoothprof(soc,5),BR,128)
BL=glass('bulbo',(1,.97,.92),.25,1.2)
nt=BL.node_tree;bb=nt.nodes['Principled BSDF'];bb.inputs['Transmission Weight'].default_value=.35;bb.inputs['Base Color'].default_value=(.93,.90,.84,1);bb.inputs['Emission Color'].default_value=(1,.62,.32,1);bb.inputs['Emission Strength'].default_value=float(A.get('glow',.9))
bul=[(0,.226),(.0085,.226),(.0085,.226),(.0095,.232),(.017,.245),(.0205,.258),(.0175,.271),(.009,.278),(0,.2795)]
lathe('foco',smoothprof(bul,8),BL,128)
R=.098;zc=.205;hh=.086
o_=[(R*math.sin(a),zc+hh*math.cos(a)) for a in[math.radians(d) for d in range(8,95,4)]]
lip=[(R*.985,zc-.0095),(R*.965,zc-.0098)]
i_=[((R-.004)*math.sin(a),zc+(hh-.004)*math.cos(a)) for a in[math.radians(d) for d in range(93,7,-4)]]
lathe('dome',smoothprof(o_+lip+i_,3),OP,192)
fin=[(0,.309),(.004,.3085),(.0062,.305),(.0062,.301),(.004,.2975),(.0045,.2955),(.0045,.2955),(.0185,.2935),(.0195,.2915),(.0185,.286),(0,.286)]
lathe('finial',smoothprof(fin,5),BR,96)
part('tallo',.045);part('soq',.085);part('foco',.115);part('dome',.215);part('finial',.265)
l=D.lights.new('bulb','POINT');l.energy=1.0*(1-min(1,E*3));l.color=(1,.62,.32);l.shadow_soft_size=.021;o=D.objects.new('bulb',l);sc.collection.objects.link(o);o.location=(0,0,.247)
PAP,_,b=mat('papel');b.inputs['Base Color'].default_value=(.74,.68,.58,1);b.inputs['Roughness'].default_value=.95
# ciclorama
v=[];f=[];pr=[(-3,0)]+[(1.2+.6*math.sin(t*math.pi/24),.6-.6*math.cos(t*math.pi/24)) for t in range(13)]+[(1.8,4)]
for x in(-5,5):
    for yy,zz in pr:v.append((x,yy,zz))
n=len(pr);obj('ciclo',v,[(i,i+1,n+i+1,n+i) for i in range(n-1)],PAP)
def area(n,loc,tg,sz,en,col):
    l=D.lights.new(n,'AREA');l.size=sz;l.energy=en;l.color=col;o=D.objects.new(n,l);sc.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector(tg)-o.location).to_track_quat('-Z','Y').to_euler();o.visible_camera=False
area('soft',(-1.1,-.9,1.3),(0,0,.25),.9,26,(1,.95,.88));area('rim',(1.2,.5,.7),(0,0,.25),.5,9,(1,.86,.70));area('front',(.5,-2,.6),(0,0,.2),1.2,8,(.92,.95,1))
wd=D.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes.get('Background') or N(wd.node_tree,'ShaderNodeBackground');bg.inputs[0].default_value=(.30,.28,.25,1);bg.inputs[1].default_value=.55
D.objects['ciclo'].visible_camera=False;sc.render.film_transparent=True
PZ=A.get('p')
if PZ:
    for o in sc.objects:
        if o.type=='MESH' and o.name not in(PZ,'ciclo'):o.hide_render=True
cd=D.cameras.new('c');cam=D.objects.new('c',cd);sc.collection.objects.link(cam);sc.camera=cam
cd.type='ORTHO';cd.ortho_scale=.36;cam.location=(0,-3,.155);cam.rotation_euler=(math.pi/2,0,0)
if H>W:cd.sensor_fit='VERTICAL'
# ---------- render
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=S;cy.use_adaptive_sampling=True;cy.adaptive_threshold=THR
cy.use_denoising=A.get('dn','1')=='1';cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.denoising_prefilter='ACCURATE'
cy.max_bounces=14;cy.transmission_bounces=12;cy.glossy_bounces=6;cy.diffuse_bounces=4;cy.volume_bounces=1;cy.sample_clamp_indirect=6;cy.blur_glossy=.6
cy.use_light_tree=True;cy.use_guiding=A.get('guide','0')=='1';cy.seed=int(A.get('seed',0))
r=sc.render;r.resolution_x=W;r.resolution_y=H;r.threads_mode='AUTO';r.filepath=OUT;r.image_settings.file_format='OPEN_EXR';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='16'
sc.view_settings.view_transform='AgX';sc.view_settings.look=A.get('look','AgX - Medium High Contrast');sc.view_settings.exposure=float(A.get('ev',0))
t=time.time();bpy.ops.render.render(write_still=True);print('RENDER_S',round(time.time()-t,1),W,H,S)
if 'blend' in A:bpy.ops.wm.save_as_mainfile(filepath=A['blend'])
