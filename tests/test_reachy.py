# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["numpy","python-fcl==0.7.0.11"]
# ///
"""Validate live Revision J kinematics against independent firmware-study samples."""
import sys, struct, json
from pathlib import Path
import numpy as np
out=Path(__file__).resolve().parents[1]/'outputs'
sys.path.insert(0,str(out/'Benchform/plugins/benchform/skills/benchform/scripts'))
from reachy_live import Reachy, family
project=out/'Reachy-Workshop'
m=Reachy(project)
raw=(project/'motion.bin').read_bytes()
n=struct.unpack_from('<I', raw)[0]
info=json.loads(raw[4:4+n])
worst={}
hits=[]
for f,angles in enumerate(info['angles']):
    q=np.r_[angles[:4],0.,0.,0.]
    st=m.ik(q)
    mat=m.transforms(st)
    path=m.wire_points(q)
    assert max(abs(np.linalg.norm(st[2]-st[3],axis=1)-101.2))<.002
    assert max(abs(np.degrees(st[-1])-angles[4:]))<.001
    for part in info['parts']:
        name=part['name']
        expected=np.frombuffer(raw,'<f4',16,4+n+part['track']+64*f)
        error=max(abs(mat[family(name)].ravel()-expected))
        worst[name]=max(error,worst.get(name,0))
    for w,s in zip(info['wires'],m.segments):
        v=np.frombuffer(raw,'<f4',w['n']*3,4+n+w['pos']+12*w['n']*f)
        assert max(abs(path[s].ravel()-v))<.003
    contact=m.contacts(mat,path)
    if contact:hits.append((f,contact))
print('Worst matrix elements',sorted(worst.items(),key=lambda x:-x[1])[:4])
print('Contacts on reference poses',len(hits),hits[:1])
assert max(worst.values())<.003
assert not hits
def run(q,k=.25,slack=.5):
    req=dict(target=q,stiffness=k,slack=slack)
    for _ in range(75):
        s=m.step(req)
        if s['done']:return s
        req.update(pose=s['pose'],velocity=s['velocity'])
    raise AssertionError('not settled')
q=[8,4,-2,3,0,0,0]
on=run(q)
off=run(q,0)
assert on['pose'][0]<off['pose'][0]-.05
assert max(w['tension'] for w in on['wires'])>0
assert max(w['tension'] for w in run(q,slack=5)['wires'])==0
for goal in [[17,0,0,0,0,0,0],[0,0,0,0,0,0,-12],[0,16,0,0,0,0,0],[0,0,0,24,0,0,0],[0,0,-16,0,0,0,0]]:
    s=run(goal)
    print('Stop',s['contacts'][:2])
    assert s['contacts'] and not any(s['velocity'])
    assert not m.contacts(m.transforms(m.ik(np.array(s['pose']))),m.wire_points(np.array(s['pose'])))
for i in range(1,7):
    angles=m.motor_vector(np.zeros(7))
    angles[i]+=3
    actual=m.motor_vector(m.forward(np.zeros(7),angles))
    assert max(abs(actual-angles))<.001
print('Live tests passed')
