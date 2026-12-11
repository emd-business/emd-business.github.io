# يولّد LIBRARY.md (مكتبة الكودات): شرح كل ملف ودواله تلقائيًا من المصدر. شغّله بعد أي تعديل:  python3 tools/library.py
import os,re,glob
S=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(S)
DESC={
'lib/store.js':'التخزين: مفتاح البيانات (نسخة التجربة emd_rb_* أو الحية)، load/save، بيانات التجربة، التثبيت.',
'lib/util.js':'أدوات عامة: رقم النسخة، $ و esc، التواريخ، الأرقام، تطبيع النص العربي normTxt.',
'lib/alpha.js':'V274: إبقاء الصور الشفافة PNG، والعادية JPG خفيفة (ALPHA.has / ALPHA.png).',
'lib/ui.js':'النوافذ السفلية openSheet/closeSheet، التنبيه toast، تحميل الوحدات loadScript.',
'lib/orders.js':'الطلب: الحالات ST، الرقم onum، العميل cname/cphone، المنتجات items، السجل history.',
'lib/products.js':'فهرس المنتجات index() وproduct(name) والأسعار catPrice.',
'lib/money.js':'حساب المبلغ: subtotal/total/paid/remaining/payState ورسوم التوصيل.',
'lib/stock.js':'المخزون: available وshortage وdemand، وترقية الطلبات المنتظرة promoteWaiting.',
'lib/customers.js':'سجل العملاء المجمّع برقم الهاتف customersIndex، و«📣 رسالة جماعية» bulkOpen (يحمّل lazy/bulk.js).',
'lib/wa.js':'رسائل واتساب حسب الحالة waSheet، وجلب رابط التتبع مع إعادة المحاولة (V284).',
'lib/flow.js':'دورة الطلب: التجهيز ← الشحن ← الاستلام، وتغيير الحالة setStatus.',
'lib/print.js':'الطباعة بإطار مخفي printDoc، وفتح الفاتورة openInvoice (يحمّل lazy/invoice.js).',
'lib/sync.js':'دمج البيانات بين الأجهزة سجلًا سجلًا mergeDb، مع حماية حالة الشحن (V285).',
'lib/archive.js':'أرشيف الطلبات القديمة في IndexedDB وفتح طلب مؤرشف archWin.',
'lib/cloud.js':'الحساب والسحابة (Supabase auth + الحفظ)، وموافقة سياسة الخصوصية PDPL (V272: consentCheck/consentBar).',
'lib/storeapi.js':'ربط «🛍️ متجري»: storeState، storeOpen، وتحميل qrcode ثم studio.js ثم store.js.',
'lib/track.js':'رابط تتبع الطلب للعميل trLink (مهلة 12 ث، رموز الأخطاء)، trBoot، وشريط «🔗 لم يُرسل» trPill (V284).',
'lib/push.js':'إشعارات الجوال، وفتح التقييم من الإشعار (rate:).',
'lib/support.js':'المساعدة والدعم (يحمّل lazy/support.js).',
'lib/direct.js':'البيع المباشر، وposHelpers(): الجسر الذي تستعمله كل الوحدات المنقولة (db، ls، openOrder، storeState، coBlock، alias…).',
'lib/finance.js':'المالية (يحمّل invoice.js ثم money.js).',
'lib/modes.js':'نوع النشاط والشريط السفلي.',
'lib/icons.js':'شكل أيقونات الحالات (النافذة في lazy/icons.js).',
'lib/notify.js':'مركز التنبيهات nfLoad، وفتح التقييم الكامل rateOpen (lazy/rate.js).',
'lib/parseclean.js':'تنظيف رسالة الطلب قبل التحليل (V120).',
'lib/dup.js':'كشف الطلب المكرر عند الحفظ.',
'lib/setload.js':'تحميل وحدات الإعدادات المنقولة (lazy/settings.js).',
'lib/look.js':'المظهر: الوضع الليلي ولون التمييز.',
'lib/lang.js':'اللغة الإنجليزية عند الطلب (lazy/lang.js).',
'lib/head.js':'رأس الصفحة وأزراره.',
'lib/bkban.js':'تذكير النسخة الاحتياطية أعلى الصفحة.',
'screens/homecfg.js':'تخصيص الرئيسية.',
'screens/home-orders.js':'الرئيسية وصفحة الطلبات: البحث (الرقم المطابق أولًا + تلميح الأرشيف V288)، ووضع التحديد وشريطه (V36/V298).',
'screens/order-form.js':'نموذج الطلب الجديد/التعديل newOrder وحفظه.',
'screens/import.js':'«🤖 استيراد طلب من رسالة»: التحليل، القراءة الذكية، التعلّم، الرسائل الجاهزة.',
'screens/ai.js':'الذكاء الاصطناعي: القراءة الذكية aiRead (V254–V277: إعادة المحاولة، الاحتمالات، السلسلة، طلب الانتظار، الملاحظات) و«🤖 اسأل EMD».',
'screens/sheets.js':'النوافذ العامة: «كل الصفحات» moreSheet، التنبيهات، قائمة البطاقة.',
'screens/prep.js':'«ماذا أجهز الآن؟»: التجهيز والشحن والاستلام.',
'screens/closing.js':'تقفيلة اليوم.',
'screens/insights.js':'تفاصيل اليوم والأداء وتتبع الطلبات.',
'screens/account.js':'نافذة الحساب: دخول، حساب جديد (مع مربع الموافقة V272)، نسيت كلمة المرور.',
'screens/products.js':'صفحة المنتجات ونموذج المنتج والصور.',
'screens/quickedit.js':'«✏️ تعديل سريع» للمنتجات.',
'screens/customers.js':'صفحة العملاء وزر «📣 رسالة جماعية».',
'screens/settings.js':'الإعدادات وبيانات التجربة وأقسامها (ومنها «🧾 تصميم الفاتورة»).',
'app/events.js':'مستمع نقرات واحد للصفحة كلها: كل data-act هنا.',
'app/boot.js':'التشغيل: التحميل الأول، المؤقتات (التتبع، الموافقة، التنبيهات، الأرشيف).',
}
def funcs(p):
  return re.findall(r'^function (\w+)',open(p,encoding='utf8').read(),re.M)
def first(p):
  t=open(p,encoding='utf8').read(400);m=re.search(r'/\*\s*(.+?)(\*/|\n)',t);return (m.group(1).strip(' -') if m else '')
order=[l.strip() for l in open('ORDER.txt') if l.strip()]
L=[]
L.append('''# EMD Business — مكتبة الكودات (النسخة الجديدة /new/)

> هذا الملف مولَّد بـ `python3 tools/library.py` من المصدر نفسه، فيبقى مطابقًا للكود. لا تعدّله يدويًّا: عدّل الوصف في tools/library.py.

## الفكرة في سطرين
التطبيق الحي ملف واحد ضخم (index.html ≈ 5.2MB) تراكمت فيه مئات الكتل. النسخة الجديدة **نفس الشكل والمزايا** لكن بكود منظم:
ملفات صغيرة لكل موضوع تُجمع في صفحة واحدة خفيفة (≈ 0.34MB)، والمزايا الكبيرة النادرة تُحمَّل **عند الحاجة فقط** من مجلد lazy/.

## المجلدات
| المجلد | ما فيه |
|---|---|
| `lib/` | القواعد والخدمات (التخزين، الطلبات، المال، المخزون، السحابة، التتبع، المزامنة…) |
| `screens/` | الشاشات والنوافذ |
| `app/` | الأحداث (مستمع واحد) والتشغيل |
| `lazy/` | وحدات عند الطلب. أغلبها **مولَّد** من التطبيق الحي بأدوات tools/port-*.py — لا تعدّلها يدويًّا |
| `tools/` | أدوات النقل من التطبيق الحي، وpublish.py (بناء النشر)، وهذه المكتبة |
| `parser/` | مصدر محلّل رسائل الطلبات parse.js واختباراته (189 رسالة + sized + books) |
| `tests/` | اختبارات القواعد والمزامنة والواجهة |
| `static/` | ملفات تُنسخ كما هي |
| `shell.html` | هيكل الصفحة والتنسيق (CSS) |
| `ORDER.txt` | ترتيب ملفات lib/screens/app في البناء |

## الأوامر
```
sh test-all.sh <مجلد>            # كل الاختبارات ثم البناء في المجلد (نسخة التجربة /new/)
python3 tools/publish.py <من> <إلى>  # بناء النشر: يحوّل مفاتيح التجربة emd_rb_* إلى مفاتيح التطبيق الحي ويوقف وضع التجربة
python3 parser/build.py           # إعادة بناء المحلّل بعد تعديل parser/
python3 tools/port-<اسم>.py       # إعادة توليد وحدة lazy/<اسم>.js من index.html الحي
python3 tools/library.py          # تحديث هذا الملف
```

## قواعد ثابتة (يفحصها build.py والاختبارات)
1. كل دالة تُعرّف **مرة واحدة** في كل الملفات.
2. لا `MutationObserver` ولا `setInterval` (إلا الساعة). كل شاشة تُرسم من `render()`، والأحداث كلها في `app/events.js`.
3. **وضع التجربة** (`CLOUD_SANDBOX=true` في /new/): البيانات في مفاتيح `emd_rb_*` منفصلة عن بيانات التاجر الحقيقية، ولا كتابة على السحابة ولا على الأرشيف المشترك ولا على الحساب (`cloudCanWrite()` و`PH.coBlock()`).
4. نصوص التطبيق بالفصحى، والألوان كحلي وذهبي.
5. الوحدات المنقولة تعمل داخل غلاف `(function(RW){ var PH=RW.EMDPosH … new Proxy(window) })`: فيرى الكود القديم `window.db` و`localStorage` و`save` لكنها توجَّه إلى بيانات النسخة الجديدة عبر `posHelpers()` في lib/direct.js.

## كيف أنقل نسخة حية جديدة (مثلًا V299) إلى /new/
1. اسحب آخر index.html حي إلى `/home/user/emd-business.github.io/`.
2. شغّل كل `tools/port-*.py`: ما تغيّر في الكتل المنقولة يدخل تلقائيًّا. إن فشل `rep()` (AssertionError) فقد تغيّر نص في الحي: حدّث الاستبدال.
3. الكتلة الجديدة كليًّا: إن كانت مستقلة (نافذة) اصنع لها `tools/port-<اسم>.py` على نمط port-rate.py / port-bulk.py، وأضف زر الدخول في الشاشة المناسبة وفي `app/events.js`. وإن كانت تعديلًا على شيء مبني في النواة فانقلها يدويًّا إلى الملف المناسب في lib/ أو screens/.
4. `sh test-all.sh` (يشغّل tools/fusha.py ثم ux.py أولًا: يحوّل العبارات العامية المنقولة إلى الفصحى، ويتوقف إن تغيّرت عبارة في الحي) ثم فحص الشاشات، ثم ارفع إلى new/ فقط.
5. حدّث جدول «ما نُقل من الحي» أدناه في tools/library.py.

## ما نُقل من التطبيق الحي (حتى V298)
| النسخة الحية | الميزة | أين في النسخة الجديدة |
|---|---|---|
| V254–V259, V277 | القراءة الذكية: رسالة خطأ الدخول وإعادة المحاولة، الكلمات المحتملة لأكثر من منتج، اختيار نفس السلسلة، الملاحظات من العميل فقط، غير المتوفر/غير المسجل يُحفظ انتظارًا | screens/ai.js |
| V258, V235, V232 | تحليل الرسائل والتعلّم من التصحيحات | parser/ (ext298.html) |
| V260 | «📣 رسالة جماعية» | lazy/bulk.js ← tools/port-bulk.py، الزر في screens/customers.js و«كل الصفحات› أدوات» |
| V266, V269 | رسوم التوصيل (3 طرق) | lazy/store.js ← tools/port-store.py |
| V272 | قانون حماية البيانات: موافقة الحساب الجديد + شريط الموافقة للحسابات القديمة | lib/cloud.js، screens/account.js |
| V273, V286, V287 | تصميم الفاتورة وإرسالها و«📷 ارفع فاتورتك» | lazy/invoice.js ← tools/port-invoice.py، lib/print.js |
| V274 | الصور الشفافة PNG | lib/alpha.js، screens/products.js |
| V276 | «📸 استوديو الصور» | lazy/studio.js ← tools/port-studio.py |
| V283 | «📌 تثبيت اللون» | lazy/store.js |
| V284 | سرعة رابط التتبع وزر «أرسله الآن» | lib/track.js، lib/wa.js |
| V285 | حماية حالة الشحن في المزامنة | lib/sync.js (+ tests/sync.test.js) |
| V288 | البحث برقم الطلب أولًا + تلميح الأرشيف | screens/home-orders.js |
| V288–V290 | تصحيح التكلفة وفترة «♾ الكل» في المالية | lazy/money.js ← tools/port-money.py |
| V295 | خيارات التوصيل في المتجر | lazy/store.js |
| V296 | نافذة التقييم الكاملة وصور النشر | lazy/rate.js ← tools/port-rate.py |
| V298 | التحديد المتعدد: ملصقات/إجراءات/طباعة/تصدير المحدد | screens/home-orders.js |
| V255–V299 (وضع الشركة) | أوامر التوريد والمخزون للشركات | lazy/company.js (كان منقولًا) |

**لم يُنقل بعد:** تحسينات قراءة إيصال المتجر بالذكاء الاصطناعي (V257: حفظ نتيجة قراءة الإيصال) لأنها في صفحة متجر التاجر، وإشعار الخصوصية في صفحة المتجر (store/ ليست جزءًا من /new/).
''')
L.append('\n## الملفات الأساسية (بترتيب البناء)\n')
for p in order:
  f=funcs(p);d=DESC.get(p) or first(p)
  L.append('### `%s` — %d سطر\n%s\n\n**الدوال (%d):** %s\n'%(p,sum(1 for _ in open(p,encoding='utf8')),d,len(f),'، '.join('`%s`'%x for x in f) if f else '—'))
L.append('\n## الوحدات عند الطلب (lazy/)\n| الملف | الحجم | المصدر |\n|---|---|---|\n')
for p in sorted(glob.glob('lazy/*.js')):
  L.append('| `%s` | %d KB | %s |\n'%(p,os.path.getsize(p)//1024,first(p).replace('|','/')))
L.append('\n## أدوات tools/\n')
for p in sorted(glob.glob('tools/*.py')):
  t=open(p,encoding='utf8').readline().lstrip('# ').strip()
  L.append('- `%s`: %s\n'%(p,t))
n=sum(len(funcs(p)) for p in order)
L.append('\n---\nالمجموع: %d ملفًا أساسيًّا، %d دالة، %d وحدة عند الطلب.\n'%(len(order),n,len(glob.glob('lazy/*.js'))))
open('LIBRARY.md','w',encoding='utf8').write(''.join(L));print('LIBRARY.md',os.path.getsize('LIBRARY.md'),'bytes')
