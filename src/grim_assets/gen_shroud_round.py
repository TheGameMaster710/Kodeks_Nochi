# Полотно, наброшенное на круглый медальон: облегает купол сверху, спадает складками ниже края
import math,random
random.seed(11)
W,H=140,170; cx,cy,R=70,62,50   # медальон в координатах полотна: центр (70,62), радиус 50 (=100 ед. по диаметру)
def f(v): return ('%.1f'%v)
Rt=R+5
top=[(cx+Rt*math.cos(math.radians(a)),cy+Rt*math.sin(math.radians(a))) for a in range(180,361,6)]
# бока: от уровня экватора расходятся вниз
hemY=148
right=[(cx+Rt+3,cy+14),(cx+Rt+9,cy+44),(cx+Rt+12,hemY-6)]
left=[(cx-Rt-12,hemY-6),(cx-Rt-9,cy+44),(cx-Rt-3,cy+14)]
# волнистый подол справа налево
N=9;xs=[cx+Rt+12-i*(2*(Rt+12))/(N-1) for i in range(N)]
hem=[(x,hemY+(8 if i%2==0 else -6)+random.uniform(-2,2)-(4 if i in (0,N-1) else 0)) for i,x in enumerate(xs)]
def sm(pts):
    d=''
    for i in range(1,len(pts)):
        x0,y0=pts[i-1];x1,y1=pts[i];mx=(x0+x1)/2
        d+=' C%s %s %s %s %s %s'%(f(mx),f(y0),f(mx),f(y1),f(x1),f(y1))
    return d
sil='M'+f(top[0][0])+' '+f(top[0][1])+''.join(' L%s %s'%(f(x),f(y)) for x,y in top[1:])
sil+=' C%s %s %s %s %s %s'%(f(right[0][0]),f(right[0][1]),f(right[1][0]),f(right[1][1]),f(right[2][0]),f(right[2][1]))
sil+=' L%s %s'%(f(hem[0][0]),f(hem[0][1]))+sm(hem)
sil+=' C%s %s %s %s %s %s Z'%(f(left[1][0]),f(left[1][1]),f(left[2][0]),f(left[2][1]),f(top[0][0]),f(top[0][1]))
# складки: от вершины купола к впадинам/гребням подола
apex=(cx-4,cy-Rt+4)
def fold(p,dx=0):
    x1,y1=p
    return 'M%s %s C%s %s %s %s %s %s'%(f(apex[0]+dx*.3),f(apex[1]),f(apex[0]+(x1-apex[0])*.5+dx),f(cy-6),f(x1+dx*.4),f(y1-40),f(x1),f(y1))
ridges=[fold(hem[i]) for i in range(0,N,2)];creases=[fold(hem[i]) for i in range(1,N,2)]
hemD='M'+f(hem[0][0])+' '+f(hem[0][1])+sm(hem)
hem2=[(x,y+3.5) for x,y in hem]
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}">
<defs>
<radialGradient id="base" cx="34%" cy="16%" r="95%"><stop offset="0" stop-color="#C83C34"/><stop offset=".42" stop-color="#8E1828"/><stop offset="1" stop-color="#3A0820"/></radialGradient>
<radialGradient id="dome" cx="50%" cy="34%" r="40%"><stop offset="0" stop-color="#FFB488" stop-opacity=".28"/><stop offset="1" stop-color="#FFB488" stop-opacity="0"/></radialGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#7A5520"/><stop offset=".25" stop-color="#E8C56E"/><stop offset=".5" stop-color="#9C7430"/><stop offset=".75" stop-color="#F2D88A"/><stop offset="1" stop-color="#7A5520"/></linearGradient>
<filter id="b3" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="2.6"/></filter>
<filter id="b6" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="vel" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".95 .4" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 0  0 0 0 0 .06  0 0 0 .9 -.35"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<clipPath id="c"><path d="{sil}"/></clipPath>
</defs>
<path d="{sil}" transform="translate(2 6)" fill="#050002" opacity=".55" filter="url(#b6)"/>
<g clip-path="url(#c)">
<rect width="{W}" height="{H}" fill="url(#base)"/>
<g fill="none" stroke-linecap="round">
<g stroke="#24021A" opacity=".7" filter="url(#b3)">{''.join(f'<path d="{d}" stroke-width="8"/>' for d in creases)}</g>
<g stroke="#FF8E5E" opacity=".34" filter="url(#b3)">{''.join(f'<path d="{d}" stroke-width="7"/>' for d in ridges)}</g>
<g stroke="#FFD6A8" opacity=".25">{''.join(f'<path d="{d}" stroke-width="1"/>' for d in ridges[1:4])}</g>
</g>
<ellipse cx="{cx}" cy="{cy-8}" rx="{Rt}" ry="{Rt*.8}" fill="url(#dome)"/>
<path d="M{f(cx-Rt-4)} {f(cy+6)} C{f(cx-30)} {f(cy+16)} {f(cx+30)} {f(cy+16)} {f(cx+Rt+4)} {f(cy+6)}" stroke="#1A0210" stroke-width="7" fill="none" opacity=".22" filter="url(#b3)"/>
<rect width="{W}" height="{H}" fill="#000" filter="url(#vel)" opacity=".5"/>
</g>
<path d="{hemD}" fill="none" stroke="#2A1004" stroke-width="5" opacity=".7"/>
<path d="{hemD}" fill="none" stroke="url(#gold)" stroke-width="3"/>
<path d="M{f(hem2[0][0])} {f(hem2[0][1])}{sm(hem2)}" fill="none" stroke="#EBCB74" stroke-width=".9" stroke-dasharray="1.4 2.4" opacity=".9"/>
</svg>'''
open('shroud-round.svg','w').write(svg);print(len(svg))
