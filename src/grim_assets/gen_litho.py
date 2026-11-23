import re,math
s=open('../images/city-map.svg').read()
polys=re.findall(r'<polygon points="([^"]+)" fill="(#[0-9a-f]+)"',s)
labels=re.findall(r'<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</text>',s)
def cen(p):
    P=[tuple(map(float,q.split(','))) for q in p.split()]
    return sum(x for x,y in P)/len(P),sum(y for x,y in P)/len(P)
wash={'МАНХЭТТЕН':('#E9C3B0','#B9765C'),'БРУКЛИН':('#E8D49E','#A98B48'),'КВИНС':('#CFD9AE','#7F9258'),'БРОНКС':('#DCCADC','#8E7593'),'СТЕЙТЕН-АЙЛЕНД':('#C9D9BC','#6E8F68')}
named=[]
for pts,f in polys:
    cx,cy=cen(pts);best=min(labels,key=lambda L:(float(L[0])-cx)**2+(float(L[1])-cy)**2)
    named.append((best[2],pts))
print([n for n,_ in named])
man=[p for n,p in named if n=='МАНХЭТТЕН'][0]
land=''.join(f'<polygon points="{p}"/>' for n,p in named)
out=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 640">
<defs>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .22  0 0 0 0 .1  0 0 0 .9 -.45"/></filter>
<filter id="mot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".007" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .34  0 0 0 0 .14  0 0 0 .8 -.32"/></filter>
<filter id="wc" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="9" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="5"/></filter>
<pattern id="hz" width="1000" height="3.2" patternUnits="userSpaceOnUse"><path d="M0 1.6H1000" stroke="#5E7C86" stroke-width=".55" opacity=".55"/></pattern>
<pattern id="grid29" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(29)"><path d="M0 0H9M0 0V9" stroke="#7A5638" stroke-width=".45" opacity=".55" fill="none"/></pattern>
<pattern id="stip" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="2" r=".55" fill="#6A4A2C" opacity=".35"/><circle cx="5" cy="5.5" r=".45" fill="#6A4A2C" opacity=".3"/></pattern>
<clipPath id="land">{land}</clipPath>
<clipPath id="man"><polygon points="{man}"/></clipPath>
<linearGradient id="sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C3CFCB"/><stop offset="1" stop-color="#AFC0BE"/></linearGradient>
</defs>
<rect width="1000" height="640" fill="#E7DABB"/>
<rect width="1000" height="640" fill="url(#sea)" opacity=".85"/>
<rect width="1000" height="640" fill="url(#hz)"/>
<g fill="none" stroke="#5E7C86" stroke-linejoin="round">{''.join(f'<polygon points="{p}" stroke-width="{w}" opacity="{o}"/>' for n,p in named for w,o in ((26,.10),(16,.14),(8,.2)))}</g>
<g fill="#E9DDBD">{land}</g>
<g filter="url(#wc)">{''.join(f'<polygon points="{p}" fill="{wash[n][0]}" stroke="{wash[n][1]}" stroke-width="5" stroke-opacity=".45" opacity=".88"/>' for n,p in named)}</g>
<rect width="1000" height="640" fill="url(#stip)" clip-path="url(#land)"/>
<rect width="1000" height="640" fill="url(#grid29)" clip-path="url(#man)"/>
<g fill="none" stroke="#4A3220" stroke-width="1.3" stroke-linejoin="round">{land}</g>
<g fill="none" stroke="#6B5235" stroke-width=".5" opacity=".35">{''.join(f'<path d="M{x} 0V640"/>' for x in range(100,1000,100))}{''.join(f'<path d="M0 {y}H1000"/>' for y in range(80,640,80))}</g>
<g font-family="Georgia,'Times New Roman',serif" font-size="14" letter-spacing="3" fill="#4A3220" text-anchor="middle" font-style="italic">{''.join(f'<text x="{x}" y="{y}">{t.capitalize() if False else t}</text>' for x,y,t in labels)}</g>
<g transform="translate(90 560)" opacity=".85">
<circle r="46" fill="none" stroke="#4A3220" stroke-width=".8"/><circle r="40" fill="none" stroke="#4A3220" stroke-width=".5"/>
<g stroke="#4A3220" stroke-width=".4">{''.join(f'<path d="M{40*math.cos(a*math.pi/36):.1f} {40*math.sin(a*math.pi/36):.1f}L{46*math.cos(a*math.pi/36):.1f} {46*math.sin(a*math.pi/36):.1f}"/>' for a in range(72))}</g>
<g stroke="#3A2414" stroke-width=".7">
{''.join(f'<g transform="rotate({r})"><path d="M0 -{L} L{w} 0 L0 0Z" fill="#3A2414"/><path d="M0 -{L} L-{w} 0 L0 0Z" fill="#E7DABB"/></g>' for r,L,w in [(0,44,7),(90,36,6),(180,36,6),(270,36,6),(45,24,4),(135,24,4),(225,24,4),(315,24,4)])}
</g><circle r="3" fill="#9E1F24" stroke="#3A2414" stroke-width=".6"/></g>
<rect width="1000" height="640" filter="url(#mot)" opacity=".5"/>
<rect width="1000" height="640" filter="url(#grain)" opacity=".7"/>
<g fill="none"><rect x="6" y="6" width="988" height="628" stroke="#3A2414" stroke-width="2"/><rect x="13" y="13" width="974" height="614" stroke="#3A2414" stroke-width=".7"/>
<path d="{''.join(f'M{x} 6.5H{x+25}' for x in range(10,990,50))}{''.join(f'M{x} 633.5H{x+25}' for x in range(10,990,50))}" stroke="#3A2414" stroke-width="6"/>
<path d="{''.join(f'M6.5 {y}V{y+25}' for y in range(10,630,50))}{''.join(f'M993.5 {y}V{y+25}' for y in range(10,630,50))}" stroke="#3A2414" stroke-width="6"/></g>
</svg>'''
open('litho.svg','w').write(out);print(len(out))
