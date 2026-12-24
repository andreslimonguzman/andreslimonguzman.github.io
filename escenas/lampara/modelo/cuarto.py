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
# ---------- table
y=-1.1;
for i in range(12):
    w=random.uniform(.13,.17);box(f'pl{i}',2.6,w-.0006,.035,(random.uniform(-.1,.1),y+w/2,-.0175),WD,.0016);y+=w
    if y>.42:break
TY=y
# ---------- lamp
LX,LY=.17,.06
base=[(0,0),(.066,0),(.066,0),(.0675,.0015),(.0675,.010),(.0665,.0125),(.0665,.0125),(.058,.0145),(.030,.0175),(.0135,.024),(.0088,.036),(.0072,.06),(.0068,.12),(.0068,.175),(.0072,.186),(.0072,.186),(.0125,.188),(.0135,.191),(.0125,.194),(.0085,.196),(.0085,.196),(.0085,.214),(.015,.217),(.015,.217),(.015,.226),(.015,.226),(0,.226)]
lathe('lampbase',smoothprof(base,6),BR,192,loc=(LX,LY,0))
# opal mushroom dome with rolled lip and thickness
R=.098;zc=.205;hh=.086
o_=[(R*math.sin(a),zc+hh*math.cos(a)) for a in[math.radians(d) for d in range(8,95,4)]]
lip=[(R*.985,zc-.0095),(R*.965,zc-.0098)]
i_=[((R-.004)*math.sin(a),zc+(hh-.004)*math.cos(a)) for a in[math.radians(d) for d in range(93,7,-4)]]
lathe('dome',smoothprof(o_+lip+i_,3),OP,192,loc=(LX,LY,0))
fin=[(0,.309),(.004,.3085),(.0062,.305),(.0062,.301),(.004,.2975),(.0045,.2955),(.0045,.2955),(.0185,.2935),(.0195,.2915),(.0185,.286),(0,.286)]
lathe('finial',smoothprof(fin,5),BR,96,loc=(LX,LY,0))
if LAMP>0:
    l=D.lights.new('bulb','POINT');l.energy=4.2*LAMP;l.color=(1,.56,.24);l.shadow_soft_size=.021
    o=D.objects.new('bulb',l);sc.collection.objects.link(o);o.location=(LX,LY,.247)
# cord along the table, off the back
cu=D.curves.new('cord','CURVE');cu.dimensions='3D';cu.bevel_depth=.0024;cu.bevel_resolution=6;sp=cu.splines.new('BEZIER')
P=[(LX+.06,LY+.01,.0035),(LX+.16,LY+.06,.0026),(LX+.27,LY+.03,.0026),(LX+.42,LY+.16,.0026),(LX+.5,TY+.02,.0)]
sp.bezier_points.add(len(P)-1)
for q,p in zip(sp.bezier_points,P):q.co=p;q.handle_left_type=q.handle_right_type='AUTO'
co=D.objects.new('cord',cu);sc.collection.objects.link(co);cu.materials.append(cloth('cordcloth',(.05,.035,.025),2500))
# ---------- fluted tumbler with a finger of amber
GX,GY=-.045,-.045
def flute(a,j,r,z):
    return -max(0,.0013*abs(math.sin(a*13))**.8-.0013*max(0,(z-.058)/.010)**2-.0013*max(0,(.017-z)/.006)**2) if j<nout else 0
op=smoothprof([(0,0),(.028,0),(.0325,.0012),(.0345,.004),(.0352,.012),(.0368,.045),(.0380,.084),(.0380,.084)],7);nout=len(op)
ip=smoothprof([(.0376,.0852),(.0370,.0846),(.0366,.082),(.0353,.045),(.0338,.017),(.031,.0125),(.024,.011),(0,.0108)],7)
lathe('tumbler',op+ip,GL,336,flute,(GX,GY,0))
AM=glass('amber',(.86,.47,.13),0,1.36)
liq=smoothprof([(0,.01075),(.024,.0109),(.031,.0124),(.03385,.017),(.0346,.030),(.0347,.0312),(.0342,.0306),(.0342,.0306),(0,.0304)],5)
lathe('liquid',liq,AM,200,loc=(GX,GY,0))
# ---------- two linen books
def book(x,y,z,w,d,h,rot,col,nm):
    c=cloth(nm,col,2600);pg,nt,b=mat(nm+'pg');L=nt.links.new
    mp,_=mapped(nt,(3,3,1500));n=N(nt,'ShaderNodeTexNoise',i_Scale=1.3,i_Detail=2);L(mp.outputs[0],n.inputs['Vector'])
    r=ramp(nt,[(.3,(.20,.165,.115)),(.65,(.50,.43,.32))]);L(n.outputs[0],r.inputs[0]);L(r.outputs[0],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.9
    bu=N(nt,'ShaderNodeBump',i_Strength=.5,i_Distance=.0006);L(n.outputs[0],bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal'])
    e=D.objects.new(nm,None);sc.collection.objects.link(e);e.location=(x,y,z);e.rotation_euler=(0,0,rot)
    t=.0026
    for o in(box(nm+'b',w,d,t,(0,0,t/2),c,.0009),box(nm+'t',w,d,t,(0,0,h-t/2),c,.0009),box(nm+'p',w-.007,d-.008,h-2*t,(.0018,0,h/2),pg,.0004),box(nm+'s',.0034,d,h,(-w/2,0,h/2),c,.0014)):o.parent=e
book(-.235,.055,0,.155,.222,.024,.22,(.060,.078,.070),'bk1')
book(-.228,.050,.0242,.135,.200,.017,.36,(.21,.085,.05),'bk2')
# ---------- window wall behind
FR,_,b=mat('frame');b.inputs['Base Color'].default_value=(.018,.016,.015,1);b.inputs['Roughness'].default_value=.5
YW=.95
box('sill',4,.18,.05,(0,YW,-.12),FR,.004)
for x in(-.62,.42,1.5):box('mul',.055,.06,2.4,(x,YW,1.05),FR,.006)
box('rail',4,.05,.045,(0,YW,.62),FR,.006)
WALL,_,b=mat('wall');b.inputs['Base Color'].default_value=(.03,.028,.027,1);b.inputs['Roughness'].default_value=.9
box('below',5,.05,1.2,(0,YW+.02,-.74),WALL,0)
# curtain
v=[];f=[];nx,nz=260,40
for i in range(nx+1):
    for k in range(nz+1):
        u=i/nx;w=k/nz;x=-1.25+u*.62*(1+.04*math.sin(w*3));ph=u*62+1.6*math.sin(u*9)
        v.append((x,.80+.035*math.sin(ph)*(1-.25*w)+.012*math.sin(ph*2.3+1)+.01*noise.noise((u*8,w*3,0)),-.6+w*2.2))
for i in range(nx):
    for k in range(nz):a=i*(nz+1)+k;f.append((a,a+nz+1,a+nz+2,a+1))
obj('curtain',v,f,cloth('linen',(.085,.075,.066),700))
# outside: dusk gradient, roofs, lights
m=D.materials.new('sky');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();L=nt.links.new
t=N(nt,'ShaderNodeTexCoord');sx=N(nt,'ShaderNodeSeparateXYZ');L(t.outputs['Generated'],sx.inputs[0])
c=ramp(nt,[(.30,(.095,.070,.062)),(.42,(.050,.060,.085)),(.62,(.018,.030,.056)),(1,(.006,.011,.024))]);L(sx.outputs['Z'],c.inputs[0])
nn=N(nt,'ShaderNodeTexNoise',i_Scale=5,i_Detail=5);mm=N(nt,'ShaderNodeMapping');mm.inputs['Scale'].default_value=(1,1,4);L(t.outputs['Generated'],mm.inputs[0]);L(mm.outputs[0],nn.inputs['Vector'])
e=N(nt,'ShaderNodeEmission');mu=N(nt,'ShaderNodeMath',operation='MULTIPLY');mu.inputs[1].default_value=3.2;L(nn.outputs['Fac'],mu.inputs[0]);L(mu.outputs[0],e.inputs[1]);L(c.outputs[0],e.inputs[0])
o=N(nt,'ShaderNodeOutputMaterial');L(e.outputs[0],o.inputs[0])
obj('sky',[(-16,18,-4),(16,18,-4),(16,18,9),(-16,18,9)],[(0,1,2,3)],m,False)
for q,(yy,zz,amp,col) in enumerate([(17,.95,1.5,(.020,.029,.046)),(15.5,.15,1.0,(.0105,.0155,.025)),(13.8,-.75,.65,(.0045,.0066,.0105))]):
    v=[];f=[];n=900
    for i in range(n+1):
        x=-13+26*i/n;z=zz+amp*noise.fractal((x*.16+q*7.3,q*3.1,0),1.0,2.1,3)
        if q>0: z+=(.10 if q==1 else .26)*abs(noise.noise((x*(9 if q==1 else 4.2),q,1)))*(1.6 if q==2 else 1)
        v+=[(x,yy,-6),(x,yy,z)]
    f=[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)]
    obj('ridge',v,f,emit('rg%d'%q,col,1.0),False)
cols=[((1,.55,.22),1),((1,.68,.38),1),((1,.42,.14),.8),((.85,.90,1),.45)]
for i in range(34):
    c,g=random.choices(cols,[5,4,3,1])[0];yy=random.uniform(8,13)
    s=random.uniform(.006,.017)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=s,location=(random.gauss(-1.2,2.2)*yy/9,yy,-.98+.30*abs(random.gauss(0,1))-.35*(yy-10)/5))
    bpy.context.object.data.materials.append(emit('l',c,random.choice((5,8,14,22,55))*g))
# window light: cool dusk
l=D.lights.new('win','AREA');l.shape='RECTANGLE';l.size=2.2;l.size_y=1.3;l.energy=float(A.get('win',2.2));l.color=(.42,.60,1)
o=D.objects.new('win',l);sc.collection.objects.link(o);o.location=(-.35,1.25,.75);o.rotation_euler=(math.radians(-72),0,0);o.visible_camera=False
l=D.lights.new('key','AREA');l.size=.5;l.energy=float(A.get('key',2.4));l.color=(1,.70,.44);o=D.objects.new('key',l);sc.collection.objects.link(o);o.location=(-1.15,-.05,.75);o.rotation_euler=(Vector((-.15,.0,0))-o.location).to_track_quat('-Z','Y').to_euler();o.visible_camera=False
# weak fill (room bounce)
l=D.lights.new('fill','AREA');l.size=1.6;l.energy=float(A.get('fill',1.1));l.color=(1,.80,.62);o=D.objects.new('fill',l);sc.collection.objects.link(o);o.location=(-1.3,-1.6,1.2);o.rotation_euler=(math.radians(50),0,math.radians(-40));o.visible_camera=False
wd=D.worlds.new('w');sc.world=wd;wd.use_nodes=True;bg=wd.node_tree.nodes.get('Background') or N(wd.node_tree,'ShaderNodeBackground');bg.inputs[0].default_value=(.002,.003,.005,1);bg.inputs[1].default_value=1
if FOG>0:
    m=D.materials.new('fog');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear()
    vs=N(nt,'ShaderNodeVolumeScatter');vs.inputs['Density'].default_value=FOG;vs.inputs['Anisotropy'].default_value=.45
    o=N(nt,'ShaderNodeOutputMaterial');nt.links.new(vs.outputs[0],o.inputs['Volume']);box('fogbox',3.2,2.6,2,(0,-.4,.6),m,0)
exec(open(A['extra']).read()) if 'extra' in A else None

SET=A.get('set','all')
def em(mname,k):
    for n in D.materials[mname].node_tree.nodes:
        if n.type=='EMISSION':
            if n.inputs[1].is_linked:
                for l in list(D.materials[mname].node_tree.links):
                    if l.to_socket==n.inputs[1]:D.materials[mname].node_tree.links.remove(l)
            n.inputs[1].default_value*=0 if k==0 else 1
if SET!='all':
    Lt={o.name:o for o in sc.objects if o.type=='LIGHT'}
    keep={'lamp':['bulb'],'dusk':['win','fill'],'city':[],'dawn':['win','key','fill'],'mask':['win']}[SET]
    for n,o in Lt.items():
        if n not in keep:o.data.energy=0
    if SET in('lamp','city','mask'):
        for q in('sky','rg0','rg1','rg2'):em(q,0)
    if SET!='city':
        for m in D.materials:
            if m.name=='l' or m.name.startswith('l.'):em(m.name,0)
    if SET=='dawn':
        nt=D.materials['sky'].node_tree
        for n in nt.nodes:
            if n.type=='VALTORGB':
                for e,c in zip(n.color_ramp.elements,[(1.0,.46,.20),(.86,.47,.29),(.44,.40,.42),(.17,.24,.36)]):e.color=(*c,1)
        for q,c in(('rg0',(.36,.25,.23)),('rg1',(.14,.105,.115)),('rg2',(.036,.030,.036))):D.materials[q].node_tree.nodes['Emission'].inputs[0].default_value=(*c,1)
        Lt['win'].data.energy=16;Lt['win'].data.color=(1,.78,.60);Lt['fill'].data.energy=4;Lt['fill'].data.color=(.9,.9,1);Lt['key'].data.energy=2
        su=D.lights.new('sun','SUN');su.energy=5.5;su.angle=.03;su.color=(1,.66,.40);o=D.objects.new('sun',su);sc.collection.objects.link(o);o.rotation_euler=(Vector((.55,-1,-.42))).to_track_quat('-Z','Y').to_euler()
        for n in('sky','ridge','ridge.001','ridge.002'):
            if n in D.objects:D.objects[n].visible_shadow=False
    if 0:
        sc.render.film_transparent=True
        for o in []:
            if o.name=='sky' or o.name.startswith('ridge') or (o.type=='MESH' and o.name.startswith('Sphere')):o.hide_render=True
LAY=A.get('lay','all')
FAR=lambda o:o.type=='MESH' and (o.name=='sky' or o.name.startswith('ridge') or o.name.startswith('Sphere'))
if LAY!='all':
    for o in list(sc.objects):
        if LAY=='fg' and FAR(o):o.visible_camera=False
        if LAY=='bg' and o.type=='MESH' and not FAR(o):o.hide_render=True
        if LAY=='bg' and o.type=='CURVE':o.hide_render=True
    if LAY=='fg':sc.render.film_transparent=True
# ---------- camera
cd=D.cameras.new('c');cam=D.objects.new('c',cd);sc.collection.objects.link(cam);sc.camera=cam
if SHOT=='wide':loc,tgt,foc,lens,fst=(-.03+CAMX,-1.42,.235),(-.045,0,.142),(.10,-.02,.17),72,2.8
elif SHOT=='tall':loc,tgt,foc,lens,fst=(.03+CAMX,-1.50,.235),(.070,0,.155),(.10,-.02,.17),78,2.8
elif SHOT=='close':loc,tgt,foc,lens,fst=(-.18+CAMX,-.55,.12),(.02,0,.075),(GX,GY-.03,.05),75,2.4
elif SHOT=='cel':loc,tgt,foc,lens,fst=(.02,-1.62,.26),(.075,0,.215),(.10,-.02,.17),62,2.8
elif SHOT=='domo':loc,tgt,foc,lens,fst=(.10,-.70,.205),(.075,.05,.235),(.16,-.035,.25),66,2.4
elif SHOT=='cdomo':loc,tgt,foc,lens,fst=(.10,-.95,.215),(.165,.05,.275),(.16,-.035,.25),70,2.4
elif SHOT=='cclose':loc,tgt,foc,lens,fst=(-.16,-.72,.15),(.012,0,.135),(GX,GY-.03,.05),70,2.4
elif SHOT=='phone':loc,tgt,foc,lens,fst=eval(A['cam'])
loc,tgt,foc=map(Vector,(loc,tgt,foc));cam.location=loc;cam.rotation_euler=(tgt-loc).to_track_quat('-Z','Y').to_euler()
cd.lens=lens;cd.dof.use_dof=True;fw=(tgt-loc).normalized();cd.dof.focus_distance=(foc-loc).dot(fw);cd.dof.aperture_fstop=fst;cd.dof.aperture_blades=9;cd.dof.aperture_rotation=.2
if H>W:cd.sensor_fit='VERTICAL';cd.sensor_height=32
# ---------- render
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=S;cy.use_adaptive_sampling=True;cy.adaptive_threshold=THR
cy.use_denoising=A.get('dn','1')=='1';cy.denoiser='OPENIMAGEDENOISE';cy.denoising_input_passes='RGB_ALBEDO_NORMAL';cy.denoising_prefilter='ACCURATE'
cy.max_bounces=14;cy.transmission_bounces=12;cy.glossy_bounces=6;cy.diffuse_bounces=4;cy.volume_bounces=1;cy.sample_clamp_indirect=6;cy.blur_glossy=.6
cy.use_light_tree=True;cy.use_guiding=A.get('guide','0')=='1';cy.seed=int(A.get('seed',0))
r=sc.render;r.resolution_x=W;r.resolution_y=H;r.threads_mode='AUTO';r.filepath=OUT;r.image_settings.file_format='OPEN_EXR';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='16'
sc.view_settings.view_transform='AgX';sc.view_settings.look=A.get('look','AgX - Medium High Contrast');sc.view_settings.exposure=float(A.get('ev',0))
t=time.time();bpy.ops.render.render(write_still=True);print('RENDER_S',round(time.time()-t,1),W,H,S)
if 'blend' in A:bpy.ops.wm.save_as_mainfile(filepath=A['blend'])
