from math import pi
mu=1.81e-5;K=1.4*101325
hole=lambda d,L:128*mu*L/(pi*d**4)
slit=lambda w,h,L:12*mu*L/(w*h**3)
m=1e-3
cases={'one 0.3 mm pinhole':hole(.3*m,2.4*m),'one 0.6 mm hole':hole(.6*m,2.4*m),'open mic hole 1.2 mm':hole(1.2*m,2.4*m),
'gasket not touching, 20 mm long x 0.1 mm':slit(20*m,.1*m,1.1*m),'gasket not touching, 20 mm x 0.2 mm':slit(20*m,.2*m,1.1*m),
'one button: no sheet, 0.4 mm gap all round':slit(23.6*m,.4*m,3*m),
'vent patch, assumed 500 mL/min at 7 kPa':7000/(500e-6/60)}
for V in(1e-4,2e-4,3e-4):
    print('air space',V*1e6,'mL');C=V/K
    for n,R in cases.items():print(f'  {n:45s} bass falls below {1/(2*pi*R*C):9.2f} Hz; lid-test pressure fades in {R*C:8.3f} s')
