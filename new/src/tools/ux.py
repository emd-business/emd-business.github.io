# تحسينات «ما يُتوِّه المستخدم» (مراجعة 2026-12-11) على الوحدات المنقولة lazy/*.js — يُشغَّل من test-all.sh بعد fusha.py.
# مثل fusha.py: كل زوج (النص كما نُقل من التطبيق الحي، البديل). آمن للتكرار.
import os,glob,json
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAIRS=[
 # تبويبات منشئ المتجر: أسماء أوضح بدل «التصميم/الهوية/الواجهة» المتقاربة
 ("var TABS=[['design','🎨 التصميم'],['id','الهوية'],['front','الواجهة'],['contact','التواصل'],['ship','التوصيل والدفع'],['prod','المنتجات'],['pub','الرابط']]",
  "var TABS=[['design','🎨 شكل المتجر'],['id','🏷️ الاسم والشعار'],['front','📝 نصوص الصفحة'],['contact','📞 التواصل'],['ship','🚚 التوصيل والدفع'],['prod','📦 المنتجات'],['pub','🔗 الرابط والنشر']]"),
 ("نص شريط الإعلان في تبويب «الواجهة»","نص شريط الإعلان في تبويب «📝 نصوص الصفحة»"),
 # صور معاينة التصاميم من new/t/ (أُعيد تصوير ما ظهر فيه شعار مكسور، 2026-12-11)؛ t/ في الجذر للتطبيق الحي يبقى كما هو
 ("base=new URL('../t/',location.href).href","base=new URL('t/',location.href).href"),
 # شريط النسخ الاحتياطي الأحمر لا يظهر إذا كان الحساب السحابي متصلًا (السحابة تحفظ نسخة يومية)، وبالفصحى
 ("var lb=lastBk(),limit=(c.hours||24)*36e5;\n    if(!lb)show('ما أخذت <b>","var lb=lastBk(),limit=(c.hours||24)*36e5;if(document.querySelector('#cloudChip.ok'))return;\n    if(!lb)show('لم تأخذ <b>"),
 ("وقد تضيع إذا مُسح المتصفح أو تغيّر الجوال.","وقد تضيع إذا مُسح المتصفح أو تغيّر الهاتف."),
 # جملة الأسعار في المالية
 ("حدّد سعر البيع مرة وحدة، وكل طلب جديد ياخذ السعر تلقائيًا.","حدّد سعر البيع مرة واحدة، وكل طلب جديد يأخذ السعر تلقائيًا."),
 # «20 طلب» في التحصيل
 ("<div class=\"eq\">'+list.length+' طلب</div>","<div class=\"eq\">'+(list.length===1?'طلب واحد':list.length===2?'طلبان':list.length<=10?list.length+' طلبات':list.length+' طلبًا')+'</div>"),
 # تنبيه: منتجات بلا تكلفة تجعل صافي الربح غير دقيق (مراجعة الاستخدام 2026-12-12)
 ("− المصروفات \'+fmt(s.ex)+\'</div></div>\';","− المصروفات \'+fmt(s.ex)+\'</div>\'+(function(){var n=arr(D()&&D().products).filter(function(p){return !catCost(p)}).length;return n?\'<div class=\"eq\" style=\"color:#b45309;font-weight:800\">⚠️ \'+n+\' \'+(n===1?\'منتج\':n<=10?\'منتجات\':\'منتجًا\')+\' بلا تكلفة، فالربح الظاهر أعلى من الحقيقي. أضف التكلفة من «🏷️ الأسعار».</div>\':\'\'})()+\'</div>\';"),
 # البيع المباشر على الكمبيوتر: المنتجات عمود كامل، والعميل والفاتورة والدفع في العمود الآخر (كانت الفاتورة والدفع تحت الشاشة)
 ("@media(min-width:860px){.emd113-cols{grid-template-columns:1fr 1fr;column-gap:12px;align-items:start}}","@media(min-width:860px){.emd113-cols{grid-template-columns:1fr 1fr;column-gap:12px;align-items:start}.emd113-cols>.emd113-box:has(#emd113Pl){grid-column:2;grid-row:1/span 8}.emd113-cols>.emd113-box:has(#emd113Note){order:9}}"),
 # الرسالة الجماعية: لا يُحدَّد كل العملاء تلقائيًا عند الفتح؛ التاجر يختار فئة أو «تحديد الكل» بنفسه (مراجعة الاستخدام 2026-12-12)
 ("st.step=1;st.filter='all';st.area='';st.prod='';st.q='';selectAll(filtered(people()))}","st.step=1;st.filter='all';st.area='';st.prod='';st.q='';st.sel={}}"),
 ("if(a==='to2'){if(!selCount())return;","if(a==='to2'){if(!selCount()){toast('اختر فئة من الأعلى، أو اضغط «تحديد الكل».');return}"),
]
EN={'لم تأخذ':"You haven't taken",'حسابي':'Account','🎨 شكل المتجر':'🎨 Store look','🏷️ الاسم والشعار':'🏷️ Name & logo','📝 نصوص الصفحة':'📝 Page texts','📞 التواصل':'📞 Contact','🚚 التوصيل والدفع':'🚚 Delivery & payment','📦 المنتجات':'📦 Products','🔗 الرابط والنشر':'🔗 Link & publish','❔ ما معنى هذه المراحل؟':'❔ What do these stages mean?','❔ مراحل الطلب':'❔ Order stages','نتائج البحث':'Search results','⚠️ المخزون لا يكفي لهذا الشحن':'⚠️ Not enough stock for this shipment','اشحن دون خصم من المخزون':'Ship without deducting stock'}
files={f:open(f,encoding='utf8').read() for f in glob.glob(os.path.join(S,'lazy','*.js'))}
for a,b in PAIRS:
  hit=sum(s.count(a) for s in files.values());done=sum(s.count(b) for s in files.values())
  assert hit or done,'لم يعد موجودًا: '+a[:60]
  for f in files:files[f]=files[f].replace(a,b)
L=os.path.join(S,'lazy','lang.js');A='"المزيد": "More",';s=files[L];assert A in s
add=''.join(' '+json.dumps(k,ensure_ascii=False)+': '+json.dumps(v,ensure_ascii=False)+',' for k,v in EN.items() if json.dumps(k,ensure_ascii=False)+':' not in s)
if add:files[L]=s.replace(A,A+add,1)
for f,s in files.items():
  if open(f,encoding='utf8').read()!=s:open(f,'w',encoding='utf8').write(s)
print('ux:',len(PAIRS),'تبديل،',len(EN),'ترجمة')
