"""Bake from terrain-source/ with numpy, rdata and Pillow installed."""
import numpy as np, json
import rdata
from PIL import Image
def load(file):
    if file in ('zion','alps'):
        src = 'srtm.tif' if file == 'zion' else 'elev_vinschgau.tif'
        return np.asarray(Image.open(src))[::-1].T
    return np.asarray(rdata.read_rda(file+'.rda')[file])
result=[]
# x, y in source sample indices, width of crop
for name,file,x,y,width,rx,lon,lat,relief in [
 ('Hawaiʻi Island','hawaii',224,78,41,1.06,-155.49,19.64,26),
 ('Zion, Utah','zion',245,200,247,1.26,-113.035,37.299,25),
 ('Cook Inlet, Alaska','aleutians',505,131,32,2,-152.92,60.92,27),
 ('Vinschgau, Italy','alps',126,97,191,1,10.696,46.66,30),
 ('Tampa Bay, Florida','florida',140,181,42,1.13,-82.32,28.07,11),
 ('South Wales','celt',205,285,112,1.6,-3.57,51.77,18)]:
 a=load(file).astype(float)
 xs=x+np.linspace(-.5,.5,201)*width*rx
 ys=y+np.linspace(-.5,.5,201)*width
 b=np.array([np.interp(ys,np.arange(len(line)),line) for line in a]).T
 d=np.array([np.interp(xs,np.arange(len(line)),line) for line in b])
 assert d.min()>-20000
 d=np.where(d>0,(d-max(0,d.min()))*relief/(d.max()-max(0,d.min()))+.25,np.maximum(-4,d*.1-.15))
 print(name,d.min(),d.max(),np.mean(d>0))
 result.append(dict(name=name,lat=lat,lon=lon,data=np.round(d.flatten()*100).astype(int).tolist()))
json.dump(result,open('../src/terrain.json','w'),separators=(',',':'))
