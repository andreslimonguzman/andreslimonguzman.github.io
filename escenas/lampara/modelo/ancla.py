import numpy as np
def f(loc,tgt,lens,a,vert):
    loc,tgt=map(np.array,(loc,tgt));w=tgt-loc;w=w/np.linalg.norm(w);r=np.cross(w,[0,0,1]);r/=np.linalg.norm(r);u=np.cross(r,w)
    def p(q):
        d=np.array(q)-loc;z=d@w;x,y=d@r/z*lens,d@u/z*lens
        sw,sh=(32*a,32) if vert else (36,36/a)
        return round(.5+x/sw,4),round(.5-y/sh,4)
    return p((.17,.06,0)),p((.17,.06,.309)),p((.072,.06,.2)),p((.268,.06,.2))
print('wide',f((-.03,-1.42,.235),(-.045,0,.142),72,1.6,0));print('cel',f((.02,-1.62,.26),(.075,0,.215),62,.5625,1))
