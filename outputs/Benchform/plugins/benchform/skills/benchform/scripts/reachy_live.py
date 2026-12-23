"""Revision J closed-chain simulation. CAD lengths in mm, UI angles in degrees."""
import json
import struct
import math
import numpy as np
import fcl

norm = np.linalg.norm
# Software exploration bounds only. Neither servo calibration nor operating limits.
LIMIT = np.array([20, 16, 16, 24, 12, 12, 14.])
I = np.eye(3)


def rot(roll, pitch, yaw):
    x, y, z = np.radians([roll, pitch, yaw])
    a, b, c, d, e, f = math.cos(x), math.sin(x), math.cos(y), math.sin(y), math.cos(z), math.sin(z)
    return np.array([[e*c, e*d*b-f*a, e*d*a+f*b], [f*c, f*d*b+e*a, f*d*a-e*b], [-d, c*b, c*a]])


def frame(x, z):
    z = z / norm(z, axis=-1, keepdims=True)
    y = np.cross(z, x)
    y /= norm(y, axis=-1, keepdims=True)
    return np.stack([np.cross(y, z), y, z], axis=-1)


def transform(r=I, p=0):
    m = np.eye(4)
    m[:3,:3], m[:3,3] = r, p
    return m


def mesh(vertices, triangles):
    b = fcl.BVHModel()
    b.beginModel(len(triangles), len(vertices))
    b.addSubModel(np.ascontiguousarray(vertices, dtype=np.float64), np.ascontiguousarray(triangles, dtype=np.int32))
    b.endModel()
    return fcl.CollisionObject(b)


def family(name):
    k, i = name.split()[0], name[-1]
    if k in ('Shell','Body'):
        return 'Body'
    if k in ('Fixed','Head'):
        return k
    return k + i


def mate(a,b):
    if family(a)==family(b):
        return True
    if {a,b} in ({'Fixed inner race','Body outer race'},{'Fixed keyed yaw horn','Body yaw motor'}):
        return True
    # Only the intended interfaces at a single leg are excluded.
    if a[-1] == b[-1] and a[-1].isdigit():
        x,y = a.rsplit(' ',1)[0], b.rsplit(' ',1)[0]
        for group in [('Horn','Pin','Ball','Lower'),('Rod','Upper','Lower'),
                      ('Upper','Head joint','Head M3x16'),('Horn','Body MG996R')]:
            if x in group and y in group:
                return True
    return False


def cable_mate(name, obj):
    if name=='USB':
        return obj=='Head usb_plug'
    if name=='logic':
        return obj in ('Fixed logic ESP','Fixed logic PCA')
    return obj in ('Fixed plug '+name, 'Body yaw motor' if name=='CH6' else 'Body MG996R '+name[-1])


class Reachy:
    def __init__(self, root):
        cfg = json.loads((root/'reachy.json').read_text())
        self.c,self.p,self.a,self.x,self.y,self.z,self.axes = [
            np.array(cfg[key], dtype=float) for key in ('HC','PIV','ANCH','AXX','AXY','AXZ','axes')]
        self.r,self.length,self.off = cfg['arm'],cfg['rod'],cfg['offset']
        raw = (root/'motion.bin').read_bytes()
        n = struct.unpack_from('<I', raw)[0]
        meta = json.loads(raw[4:4+n])
        def arr(pos,count,dtype='<f4'):
            return np.frombuffer(raw,dtype,count,offset=n+4+pos).reshape(-1,3).astype(float)
        self.names, self.objects, boxes = [], [], []
        for item in meta['parts']:
            v = arr(item['v'],item['n'])
            self.objects.append(mesh(v,arr(item['f'],item['count'],'<u4')))
            self.names.append(item['name'])
            boxes.append((v.min(0),v.max(0)))
        boxes = np.array(boxes)
        self.centers = boxes.mean(1)
        self.radii = boxes[:,1]-self.centers
        self.links = [family(k) for k in self.names]
        self.pairs = np.array([(i,j) for i,a in enumerate(self.names) for j,b in enumerate(self.names[:i]) if not mate(a,b)]).T
        self.wires = meta['wires']
        self.points = np.vstack([arr(w['pos'],3*w['n']) for w in self.wires])
        self.weights = np.vstack([cfg['weights'][w['name']] for w in self.wires])
        self.indices = np.cumsum([0]+[w['n'] for w in self.wires])
        self.segments = [slice(a,b) for a,b in zip(self.indices,self.indices[1:])]
        self.rest = self.lengths(self.points)
        self.neutral = self.ik(np.zeros(7))
        self.initial = self.link_frames(self.neutral)
        self.request = fcl.CollisionRequest(num_max_contacts=1,enable_contact=True)
        if self.contacts(self.transforms(self.neutral), self.points):
            raise ValueError('Neutral assembly has interference')

    def ik(self,q):
        base = rot(0,0,q[0])
        head = rot(*q[1:4])
        a = (self.a-self.c)@head.T + self.c + q[4:]
        v = a-self.p
        x,y,z = [(v*d).sum(1) for d in (self.x,self.y,self.z)]
        arg = (x*x+y*y+(z-self.off)**2+self.r**2-self.length**2)/(2*self.r*np.hypot(x,y))
        if np.any(abs(arg)>1):
            raise ValueError('Rod reach exceeded')
        branch = np.arctan2(y,x)[:,None] + np.arccos(arg)[:,None]*[1,-1]
        branch = (branch+np.pi)%(2*np.pi)-np.pi
        t = branch[np.arange(6),np.argmin(abs(branch),axis=1)]
        b = self.p+self.r*(self.x*np.cos(t[:,None])+self.y*np.sin(t[:,None]))+self.off*self.z
        return base,head,a,b,t

    def link_frames(self,state):
        _,head,a,b,_ = state
        return frame(self.z,a-b),frame(self.axes@head.T,a-b),frame(b-self.p,self.z)

    def transforms(self,state):
        base,head,a,b,t = state
        _,_,a0,b0,_ = self.neutral
        body = transform(base)
        out = {'Fixed':np.eye(4), 'Body':body, 'Head':body@transform(head,a[0]-head@a0[0])}
        low,up,horn = [v@old.transpose(0,2,1) for v,old in zip(self.link_frames(state),self.initial)]
        for i in range(6):
            k = str(i)
            out['Horn'+k] = body@transform(horn[i],self.p[i]-horn[i]@self.p[i])
            out['Ball'+k] = out['Pin'+k] = body@transform(I,b[i]-b0[i])
            out['Rod'+k] = out['Lower'+k] = body@transform(low[i],b[i]-low[i]@b0[i])
            out['Upper'+k] = body@transform(up[i],a[i]-up[i]@a0[i])
        return out

    def wire_points(self,q):
        base = rot(0,0,q[0])
        head = rot(*q[1:4])
        v = self.points
        return v+(v@base.T-v)*self.weights[:,0:1]+(((v-self.c)@head.T+self.c+q[4:])@base.T-v)*self.weights[:,1:2]

    def lengths(self,v):
        dist = norm(np.diff(v,axis=0),axis=1)
        dist[self.indices[1:-1]-1]=0
        return np.add.reduceat(dist,self.indices[:-1])

    def contacts(self,transforms,points,normals=None):
        mat = np.array([transforms[k] for k in self.links])
        r = mat[:,:3,:3]
        cent = (r@self.centers[:,:,None])[:,:,0]+mat[:,:3,3]
        extent = (abs(r)@self.radii[:,:,None])[:,:,0]
        lo,hi = cent-extent,cent+extent
        for obj,m in zip(self.objects,mat):
            obj.setTransform(fcl.Transform(m[:3,:3].copy(),m[:3,3].copy()))
        hits = {}
        def test(a,b,x,y):
            key = (a,b)
            res = fcl.CollisionResult()
            if fcl.collide(x,y,self.request,res):
                contact = res.contacts[0]
                hits[key] = np.asarray(contact.pos).round(3).tolist()
                if normals is not None:
                    normals[key] = (np.array(contact.pos), np.array(contact.normal))
        i,j = self.pairs
        close = np.all((hi[i]>=lo[j]) & (hi[j]>=lo[i]),axis=1)
        for u,v in self.pairs[:,close].T:
            test(self.names[u],self.names[v],self.objects[u],self.objects[v])
        # Rebuild a swept octagonal tube along every deformed route.
        rings = 8
        theta = np.arange(rings)*2*np.pi/rings
        tubes = []
        for w,s in zip(self.wires,self.segments):
            name = w['name']
            p = points[s]
            tangent = np.gradient(p,axis=0)
            tangent /= norm(tangent,axis=1)[:,None]
            ref = I[np.argmin(np.max(abs(tangent),axis=0))]
            axes = frame(ref,tangent)
            tube = p[:,None,:]+w['r']*(axes[:,None,:,0]*np.cos(theta)[None,:,None]+axes[:,None,:,1]*np.sin(theta)[None,:,None])
            u = np.arange((len(p)-1)*rings)
            v = u+1-(u%rings==rings-1)*rings
            faces = np.vstack([np.stack([u,v,u+rings],1),np.stack([v,v+rings,u+rings],1)])
            obj = mesh(tube.reshape(-1,3),faces)
            near = np.all((hi>=p.min(0)-w['r']) & (lo<=p.max(0)+w['r']),axis=1)
            for k in np.flatnonzero(near):
                if not cable_mate(name,self.names[k]):
                    test(name,self.names[k],obj,self.objects[k])
            for prev,other in tubes:
                test(name,prev,obj,other)
            tubes.append((name,obj))
        return hits

    def motor_vector(self,q):
        return np.r_[q[0],np.degrees(self.ik(q)[-1])]

    def forward(self,q,targets):
        # Close all six loops by solving for platform pose for the desired horns.
        trial = q.copy()
        trial[0] = targets[0]
        for _ in range(10):
            err = targets[1:] - self.motor_vector(trial)[1:]
            if max(abs(err)) < .0001:
                return trial
            diffs = [self.motor_vector(trial+d)[1:]-self.motor_vector(trial)[1:] for d in np.eye(7)[1:]*.001]
            trial[1:] += np.linalg.solve(np.array(diffs).T/.001,err)
        raise ValueError('Platform cannot close at those motor angles')

    def loads(self,q,slack,stiffness):
        # Virtual work maps the tensile forces at the guides onto all seven axes.
        lengths = self.lengths(self.wire_points(q))
        motors = self.motor_vector(q)
        u = q + .001*np.eye(7)
        jac = np.stack([self.lengths(self.wire_points(k))-lengths for k in u],axis=1)/.001
        drive = np.radians(np.stack([self.motor_vector(k)-motors for k in u],axis=1)/.001)
        ext = lengths-self.rest-slack
        force = stiffness*np.maximum(ext,0)
        torque = np.linalg.solve(drive.T,jac.T@force)/1000
        return lengths,force,torque,jac,drive,ext

    def contact_response(self, q, delta, matrix, normals):
        """Project the untraveled displacement into the frictionless contact cone.

        Use relative point velocities on both sides of each contact. For a cable,
        interpolate its closest centerline segment. A fresh mesh query is required
        after projection because these constraints are local.
        """
        if not normals or norm(delta)<1e-8:
            return np.zeros(7)
        poses = [q]+list(q+.001*np.eye(7))
        mats = [self.transforms(self.ik(p)) for p in poses]
        paths = [self.wire_points(p) for p in poses]
        def point_motion(name, point):
            for wire, section in zip(self.wires,self.segments):
                if wire['name'] != name:
                    continue
                route = paths[0][section]
                v = np.diff(route,axis=0)
                a = np.clip(np.sum((point-route[:-1])*v,axis=1)/np.maximum(1e-12,np.sum(v*v,axis=1)),0,1)
                i = np.argmin(norm(route[:-1]+a[:,None]*v-point,axis=1))
                return np.array([path[section][i]*(1-a[i])+path[section][i+1]*a[i] for path in paths])
            key = family(name)
            local = np.linalg.inv(mats[0][key])@np.r_[point,1]
            return np.array([(mat[key]@local)[:3] for mat in mats])
        rows=[]
        for (a,b),(pt,normal) in normals.items():
            relative = point_motion(a,pt)-point_motion(b,pt)
            row = ((relative[1:]-relative[0])@normal)/.001
            if np.isfinite(row).all() and norm(row)>1e-7:
                rows.append(row if row@delta>0 else -row)
        if not rows:
            return np.zeros(7)
        result = delta.copy()
        for _ in range(6):
            for row in rows:
                if row@result > 0:
                    response = np.linalg.solve(matrix,row)
                    result -= response*((row@result)/(row@response))
        # A local linearization must never amplify an attempted step.
        return result*min(1.,norm(delta)/max(norm(result),1e-10))

    def step(self,req):
        def vector(key):
            v = np.array(req.get(key,[0.]*7),dtype=float)
            if v.shape!=(7,) or not np.isfinite(v).all():
                raise ValueError('Invalid '+key)
            return v
        q = vector('pose')
        velocity = vector('velocity')
        goal = vector('target')
        slack = float(req.get('slack',.5))
        stiffness = float(req.get('stiffness',.25))
        if not (0<=slack<=10 and 0<=stiffness<=3) or np.any(abs(q)>LIMIT+.001) or max(abs(velocity))>100:
            raise ValueError('Invalid simulation state')
        if 'motors' in req:
            wanted = vector('motors')
            if max(abs(wanted))>75:
                raise ValueError('Outside motor range')
            goal = self.forward(q,wanted)
        if np.any(abs(goal)>LIMIT+.001):
            raise ValueError('Platform travel limit')
        dt = .04
        lengths,force,torque,jac,drive,ext = self.loads(q,slack,stiffness)
        # Implicit second-order servo model in actuator space (N mm, rad, seconds).
        # Equivalent inertia includes the moving assembly. Gravity compensated.
        kp = np.array([3200]+[1800]*6)
        inertia = np.array([6.]+[.72]*6)
        damping = 2*np.sqrt(kp*inertia)
        theta_err = np.radians(self.motor_vector(goal)-self.motor_vector(q))
        rhs = drive.T@(inertia*(drive@velocity)/dt + kp*theta_err) - jac.T@force
        k = drive.T@np.diag(inertia/dt**2+damping/dt+kp)@drive
        k += jac.T@np.diag(stiffness*(ext>0))@jac
        delta = np.linalg.solve(k,rhs)
        delta /= max(1.,np.max(abs(delta)/[1.1,.85,.85,1.,.8,.8,.8]))
        delta = np.clip(q+delta,-LIMIT,LIMIT)-q
        hits = {}
        def evaluate(pos, normals=None):
            st = self.ik(pos)
            if np.max(np.abs(np.degrees(st[-1])))>75:
                raise ValueError('Horn travel limit')
            mats = self.transforms(st)
            points = self.wire_points(pos)
            return mats,points,self.contacts(mats,points,normals)
        accepted = q+delta
        normals = {}
        mats,points,hits = evaluate(accepted,normals)
        if hits:
            # Unilateral inelastic stop. Backtrack toward the last clear configuration.
            low,high = 0.,1.
            mats,points,existing = evaluate(q)
            if existing:
                raise ValueError('Restart from a clear pose')
            for _ in range(3):
                mid = (low+high)*.5
                mt,pt,other = evaluate(q+mid*delta)
                if other:
                    high = mid
                else:
                    low,mats,points = mid,mt,pt
            accepted = q+low*delta
            slide = self.contact_response(accepted, (1-low)*delta, k, normals)
            if norm(slide)>.001:
                candidate = np.clip(accepted+slide,-LIMIT,LIMIT)
                moved,wire,blocked = evaluate(candidate)
                if not blocked:
                    accepted,mats,points = candidate,moved,wire
        velocity = np.zeros(7) if hits else (accepted-q)/dt
        lengths,force,torque,_,_,_ = self.loads(accepted,slack,stiffness)
        return dict(pose=accepted.tolist(),velocity=velocity.tolist(),target=goal.tolist(),
                    motors=self.motor_vector(accepted).round(5).tolist(),
                    torque=torque.round(6).tolist(),limits=LIMIT.tolist(),
                    done=bool(hits or np.max(abs(velocity))<.015),
                    contacts=[dict(a=a,b=b,point=p) for (a,b),p in hits.items()],
                    transforms={k:m.round(7).ravel().tolist() for k,m in mats.items()},
                    wires=[dict(name=w['name'],length=round(lengths[i],3),rest=round(self.rest[i]+slack,3),
                                tension=round(force[i],4),points=points[s].round(4).ravel().tolist())
                           for i,(s,w) in enumerate(zip(self.segments,self.wires))])
