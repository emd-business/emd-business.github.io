import re,json,os
s=open('/home/user/emd-business.github.io/index.html',encoding='utf-8').read()
def script(i):return re.search(r'<script id="'+re.escape(i)+r'"[^>]*>(.*?)</script>',s,re.S).group(1)
def style(i):return re.search(r'<style id="'+re.escape(i)+r'"[^>]*>(.*?)</style>',s,re.S).group(1)
def rep(t,a,b,n=1):
    c=t.count(a);assert c==n,(a[:80],c,n);return t.replace(a,b)
v411=script('EMD-V411-store')
i=v411.find('var STORE_HTML="');j=i+len('var STORE_HTML=');val,end=json.JSONDecoder().raw_decode(v411[j:])
v411=v411[:i]+v411[j+end+1:]
t=v411
t=rep(t,"if(window.__EMD_V411__)return;window.__EMD_V411__=true;\nvar KEY='emd_store_v411';","var KEY=EMDH.storeKey;")
t=rep(t,"function db(){try{return window.db||JSON.parse(localStorage.getItem('emd_business_v1')||'{}')}catch(e){return {}}}","function db(){return EMDH.db()}")
t=t.replace("window.db","EMDH.db()")
t=rep(t,"(window.EMDCoV430?window.EMDCoV430.storeQty(p):num(p.stock!=null?p.stock:p.qty))","EMDH.storeQty(p)")
# المعاينة: صفحة المتجر الحالية نفسها بدل نسخة مضمّنة
k=t.find("function pvHtml(){");e=t.find("\nvar EYE=",k)
t=t[:k]+r"""function pvHtml(){var d=JSON.stringify(pvData()).replace(/</g,'\\u003c');
  /* صفحة المتجر الحالية نفسها: بيانات المعاينة بدل قراءة المتجر من الخادم، وأي إرسال يتوقف برسالة */
  var shim='<script>window.__PV=1;(function(){var D='+d+',f=window.fetch;window.fetch=function(u,o){u=String(u&&u.url||u);'+
    'if(u.indexOf(\'/rpc/emd_store_get\')>=0)return Promise.resolve(new Response(JSON.stringify(D),{status:200,headers:{\'Content-Type\':\'application/json\'}}));'+
    'if(/supabase\\.co/.test(u))return new Promise(function(){setTimeout(function(){var g=document.getElementById(\'coGo\'),e=document.getElementById(\'err\'),en=document.documentElement.lang===\'en\';'+
    'if(g){g.disabled=false;g.textContent=en?\'Place order\':\'تأكيد الطلب\'}if(e)e.textContent=en?\'👁️ This is a preview. On the real store the order reaches the merchant.\':\'👁️ هذه معاينة فقط. في المتجر الحقيقي يصلك الطلب في التطبيق.\'},400)});'+
    'return f.apply(this,arguments)}})();<\/script>';
  return EMDH.storeHtml().then(function(h){return h.replace(/var SLUG=\(new URLSearchParams\(location\.search\)\.get\('s'\)\|\|''\)\.toLowerCase\(\)\.trim\(\);/,"var SLUG='preview';").replace('<head>','<head>'+shim)})}"""+t[e:]
t=rep(t,"w.querySelector('iframe').srcdoc=pvHtml()}","pvHtml().then(function(h){w.querySelector('iframe').srcdoc=h},function(){toast('تعذّر تحميل المعاينة. تحقّق من الاتصال.')})}")
# الحساب
t=rep(t,"function C(){var c=window.EMDCloudV93;return c&&c.api}","function C(){return EMDH.cloud}")
t=rep(t,"else if(act==='login'){close();try{window.EMDCloudV93.open()}catch(x){}}","else if(act==='login'){close();EMDH.login()}")
# الكتابة في الخادم متوقفة في التجربة (القراءة مسموحة)
t=rep(t,"function fn(action,body){var c=C();","function fn(action,body){if(action!=='orders'&&!EMDH.canWrite())return Promise.reject(new Error('🧪 في التجربة لا يُرسل شيء إلى متجرك الحقيقي.'));var c=C();")
# المؤقتات: تُشغَّل من ساعة التطبيق بدل مؤقتات خاصة
t=rep(t,"setInterval(function(){if(!document.hidden)stockCheck()},45000);","EMDH.every(45000,stockCheck);")
t=rep(t,"setInterval(function(){if(!document.hidden)stageSync()},60000);","EMDH.every(60000,stageSync);")
t=rep(t,"try{window.EMDNotificationsV317&&window.EMDNotificationsV317.badge()}catch(e){}}","EMDH.badge(N)}")
t=rep(t,"function badge(){[$('emd411Btn'),document.querySelector('#emd410Sheet [data-emd411]')].forEach(function(b){if(!b)return;var n=b.querySelector('.emd413-n');\n  if(!N){if(n)n.remove();return}if(!n){n=document.createElement('span');n.className='emd413-n';b.appendChild(n)}n.textContent=N>99?'99+':N})}","function badge(){EMDH.badge(N)}")
# الطلب المعتمد يدخل قاعدة التطبيق بقواعده
t=rep(t,"id:typeof window.nextSequentialOrderId==='function'?window.nextSequentialOrderId():'#'+String(d.orders.length+1).padStart(4,'0'),","id:EMDH.nextId(),")
t=rep(t,"obj.status=(typeof window.hasStockForNewOrderV23==='function'&&window.hasStockForNewOrderV23(obj))?'ready':'waiting';","obj.status=EMDH.hasStock(obj)?'ready':'waiting';")
t=rep(t,"try{if(typeof window.save==='function')window.save()}catch(e){}try{if(typeof window.render==='function')window.render()}catch(e){}","EMDH.save();EMDH.render();")
t=rep(t,"function openLocal415(id){try{if(typeof window.openOrderV26==='function'){window.openOrderV26(id);return}if(typeof window.openOrder31==='function'){window.openOrder31(id);return}}catch(e){}\n  try{show('orders')}catch(e){}}","function openLocal415(id){EMDH.openOrder(id)}")
t=rep(t,"  h+='<div class=\"emd413-pub\">'","  h+='<button type=\"button\" class=\"e173-card\" data-a=\"quick\"><i>⚡</i><span><b>رابط طلب سريع</b><small>أرسل للعميل منتجات محددة، فيطلب بثلاث لمسات.</small></span></button><div class=\"emd413-pub\">'")
t=rep(t,"  else if(act==='poll')poll(true);","  else if(act==='poll')poll(true);\n  else if(act==='quick'){close();window.EMDQuickV173.open()}")
# الحقن في واجهة التطبيق القديم يُحذف؛ الفتح من التطبيق الجديد مباشرة
k=t.find("var MINE={emd410Bar");e=t.find("})();",k)
t=t[:k]+"EMDH.every(55000,function(){poll()});document.addEventListener('visibilitychange',function(){if(!document.hidden)poll()});setTimeout(function(){poll(true)},1500);\n"+t[e:]
k=t.find("function inject(){");e=t.find("\n\n",k);t=t[:k]+t[e:]
assert 'setInterval(function(){inject' not in t
left=sorted(set(re.findall(r'window\.(?!open\b|E215\b|EMD150\b|EMD156Z\b|EMDStoreV411\b|EMDStageV157\b|EMDStockV156\b|__PV\b|matchMedia\b|AudioContext\b|webkitAudioContext\b|innerWidth\b|devicePixelRatio\b|CSS\b|__e154o\b|__e156o\b|__ltH\b|__nS\b)\w+',t)))
print('V411 leftovers',left,'SI',t.count('setInterval'))
mods=[t]
for i in ['EMD-V166-thumbs-js','EMD-V150-design','EMD-V182-season','EMD-V156-zones','EMD-V208-picker','EMD-V215-receipt','EMD-V173-quick']:
    x=script(i)
    x=x.replace("window.db","EMDH.db()").replace("localStorage.getItem('emd_business_v1')","JSON.stringify(EMDH.db())")
    if i=='EMD-V215-receipt':
        x=rep(x,"function call(action,b){var c=window.EMDCloudV93&&window.EMDCloudV93.api;","function call(action,b){if(action!=='list'&&!EMDH.canWrite())return Promise.reject(new Error('sandbox'));var c=EMDH.cloud;")
        x=rep(x,"function gcall(b){var c=window.EMDCloudV93&&window.EMDCloudV93.api;","function gcall(b){if(b&&b.action!=='mine'&&!EMDH.canWrite())return Promise.reject(new Error('🧪 في التجربة لا يُرسل شيء إلى متجرك الحقيقي.'));var c=EMDH.cloud;")
    if i=='EMD-V173-quick':
        x=rep(x,"if(window.__EMD_V173__)return;window.__EMD_V173__=true;\n","")
        x=rep(x,"KEY='emd173_quick'","KEY=EMDH.quickKey")
        x=rep(x,"function C(){var c=window.EMDCloudV93;return c&&c.api}","function C(){return EMDH.cloud}")
        x=rep(x,"(window.EMDCoV430?window.EMDCoV430.storeQty(p):num(p.stock!=null?p.stock:p.qty))","EMDH.storeQty(p)")
        x=rep(x,"window.qrcode(0,'L')","window.EMDqr418(0,'L')")
        k=x.find("/* الأزرار: في شاشة الطلبات");assert k>0;x=x[:k]+"})();\n"
    if i=='EMD-V208-picker':
        x=rep(x,"base=new URL('t/',location.href).href","base=new URL('../t/',location.href).href")
    if i=='EMD-V182-season':
        x=x.replace("if(n++<60)setTimeout(h,250);return","return")
    left=sorted(set(re.findall(r'window\.(EMDCloudV93|db|save|render)\b',x)))
    print(i,len(x),'leftovers',left,'SI',x.count('setInterval'),'MO',x.count('MutationObserver'))
    mods.append('/* ===== '+i+' ===== */\n'+x)
# ----- V246: التصاميم الخاصة بكود سري -----
x=script('EMD-V246-dz')
x=rep(x,"if(window.__EMD_V246__)return;window.__EMD_V246__=1;\n","")
x=rep(x,"function api(){var c=window.EMDCloudV93;return c&&c.api}","function api(){return EMDH.cloud}")
x=rep(x,"function call(action,b){var c=api();","function call(action,b){if(action!=='state'&&!EMDH.canWrite())return Promise.reject(new Error('🧪 في التجربة لا يُفعَّل كود حقيقي'));var c=api();")
x=rep(x,"if(n++<120)setTimeout(hook,250);return","return")
x=rep(x,"LK='emd246_dz';","LK=EMDH.lk('emd246_dz');")
x=rep(x,"function(e){go.disabled=false;say(e&&e.auth?","function(e){go.disabled=false;say(e&&e.sb?e.message:e&&e.auth?")
x=rep(x,"return Promise.reject(new Error('🧪 في التجربة لا يُفعَّل كود حقيقي'));","return Promise.reject(Object.assign(new Error('🧪 في التجربة لا يُفعَّل كود حقيقي.'),{sb:1}));")   # الوحدات في ملف واحد مرتّب: EMD150 موجود عند التشغيل
print('EMD-V246-dz',len(x),'SI',x.count('setInterval'))
mods.append('/* ===== EMD-V246-dz ===== */\n'+x)
# ----- V247: تخصيص المنتج (كتلة بلا معرّف: تُستخرج من تعليق البداية) -----
_a=s.index('<!-- ===== V247');_b=s.index('</script>',_a);_blk=s[_a:_b]
v247css=_blk[_blk.index('<style>')+7:_blk.index('</style>')]
x=_blk[_blk.index('<script>')+8:]
x=x.replace("window.db","EMDH.db()")
x=rep(x,"function call(body){var a=A(),c=a&&a.C();if(!c)return Promise.reject(new Error('auth'));","function call(body){if(body&&body.action!=='sign'&&!EMDH.canWrite())return Promise.reject(new Error('🧪 في التجربة لا يُحفظ التخصيص في المتجر الحقيقي'));var a=A(),c=a&&a.C();if(!c)return Promise.reject(new Error('auth'));")
# تفاصيل الطلب في التطبيق الجديد: نافذة الطلب تطلق حدث emd:orderOpen بدل تغليف openOrderV26 ومؤقت دوري
k=x.find("function wrapOpen(){");e=x.find("\n\n",k);assert k>0 and e>k
x=x[:k]+"document.addEventListener('emd:orderOpen',function(e){detail(e.detail&&e.detail.id)});"+x[e:]
x=rep(x,"document.getElementById('emdOrderBodyV26')","document.getElementById('frm')")
assert 'setInterval' not in x and 'openOrderV26' not in x
print('V247',len(x))
mods.append('/* ===== V247 product customization ===== */\n'+x)
# ----- V266 رسوم التوصيل عند العميل (تظهر / للمندوب / يحددها المتجر)، V283 «📌 تثبيت اللون»، V295 طريقة الاستلام وشركة التوصيل -----
x=script('EMD-V266-fee');x=rep(x,"var K='emd266_fee';","var K=EMDH.lk('emd266_fee');");mods.append('/* ===== EMD-V266-fee ===== */\n'+x)
x=script('EMD-V283-lock');mods.append('/* ===== EMD-V283-lock ===== */\n'+x)
x=script('EMD-V295-dco');x=rep(x,"var K='emd295_dl';","var K=EMDH.lk('emd295_dl');");mods.append('/* ===== EMD-V295-dco ===== */\n'+x)
for i in ['EMD-V266-fee','EMD-V283-lock','EMD-V295-dco']:print(i,'SI',mods[-1].count('setInterval'))
css='\n'.join(style(i) for i in ['EMD-V245-new','EMD-V246-dz-css','EMD-V173-quick-css','EMD-V411-store-css','EMD-V413-store-css','emd414-css','emd415-css','EMD-V150-design-css','EMD-V166-thumbs','EMD-V208-picker-css','EMD-V209-modal-fix','EMD-V215-css','EMD-V266-css','emd-v266-css','EMD-V283-lock-css','emd-v283-css','EMD-V295-css'])
css+='\n'+v247css
head='''/* «🛍️ متجري»: منشئ المتجر وطلباته. يُحمَّل عند الحاجة فقط.
   نُقل من التطبيق الحالي كوحدة واحدة، مع ربطه بالتطبيق الجديد عبر EMDH، وبلا نسخة مضمّنة من صفحة المتجر:
   المعاينة تقرأ صفحة المتجر الحالية نفسها (../store/). في التجربة: لا نشر ولا اعتماد طلبات (القراءة فقط). */
(function(){'use strict';
var EMDH=window.EMDH;
var st=document.createElement('style');st.id='emdStoreCss';st.textContent='''+json.dumps(css,ensure_ascii=False)+''';document.head.appendChild(st);
'''
body='\n'.join(mods)

# صفحات التصاميم: 8 أقسام بدل 3 (طلب عماد 2026-12-11 «قسمهم صفحات لكل قسم»)
SECS=['☕ قهوة ومخابز','🍰 حلويات','🍔 مطاعم وأكل','🌿 عطور وبخور','👗 أزياء وخياطة','💄 تجميل وعناية','🎁 هدايا ومناسبات','🖨 طباعة وخدمات']
SEC={1:'awning bottlerack chalet dough enso homecorner infusion majlis marble mihmas oven rainy slowbrew arch calm roastdrum pourover mihbaj espressobar latteart icecube drivethru subbox podrack morningbake',
2:'bake bite candy cbox cookie3d crumble cutout engrave fort gazette globe hive hotel jelly lab mosaic orbit patisserie plan ripen souq tale tiers tray wish moon story factory',
3:'camp combo cornfield crew dawn deli dukkan falaj fishboat foodcart foodvan fries gearworks grandma grill harbor heat iftar jukebox popcorn rest scale scrubjar spicesouk stack truck vending wonderworks',
4:'apothecary blend coil dune ember excavate frankincense hafah incenseroute jars jasmine luban mabkhara majlis2 moonphase mortar oud oudlog prism pyramid ripple roseterrace royal smartburner smoke vitrine champ',
5:'loom bauhaus bolts bout boutique bridal buttons cloak crossstitch cuttable dressform dunes filigree fitting generations khareef khatt lattice mandoos midnight paperchain paperdoll pattern peacock pearl pincushion qamariya rack rail redcarpet runway sewing silk sizecard spools tailorstreet vogue wardrobe zari',
6:'aloe backstage beforeafter foam hair hammam herbarium kohl lipstick nightlamp palette ringlight salon scissors serum skinlayers stones henna',
7:'airship arcade balloon bloom comic conserv constell curtain epic firework fireflies ballroom invite letter memories moongarden musicbox oilfest origami palace passport photobooth post premiere series shopfront silent skylantern train umbrella unbox vase wrap capsule',
8:'artboard battery cmyk copier crt daybreak elevator fold giveaway herbar ig ink laser lens pcb photo print3d scope smarthome stamp sticker teardown typeset velvet washer almanac'}
PGN={k:i for i,v in SEC.items() for k in v.split()}
assert len(PGN)==sum(len(v.split()) for v in SEC.values()),'مكرر'
m=re.search(r'PG=(\{[^}]*\})',body);old=json.loads(m.group(1))
miss=set(old)-set(PGN);assert not miss,miss
body=body[:m.start(1)]+json.dumps(PGN,separators=(',',':'))+body[m.end(1):]
o="N=['الطعام والحلويات','الأزياء والجمال والعطور','الهدايا والخدمات']";assert body.count(o)==1;body=body.replace(o,'N='+json.dumps(SECS,ensure_ascii=False))
for a,b in [("p=isLx?(PG[k]||3):3","p=isLx?(PG[k]||8):8"),("var c=[0,0,0,0];","var c=[0].concat(N.map(function(){return 0}));")]:
    assert body.count(a)==1,a;body=body.replace(a,b)
o=".e208p{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;";assert head.count(o)==1
head=head.replace(o,".e208p{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;")
# مفاتيح الجهاز الجانبية: في التجربة تُكتب بأسماء منفصلة
for k in ['emd225_rc','emd415_rej','emd_v72_customer_events','emd173_quick','emd249_whohint','emd246_dz']:
    body=body.replace("localStorage.getItem('"+k+"'","localStorage.getItem(EMDH.lk('"+k+"')").replace("localStorage.setItem('"+k+"'","localStorage.setItem(EMDH.lk('"+k+"')")
assert not re.search(r"localStorage\.(setItem|removeItem)\('",body),re.findall(r"localStorage\.(?:setItem|removeItem)\('[^']*'",body)
out=head+body+'\n})();\n'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lazy','store.js'),'w',encoding='utf-8').write(out)
print('store.js',len(out))
