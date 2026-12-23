"""Demonstrator in mm. Nominal post dimensions only. No physical fit claim."""
import cadquery as cq
title = "Twin cable bridge"
# key: (label, default, lower, upper, increment)
params = {
 "diameter": ("Post diameter", 11, 9, 13, .1),
 "play": ("Diametral clearance", .2, 0, .6, .1),
 "wall": ("Clip wall", 2.6, 1.6, 4, .1),
 "pitch": ("Post spacing", 58.2, 48, 78, .1),
 "height": ("Bridge height", 7.3, 5, 10, .1),
 "opening": ("Clip opening", 9.4, 6, 12, .1)}
steps = ["Measure actual post diameter and centre spacing first.",
 "Print one bridge flat as a fit coupon. Check the lips and tie slots before making a pair.",
 "Thread a narrow cable tie through both slots. Check cable slack by hand with power disconnected."]
joint = dict(name="Carrier yaw", limit=45, moving=["carrier"], inertia=.00018, damping=.004, torque=.03)
def build(p):
    d,b,t,h,g = p['diameter'],p['pitch']/2,p['wall'],p['height'],p['opening']
    r=(d+p['play'])/2
    if g>=2*r: raise ValueError("The opening must be smaller than the bore for retaining lips.")
    def plate(x,y,z,w,l,h):
        return cq.Workplane('XY').box(w,l,h,centered=(True,True,False)).translate((x,y,z))
    def drum(x,y,z,R,h):
        return cq.Workplane('XY').circle(R).extrude(h).translate((x,y,z))
    bridge=plate(0,b-r+.8,0,2*b,4,h)
    base=plate(0,0,-4,2*b+17,2*b+17,4).edges('|Z').fillet(7)
    for x in (-b,b):
        bridge=bridge.union(drum(x,b,0,r+t,h)).cut(drum(x,b,-1,r,h+2)).cut(plate(x,b+r, -1,g,2*r+2*t,h+2))
        for y in (-b,b): base=base.union(drum(x,y,0,d/2,h+3))
    for x in (-4,4): bridge=bridge.cut(plate(x,b-r+.8,h/2-1.5,2.8,10,3))
    rotor=drum(0,0,0,b-10,h+1).union(plate(0,0,h+1,2*(b-11),7,3)).edges('|Z').fillet(2)
    rotor=rotor.cut(drum(b-16,0,-1,2.2,h+6))
    return [
      ("front","Front bridge",bridge.val(),"#e67836","print"),
      ("rear","Rear bridge",bridge.rotate((0,0,0),(0,0,1),180).val(),"#e67836","print"),
      ("base","Post fixture",base.val(),"#9aafbc","reference"),
      ("carrier","Yaw carrier",rotor.val(),"#288782","reference")]
