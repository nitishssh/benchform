# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["cadquery==2.6.1","trimesh==4.9.0","mujoco==3.3.7","networkx==3.5","lxml==6.0.2"]
# ///
import argparse, json, math, io, re, runpy, tempfile, secrets, shutil, webbrowser, zipfile
from pathlib import Path
from http.server import BaseHTTPRequestHandler, HTTPServer
from types import SimpleNamespace
import cadquery as cq
import trimesh as tm
import mujoco as mj
assets=Path(__file__).resolve().parent.parent/'assets'

def motion(j):
    if not j: return []
    a=j['limit']
    xml=f"""<mujoco><option timestep="0.002"/><worldbody><body>
    <inertial pos="0 0 0" mass="0.1" diaginertia="{j['inertia']} {j['inertia']} {j['inertia']}"/>
    <joint name="yaw" axis="0 0 1" type="hinge" range="{-a} {a}" limited="true" damping="{j['damping']}"/>
    </body></worldbody></mujoco>"""
    model=mj.MjModel.from_xml_string(xml)
    data=mj.MjData(model)
    track=[0.]
    for target in (a,-a,0):
        for n in range(750):
            err=math.radians(target)-data.qpos[0]
            tau=.08*err-.004*data.qvel[0]
            data.qfrc_applied[0]=max(-j['torque'],min(j['torque'],tau))
            mj.mj_step(model,data)
            if n%10==9: track.append(round(math.degrees(data.qpos[0]),4))
    return track

def evaluate(m,p):
    if p.keys()!=m.params.keys(): raise ValueError("Parameter list changed. Start a new revision file.")
    for k, (label,_,lo,hi,step) in m.params.items():
        if type(p[k]) not in (float,int) or not lo<=p[k]<=hi: raise ValueError(f"{label} must be within {lo} to {hi} mm.")
    parts=[]; shapes={}; meshes={}
    for key,name,shape,color,role in m.build(p):
        if not re.fullmatch('[a-z][a-z0-9_-]*',key) or key in shapes or role not in ('print','reference','buy'): raise ValueError('Invalid part key or role')
        if not shape.isValid() or not shape.Solids() or shape.Volume()<=0: raise ValueError(name+' has invalid geometry')
        v,f=shape.tessellate(0.04,0.12)
        mesh=tm.Trimesh([x.toTuple() for x in v],f)
        if not mesh.is_volume: raise ValueError(name+' needs a closed, oriented mesh')
        shapes[key]=shape; meshes[key]=mesh
        parts.append(dict(id=key,name=name,color=color,role=role,volume=round(shape.Volume(),2),size=mesh.extents.round(2).tolist(),v=mesh.vertices.flatten().tolist(),f=mesh.faces.flatten().tolist()))
    j=getattr(m,'joint',None)
    if j and not set(j['moving'])<=shapes.keys(): raise ValueError('Unknown moving part')
    return dict(title=m.title,params=m.params,p=p,parts=parts,steps=m.steps,joint=j,track=motion(j)),shapes,meshes

def package(result):
    scene,shapes,meshes=result
    plate=tm.Scene(); x=y=5.; row=0
    with tempfile.TemporaryDirectory() as folder:
        folder=Path(folder)
        assy=cq.Assembly(name="Model")
        for part in scene['parts']:
            key=part['id']
            assy.add(shapes[key],name=key,color=cq.Color(*(v/255 for v in bytes.fromhex(part['color'].lstrip('#')))))
            if part['role']!='print': continue
            mesh=meshes[key].copy()
            w,l,h=mesh.extents
            if x+w>251: x=5.;y+=row+5;row=0
            if x+w>251 or y+l>251 or h>256: raise ValueError('Parts exceed a single 256 mm build plate.')
            mesh.apply_translation([x,y,0]-mesh.bounds[0])
            mesh.export(folder/(key+'.stl'))
            plate.add_geometry(mesh,node_name=key,geom_name=key)
            x+=w+5;row=max(row,l)
        if len(plate.geometry): plate.export(file_obj=str(folder/'plate.3mf'))
        assy.export(str(folder/'assembly.step'))
        (folder/'build.json').write_text(json.dumps({**scene,'parts':[{k:v for k,v in part.items() if k not in ('v','f')} for part in scene['parts']]},indent=2),encoding='utf8')
        buf=io.BytesIO()
        with zipfile.ZipFile(buf,'w',zipfile.ZIP_DEFLATED) as z:
            for f in folder.iterdir():z.write(f,f.name)
        return buf.getvalue()

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('project',type=Path)
    parser.add_argument('--workshop', action='store_true')
    parser.add_argument('--demo',action='store_true')
    parser.add_argument('--export',type=Path)
    parser.add_argument('--no-browser',action='store_true')
    args=parser.parse_args()
    root=args.project.resolve()
    model=root/'model.py'
    if args.demo and not model.exists():
        root.mkdir(exist_ok=True,parents=True)
        shutil.copyfile(assets/'model.py',model)
    m=SimpleNamespace(**runpy.run_path(str(model)))
    history=root/'revisions.json'
    versions=json.loads(history.read_text(encoding='utf8')) if history.exists() else [{k:v[1] for k,v in m.params.items()}]
    result=evaluate(m,versions[-1])
    if args.export:
        payload=package(result)
        with args.export.open('xb') as f: f.write(payload)
        return
    prefix='/'+secrets.token_urlsafe(20)+'/'
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*args): pass
        def send(self,data,mime='application/json',status=200):
            self.send_response(status)
            self.send_header('Content-Type',mime)
            self.send_header('Cache-Control','no-store')
            self.send_header('X-Frame-Options','DENY')
            self.send_header('Content-Length',str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        def dispatch(self,post):
            nonlocal result
            if self.headers.get('Host')!=host or not self.path.startswith(prefix): return self.send_error(404)
            route=self.path[len(prefix):]
            try:
                if post:
                    if route!='save' or self.headers.get('Origin')!='http://'+host or self.headers.get('Content-Type')!='application/json':return self.send_error(403)
                    length=int(self.headers['Content-Length'])
                    if not 0<length<65536: return self.send_error(413)
                    req=json.loads(self.rfile.read(length))
                    if req['revision']!=len(versions):raise ValueError('Reload to get the latest revision.')
                    p=req['p']; candidate=evaluate(m,p)
                    if p!=versions[-1]:
                        with tempfile.NamedTemporaryFile(mode='w',dir=root,delete=False) as tmp:json.dump(versions+[p],tmp,indent=2)
                        Path(tmp.name).replace(history)
                        versions.append(p)
                    result=candidate
                elif route=='motion.bin' and (root/'motion.bin').is_file() and not (root/'motion.bin').is_symlink():
                    return self.send((root/'motion.bin').read_bytes(),'application/octet-stream')
                elif route=='download.zip':return self.send(package(result),'application/zip')
                elif route in ('plate.3mf','assembly.step','parts.zip'):
                    with zipfile.ZipFile(io.BytesIO(package(result))) as bundle:
                        if route=='parts.zip':
                            buf=io.BytesIO()
                            with zipfile.ZipFile(buf,'w',zipfile.ZIP_DEFLATED) as files:
                                for item in bundle.namelist():
                                    if item.endswith('.stl'): files.writestr(item,bundle.read(item))
                            return self.send(buf.getvalue(),'application/zip')
                        return self.send(bundle.read(route),'application/octet-stream')
                elif route in ('','studio.js'):
                    return self.send((assets/(route or 'index.html')).read_bytes(),'text/javascript' if route else 'text/html; charset=utf-8')
                elif route!='scene': return self.send_error(404)
                self.send(json.dumps(dict(result[0],versions=versions,hasStudy=(root/'motion.bin').is_file() and not (root/'motion.bin').is_symlink())).encode())
            except Exception as e: self.send(json.dumps({'error':str(e)}).encode(),status=400)
        def do_GET(self):self.dispatch(False)
        def do_POST(self):self.dispatch(True)
    with HTTPServer(('127.0.0.1',0),Handler) as server:
        host='127.0.0.1:'+str(server.server_port)
        url='http://'+host+prefix
        print(url,flush=True)
        if not args.no_browser:webbrowser.open(url+('#workshop' if args.workshop else ''))
        server.serve_forever()
if __name__=='__main__':main()




