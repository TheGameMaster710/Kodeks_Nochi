cd /home/claude/v5
# Публичные данные не должны содержать тайн — они живут в p2_gm.js (§1.3.4)
if grep -q "gm:true" data.js; then echo "ОШИБКА: gm:true в data.js — перенеси в p2_gm.js"; exit 1; fi
# уменьшенные копии артов для рамок в списках (images/thumb)
python3 - <<'PY'
import glob,os
from PIL import Image
os.makedirs('images/thumb',exist_ok=True)
for f in glob.glob('images/*.jpg'):
    n=os.path.basename(f)[:-4]
    for w in (240,480):
        o='images/thumb/%s-%d.jpg'%(n,w)
        if os.path.exists(o) and os.path.getmtime(o)>=os.path.getmtime(f): continue
        im=Image.open(f).convert('RGB'); im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).save(o,quality=86)
PY
V=$(sed -n 's/.*<meta name="version" content="v\([0-9.]*\)".*/\1/p' p1_head.html)
# Сайт = три файла рядом: index.html (страница и код), style.css (оформление), data.js (тексты хроники)
cat p1_style.css p3k_design.css p3z_util.css p3l_music.css p3m_groups.css p3x_grim.css > style.css
# Оформление «Журнал» (p3x_grim.js): подставить картинки из grim_assets/ и подписи районов карты
python3 - <<'PY'
import base64 as B,json,re
js=open('p3x_grim.js').read()
for k,f in (('SHROUDR','grim_assets/shroud-round.svg'),('SHROUD','grim_assets/shroud.svg'),('LITHO','grim_assets/litho.svg')):
    js=js.replace('%%'+k+'%%','data:image/svg+xml;base64,'+B.b64encode(open(f,'rb').read()).decode())
sv=open('images/city-map.svg').read()
bo={t:[float(x),float(y)] for x,y,t in re.findall(r'<text x="([\d.]+)" y="([\d.]+)"[^>]*>([^<]+)</text>',sv)}
js=js.replace("'%%BORO%%'",json.dumps(bo,ensure_ascii=False))
js=js.replace("'%%ICONS%%'",open('grim_assets/icons.json').read())
assert '%%' not in js
open('p3x_grim.built.js','w').write(js)
# фон «Журнала»: тёмный дуб плиткой
css=open('style.css').read().replace('%%OAK%%','data:image/jpeg;base64,'+B.b64encode(open('grim_assets/oak.jpg','rb').read()).decode())
assert '%%OAK%%' not in css
open('style.css','w').write(css)
PY
{ cat p1_head.html p2_body.html p3a_core.js p3b_pages.js p3c_dice.js p3d_tools.js p3f_auth.js p3g_pcsync.js p3h_coterie.js p3i_gm.js p3j_sheet.js p3k_design.js p3l_music.js p3m_groups.js p3e_home.js; } \
  | sed "s|href=\"style.css\"|href=\"style.css?v=$V\"|; s|src=\"data.js\"|src=\"data.js?v=$V\"|" > index.html
# слой «Журнал» — в конец последнего скрипта страницы (после загрузки и первого route())
python3 -c "
s=open('index.html').read();i=s.rindex('</script>')
open('index.html','w').write(s[:i]+open('p3x_grim.built.js').read()+'\n'+s[i:])"
rm -f p3x_grim.built.js
# kodeks-nochi.html — тот же сайт одним файлом (офлайн, проверки, тесты, предпросмотр)
python3 -c "
s=open('index.html').read();css=open('style.css').read();data=open('data.js').read()
import re
s,a=re.subn(r'<link rel=\"stylesheet\" href=\"style\.css[^\"]*\">',lambda m:'<style>\n'+css+'</style>',s)
s,b=re.subn(r'<script src=\"data\.js[^\"]*\"></script>',lambda m:'<script>\n'+data+'</script>',s)
assert a==1 and b==1,(a,b)
open('kodeks-nochi.html','w').write(s)
open('check.js','w').write(s[s.rindex('<script>')+8:s.rindex('</script>')])"
node --check data.js && node --check check.js && echo SYNTAX_OK
node make_gm_json.js
# Проверка текста (RULES.md, «Процесс работы»): утечки тайн и ссылки в никуда останавливают сборку
python3 check_text.py || { echo 'СБОРКА ОСТАНОВЛЕНА: исправь ошибки check_text'; exit 1; }
