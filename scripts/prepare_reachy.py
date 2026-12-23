"""Extract Rev J mechanism constants and fit fixed/body/head guide weights once."""
from pathlib import Path
import sys, re, json, struct
import numpy as np

root = Path(sys.argv[1])
ref = Path(sys.argv[2])
header = (root/'05_firmware/reachy_head_v3_7motor/head_geometry.h').read_text()
axes = json.loads((ref/'neck_yoke/angled_axes_v3.json').read_text())
data = {key:json.loads(re.search(r'const float '+key+r'\[.*?= (.*?);',header)[1]
            .replace('{','[').replace('}',']').replace('f','')) for key in ['HC','PIV','ANCH','AXX','AXY','AXZ']}
data.update(axes=[axes[str(i)]['n_new'] for i in range(6)],arm=24,rod=101.2,offset=16.05,weights={})
p = Path('outputs/Reachy-Workshop')
raw = (p/'motion.bin').read_bytes()
n = struct.unpack_from('<I',raw)[0]
info = json.loads(raw[4:4+n])
def track(name):
    pos = next(k for k in info['parts'] if k['name']==name)['track']
    return np.frombuffer(raw,'<f4',16*info['frames'],4+n+pos).reshape(-1,4,4).astype(float)
body,head = track('Body cover'),track('Head carrier')
for w in info['wires']:
    points = np.frombuffer(raw,'<f4',3*w['n']*info['frames'],4+n+w['pos']).reshape(info['frames'],-1,3).astype(float)
    v = points[0]
    # Fit a blend of the fixed frame, rotating carrier and head for each guide.
    def delta(t):
        return v @ t[:,:3,:3].transpose(0,2,1)+t[:,None,:3,3]-v
    a,b = delta(body),delta(head)
    ww = []
    for i in range(len(v)):
        m = np.stack([a[:,i],b[:,i]],axis=-1).reshape(-1,2)
        pair = np.linalg.lstsq(m,(points[:,i]-v[i]).ravel(),rcond=None)[0]
        pair = np.clip(pair,0,1)
        pair /= max(1,pair.sum())
        ww.append(pair.round(6).tolist())
    data['weights'][w['name']]=ww
    err=np.max(abs(v+a*np.array(ww)[None,:,0:1]+b*np.array(ww)[None,:,1:2]-points))
    print(w['name'],w['n'],round(err,5),ww[0],ww[-1])
    assert err<.005
(p/'reachy.json').write_text(json.dumps(data,separators=(',',':')))
