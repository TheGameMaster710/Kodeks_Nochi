import math,random
random.seed(4)
W,H=300,400
# hem: left low, right high, wavy
N=9
xs=[-4+i*(308/(N-1)) for i in range(N)]
def hy(x): return 386-(x+4)/308*28
pts=[]  # alternating ridge (down) / crease (up)
for i,x in enumerate(xs):
    pts.append((x,hy(x)+(9 if i%2==0 else -7)+random.uniform(-3,3)))
def smooth(points):
    d=f"{points[0][0]:.1f} {points[0][1]:.1f}"
    for i in range(1,len(points)):
        x0,y0=points[i-1];x1,y1=points[i];mx=(x0+x1)/2
        d+=f" C{mx:.1f} {y0:.1f} {mx:.1f} {y1:.1f} {x1:.1f} {y1:.1f}"
    return d
hem=smooth(pts)
sil=f"M-4 -6H304V{pts[-1][1]:.1f}"+" "+"".join([])
# silhouette: top edge, down right side to hem end, hem reversed, back up left
rev=list(reversed(pts))
sil=f"M-4 -6H304L{rev[0][0]:.1f} {rev[0][1]:.1f}"+smooth(rev)[len(f'{rev[0][0]:.1f} {rev[0][1]:.1f}'):]+"Z"
# folds: from pinch near top-left, fanning to hem points
def fold(i,dx=0):
    x1,y1=pts[i];sx=6+i*30+dx; 
    return f"M{sx:.1f} -6C{sx+ (x1-sx)*0.15:.1f} {y1*0.35:.1f} {x1-(x1-sx)*0.2+dx:.1f} {y1*0.7:.1f} {x1+dx:.1f} {y1+2:.1f}"
ridges=[fold(i) for i in range(0,N,2)]
creases=[fold(i) for i in range(1,N,2)]
subr=[fold(i,dx=-9) for i in range(1,N,2)]
gold_off=[(x,y+3.5) for x,y in pts]
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" preserveAspectRatio="none">
<defs>
<linearGradient id="under" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4A0A20"/><stop offset=".7" stop-color="#3A0718"/><stop offset="1" stop-color="#22030E"/></linearGradient>
<radialGradient id="base" cx="30%" cy="18%" r="95%"><stop offset="0" stop-color="#C23A32"/><stop offset=".45" stop-color="#8E1828"/><stop offset="1" stop-color="#3E0A24"/></radialGradient>
<linearGradient id="v" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1A0210" stop-opacity=".5"/><stop offset=".1" stop-color="#1A0210" stop-opacity="0"/><stop offset=".75" stop-color="#FFB070" stop-opacity=".05"/><stop offset="1" stop-color="#120108" stop-opacity=".4"/></linearGradient>
<linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#7A5520"/><stop offset=".25" stop-color="#E8C56E"/><stop offset=".5" stop-color="#9C7430"/><stop offset=".75" stop-color="#F2D88A"/><stop offset="1" stop-color="#7A5520"/></linearGradient>
<linearGradient id="tas" x1="0" x2="1"><stop offset="0" stop-color="#6E4A18"/><stop offset=".4" stop-color="#F0D284"/><stop offset=".7" stop-color="#A8802F"/><stop offset="1" stop-color="#5A3A12"/></linearGradient>
<filter id="b3" x="-30%" y="-5%" width="160%" height="110%"><feGaussianBlur stdDeviation="3.4"/></filter>
<filter id="b7" x="-30%" y="-10%" width="160%" height="130%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="vel" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".95 .4" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .12  0 0 0 0 0  0 0 0 0 .06  0 0 0 .9 -.35"/><feComposite in2="SourceGraphic" operator="in"/></filter>
<clipPath id="c"><path d="{sil}"/></clipPath>
</defs>
<rect x="-4" y="-6" width="308" height="412" fill="url(#under)"/>
<g opacity=".6" filter="url(#b3)" stroke="#12010A" fill="none">{"".join(f'<path d="M{18+i*34} 160C{16+i*34} 260 {20+i*34} 340 {18+i*34} 404" stroke-width="7"/>' for i in range(9))}</g>
<g opacity=".25" filter="url(#b3)" stroke="#E0705A" fill="none">{"".join(f'<path d="M{34+i*34} 160C{32+i*34} 260 {36+i*34} 340 {34+i*34} 404" stroke-width="5"/>' for i in range(8))}</g>
<rect x="-4" y="-6" width="308" height="412" fill="#000" filter="url(#vel)" opacity=".45"/>
<path d="M{pts[0][0]:.1f} {pts[0][1]+4:.1f} {smooth([(x,y+8) for x,y in pts])[len(f'{pts[0][0]:.1f} {pts[0][1]+8:.1f}'):]}" fill="none" stroke="#050002" stroke-width="16" opacity=".6" filter="url(#b7)"/>
<g clip-path="url(#c)">
<rect x="-4" y="-6" width="308" height="410" fill="url(#base)"/>
<g fill="none" stroke-linecap="round">
<g stroke="#24021A" opacity=".75" filter="url(#b3)">{''.join(f'<path d="{d}" stroke-width="{w}"/>' for d,w in zip(creases,[9,11,10,8]))}</g>
<g stroke="#3A0624" opacity=".45" filter="url(#b3)">{''.join(f'<path d="{d}" stroke-width="5"/>' for d in subr)}</g>
<g stroke="#FF8E5E" opacity=".38" filter="url(#b3)">{''.join(f'<path d="{d}" stroke-width="{w}"/>' for d,w in zip(ridges,[7,9,10,8,6]))}</g>
<g stroke="#FFD6A8" opacity=".28">{''.join(f'<path d="{d}" stroke-width="1.1"/>' for d in ridges[1:4])}</g>
</g>
<rect x="-4" y="-6" width="308" height="410" fill="url(#v)"/>
<rect x="-4" y="-6" width="308" height="410" fill="#000" filter="url(#vel)" opacity=".5"/>
<path d="M-4 16C70 22 140 12 190 18S270 24 304 16" stroke="#1A0210" stroke-width="12" fill="none" opacity=".5" filter="url(#b3)"/>
<path d="M-4 10C70 16 140 6 190 12S270 18 304 10" stroke="#F08A62" stroke-width="1.5" fill="none" opacity=".55"/>
</g>
<path d="M{smooth(pts)}" fill="none" stroke="#2A1004" stroke-width="5.5" opacity=".75"/>
<path d="M{smooth(pts)}" fill="none" stroke="url(#gold)" stroke-width="3.2"/>
<path d="M{smooth(gold_off)}" fill="none" stroke="#EBCB74" stroke-width="1" stroke-dasharray="1.4 2.4" opacity=".9"/>
<path d="M300 4C288 18 280 30 276 46" stroke="url(#tas)" stroke-width="2.4" fill="none"/>
<g transform="translate(276 46) scale(1.7)">
<path d="M0 0C-1 8 1 12 0 18" stroke="url(#tas)" stroke-width="2.2" fill="none"/>
<ellipse cx="0" cy="21" rx="4.2" ry="4" fill="url(#tas)" stroke="#3A2408" stroke-width=".6"/>
<path d="M-4.5 24C-6 34 -6.5 42 -7 50H7C6.5 42 6 34 4.5 24Z" fill="url(#tas)" stroke="#3A2408" stroke-width=".6"/>
<g stroke="#4A300C" stroke-width=".6" opacity=".7"><path d="M-3 27V49M-1 27V50M1 27V50M3 27V49M-5 30V49M5 30V49"/></g>
<path d="M-4.6 26H4.6" stroke="#F6E2A0" stroke-width="1.2"/>
</g>
</svg>'''
open('shroud.svg','w').write(svg);print(len(svg))
