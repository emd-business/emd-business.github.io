/* ---------- 7) الإعدادات والتجربة ---------- */
/* مركز الإعدادات: نفس أقسام «⚙️ إعدادات EMD Business» وبطاقاتها في التطبيق الحالي (V327 + V445) */
var SET_I={
 profile:['🏢 بيانات النشاط','الاسم والتواصل والموقع والعملة. تظهر في الفاتورة والملصق.',function(){setRun(function(){EMDBusinessProfileV333.open()})}],
 prefix:['🔤 حروف رقم الطلب',function(){var p=prefix();return 'الحالية: '+p+'. تظهر قبل رقم كل طلب مثل '+p+'-0042.'},function(){setRun(function(){EMDPrefixV129.open()})}],
 wizard:['🚀 معالج الإعداد السريع','المتجر والمنتجات وشركات الشحن خطوة بخطوة.',function(){setRun(function(){EMDOnboardV92.open();langWiz()})}],
 modes:['🧭 نوع النشاط',function(){return 'الحالي: '+MODE_NAME[mode()]+'. يحدّد الشريط السفلي والأدوات الظاهرة.'},function(){modesOpen()}],
 branches:['🏢 الفروع والمخازن','المخزون في كل مخزن، والتحويلات بين الفروع.',function(){coOpen('home')}],
 invd:['🧾 تصميم الفاتورة','القالب واللون وتصميمك الخاص من Canva وفاتورة المتجر.',function(){setClose();invLoad().then(function(I){I.designer(null)},function(){toast('تعذّر الفتح. تحقّق من الاتصال.')})}],
 quick:['🏷️ الملصق السريع','تصميم الملصق الذي يُطبع بزر «🏷️ ملصق» ومقاسه.',function(){quickLabelSettings()}],
 invp:['🧾 اقتراح إرسال الفاتورة',function(){return invpOn()?'مفعّل: يظهر اقتراح إرسال الفاتورة بعد استلام الطلب. اضغط للإيقاف.':'متوقف. اضغط لتفعيل اقتراح إرسال الفاتورة بعد استلام الطلب.'},function(){setRun(function(){EMDInvPromptV117.set(!EMDInvPromptV117.on());setPaint()})}],
 push:['🔔 الإشعارات','طلبات المتجر الجديدة، والتقييمات، والمخزون، وملخص اليوم على جوالك.',function(){setClose();pushSheet()}],
 wa:['💬 رسالة واتساب','قالب الرسالة التي تُرسل للعميل ومتغيراتها.',function(){setRun(function(){openWaTemplate()})}],
 tpl:['📝 رسائل طلب جاهزة للعملاء','نماذج يملؤها العميل ويعيدها إليك.',function(){setRun(function(){EMDOrderTemplatesV121.open()})}],
 ign:['🧹 جمل يتجاهلها التحليل','أسطر في رسالة الطلب لا يقرؤها التحليل.',function(){setRun(function(){EMDParseCleanV120.open()})}],
 dup:['♻️ الطلبات المكررة','قواعد كشف الطلبات المكررة ومعالجتها.',function(){setRun(function(){openDuplicateSettings54()})}],
 look:['🎨 المظهر والهوية','الثيم والألوان والشعار وحجم العرض.',function(){lookOpen()}],
 lang:['🌐 اللغة',function(){return langDesc()},function(){langToggle()}],
 btn:['🎛️ شكل الأزرار والشريط السفلي','شكل الأيقونات وأزرار الشريط السفلي على الجوال.',function(){icOpen()}],
 ord:['↕️ ترتيب الأزرار والأقسام','ترتيب أزرار الشريط وأقسام الصفحات.',function(){setRun(function(){EMDLayoutV114.open()})}],
 qa:['⚡ الإجراءات السريعة','الاختصارات التي تظهر في قائمة «إجراءات سريعة».',null],
 dash:['📊 بطاقات الرئيسية','إظهار بطاقات حالات الطلبات أو إخفاؤها.',function(){setRun(function(){EMDDashboardV337.open()})}],
 dord:['↕️ ترتيب بطاقات الرئيسية','ترتيب بطاقات حالات الطلبات.',function(){setRun(function(){EMDDashboardOrderV338.open()})}],
 dpri:['🎯 إبراز الحالات المهمة','تمييز البطاقات التي فيها طلبات تحتاج انتباهك.',function(){setRun(function(){EMDDashboardPriorityV339.open()})}],
 staff:['👥 الموظفون','إظهار زر الموظفين وإدارة الموظفين وصلاحياتهم.',function(){stLoad().then(function(){EMDStaffHideV111.open()},function(){toast('تعذّر الفتح. تحقّق من الاتصال.')})}],
 lock:['🔐 قفل التطبيق','كلمة المرور والقفل التلقائي وتسجيل الخروج.',function(){lkOpen()}],
 sec:['🧾 الأدوار وسجل العمليات','الصلاحيات وسجل العمليات المهمة.',function(){setRun(function(){EMDSecurityV315.open()})}],
 rec:['🛟 رمز استرجاع المدير','رمز يعيد لك رمز المدير إذا نسيته.',function(){stLoad().then(function(){EMDOwnerRecoveryV119.manage()},function(){toast('تعذّر الفتح. تحقّق من الاتصال.')})}],
 bk:['💾 النسخة الاحتياطية والاستعادة','تصدير نسخة، واستيراد نسخة، ونقطة استعادة.',function(){setRun(function(){EMDBackupV313.open()})}],
 bk2:['📊 حالة التخزين والتذكير','آخر نسخة، ونسبة التخزين، وتذكير النسخ.',function(){setRun(function(){EMDBackupReminderV122.open()})}],
 lost:['🛟 استرجاع الطلبات المفقودة','البحث في النسخ التلقائية عن طلب اختفى.',function(){setRun(function(){EMDRecoverV124.open()})}],
 help:['🆘 المساعدة والدعم','أسئلة شائعة، وإرسال مشكلة أو اقتراح.',function(){setClose();supportOpen()}],
 pwa:['📲 تثبيت التطبيق على الجوال','طريقة إضافة التطبيق إلى الشاشة الرئيسية.',function(){pwaInstall()}]};
var SET_G={layout:['🎛️ تخصيص الأزرار والرئيسية','شكل الأزرار وترتيبها، والإجراءات السريعة، وبطاقات الرئيسية.',['btn','ord','qa','dash','dord','dpri']],
 secg:['🔐 الحماية والصلاحيات','قفل التطبيق، والأدوار وسجل العمليات، ورمز الاسترجاع.',['lock','sec','rec']],
 data:['💾 النسخ والاستعادة','النسخة الاحتياطية، وحالة التخزين، واسترجاع الطلبات المفقودة.',['bk','bk2','lost']]};
var SET_S=[['🏢 النشاط',['profile','modes','branches','prefix','wizard']],['🧾 الفاتورة والملصق',['invd','quick','invp']],['💬 الرسائل والطلبات',['push','wa','tpl','ign','dup']],['🎨 الشكل والتخصيص',['look','@layout','lang']],['👥 الموظفون والحماية',['staff','@secg']],['💾 البيانات',['@data']],['🆘 المساعدة',['help','pwa']]];
function invpOn(){try{return POS_LS.getItem('emd_v117_invprompt')!=='0'}catch(e){return true}}
function setItem(k){var it=SET_I[k],d=typeof it[1]==='function'?it[1]():it[1];return '<button type="button" class="emd327-item" data-si="'+k+'"'+(k==='invp'?' id="emd117Item"':'')+'><b>'+esc(it[0])+'</b><span>'+esc(d)+'</span></button>'}
function setEntry(k){if(k==='branches'&&mode()!=='company')return '';if(k.charAt(0)!=='@')return setItem(k);var g=SET_G[k.slice(1)];return '<button type="button" class="emd327-item e445-grp" data-sg="'+k.slice(1)+'"><b>'+esc(g[0])+'</b><span>'+esc(g[1])+'</span></button>'}
function setBody(){return SET_S.map(function(s){return '<div class="e445-sec"><div class="e445-t">'+s[0]+'</div><div class="emd327-grid">'+s[1].map(setEntry).join('')+'</div></div>'}).join('')+
  (CLOUD_SANDBOX?'<div class="e445-sec"><div class="e445-t">🧪 التجربة</div><p class="emd327-sub" style="margin:0 0 8px">مصدر البيانات الحالي: <b>'+esc(srcLabel())+'</b>. تعديلاتك هنا تبقى داخل التجربة فقط ولا تصل إلى تطبيقك الأصلي.</p><div class="emd327-grid">'+
(mode()==='online'?'':'<button type="button" class="emd327-item" data-act="posSet" data-v="prn"><b>🖨️ الطابعات</b><span>الاتصال بالطابعة، وتحديد طابعة كل عمل ومقاسه.</span></button><button type="button" class="emd327-item" data-act="posSet" data-v="inv"><b>🧾 تصميم الفاتورة</b><span>القالب واللون والحقول وطريقة الإرسال.</span></button>')+
    (lsGet(LIVE_KEY)?'<button type="button" class="emd327-item" data-act="recopy"><b>🔁 إعادة نسخ بياناتي</b><span>نسخة جديدة من بيانات تطبيقك الحالي.</span></button>':'')+
    '<button type="button" class="emd327-item" data-act="cloud"><b>☁️ الحساب والحفظ في السحابة</b><span>تسجيل الدخول والمزامنة.</span></button><button type="button" class="emd327-item" data-act="openFile"><b>📂 فتح ملف نسخة احتياطية</b><span>تجربة التطبيق على ملف نسخة.</span></button>'+
    '<button type="button" class="emd327-item" data-act="demo" data-n="40"><b>🧪 بيانات تجريبية صغيرة</b><span>40 طلبًا.</span></button><button type="button" class="emd327-item" data-act="demo" data-n="1500"><b>⚡ بيانات كبيرة لاختبار السرعة</b><span>1500 طلب.</span></button></div></div>':'')}
function setClose(){var m=$('setHub');if(m)m.remove();var g=$('e445G');if(g)g.remove();storeRow()}
function setPaint(){var b=$('setBody');if(b)b.innerHTML=setBody()}
function settingsSheet(){setClose();
  var m=document.createElement('div');m.id='setHub';m.className='emd327-settings-modal show';
  m.innerHTML='<div class="emd327-settings-card" role="dialog" aria-modal="true"><div class="emd327-head"><div><h2>⚙️ إعدادات EMD Business</h2><div class="emd327-sub">مركز واحد لإعدادات النظام، الأمان، البيانات، والذكاء الاصطناعي. أدوات التشغيل اليومية تبقى خارج الإعدادات.</div></div><button type="button" class="emd327-close" data-sx="1">إغلاق ✕</button></div><input id="setQ" class="in set-q" type="search" placeholder="🔎 ابحث في الإعدادات، مثل: الفاتورة، الرمز، واتساب" aria-label="بحث في الإعدادات"><div id="setBody"></div></div>';
  document.body.appendChild(m);setPaint();
  $('setQ').addEventListener('input',function(){setFind(this.value)});
  m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-sx]'))return setClose();
    var b=e.target.closest('[data-si],[data-sg]');if(b){e.stopPropagation();if(b.hasAttribute('data-sg'))return setGroup(b.getAttribute('data-sg'));setRunItem(b.getAttribute('data-si'))}
    else if(e.target.closest('[data-act]'))setTimeout(setClose,0)});
}
function setRunItem(k){var f=SET_I[k]&&SET_I[k][2];if(!f){toast('⏳ هذه الأداة تُنقل إلى النسخة الجديدة قريبًا.');return}if(k!=='invp'&&k!=='pwa')setClose();f()}
function setGroup(g){var x=SET_G[g],o=document.createElement('div');o.id='e445G';o.className='show';
  o.innerHTML='<div class="w"><div class="h"><b>'+esc(x[0])+'</b><button type="button" class="x" data-gx="1">✕</button></div>'+x[2].map(setItem).join('')+'</div>';
  document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-gx]'))return o.remove();var b=e.target.closest('[data-si]');if(b){o.remove();setRunItem(b.getAttribute('data-si'))}})}
function srcLabel(){var s=meta.source||'';return s==='live'?'نسخة من بيانات تطبيقك':s==='cloud'?'نسختك في السحابة':s.indexOf('file:')===0?'ملف '+s.slice(5):s.indexOf('demo')===0?'بيانات تجريبية':'—'}
function recopy(){
  var live=lsGet(LIVE_KEY);if(!live)return;
  if(!confirm('سيتم استبدال بيانات التجربة بنسخة جديدة من بيانات تطبيقك. تطبيقك نفسه لن يتغير. متابعة؟'))return;
  try{closeSheet();adopt(JSON.parse(live),'live');boot();toast('🔁 نُسخت بياناتك إلى التجربة')}catch(e){toast('تعذر قراءة بيانات التطبيق')}
}
function banner(){
  $('sbx').innerHTML='<span>🧪 <b>نسخة تجريبية من التطبيق الجديد</b> · '+esc(srcLabel())+' · عدد الطلبات: '+db.orders.length+'. تعديلاتك هنا لا تصل إلى تطبيقك.</span><button data-act="settings">تغيير البيانات</button>';
}

/* بيانات تجريبية */
function demo(n){
  var P=[['عطر ليالي مسقط 100 مل',38,18],['دهن عود ملكي 12 مل',45,25],['عطر ورد طائفي 50 مل',29,13],['مسك أبيض 6 مل',8,3],['بخور مروكي فاخر',15,6],['مبخرة نحاسية',17.5,8],['طقم هدية عطر وبخور',55,28],['معطر مفارش 250 مل',7.5,3],['شموع معطرة',12,5],['ساعة كلاسيك ذهبية',64,35]];
  var products=P.map(function(x,i){return {name:x[0],salePrice:x[1],costPrice:x[2],stock:[40,20,30,90,60,10,8,50,0,5][i]*Math.max(1,Math.round(n/40)),category:''}});
  var names=['مريم الحارثية','سالم البلوشي','فاطمة الكندية','خالد العامري','عائشة الهنائية','يوسف الرواحي','أحمد الشكيلي','نورة السيابية','علي المعمري','هدى الزدجالية'];
  var places=['مسقط - الخوير','السيب - الموالح','نزوى - فرق','صحار - فلج القبائل','بوشر - العذيبة','صلالة - السعادة'];
  var sts=['new','waiting','ready','ready','packing','shipped','received','received','received','received'];
  var orders=[],now=Date.now(),seed=7;function rnd(m){seed=(seed*9301+49297)%233280;return Math.floor(seed/233280*m)}
  for(var i=0;i<n;i++){
    var its=[],k=1+rnd(3);for(var j=0;j<k;j++){var p=P[rnd(P.length)];its.push({name:p[0],qty:1+rnd(3),unitPrice:p[1]})}
    var sub=its.reduce(function(s,x){return s+x.qty*x.unitPrice},0),st=i<12?sts[i%sts.length]:(i<n*0.15?sts[rnd(6)]:'received');
    var at=new Date(now-(i*(n>100?0.6:6)+rnd(5))*36e5).toISOString(),pay=st==='received'||rnd(3)===0?'paid':'unpaid';
    var c=rnd(names.length);
    orders.push({id:'#'+String(n-i).padStart(4,'0'),name:names[c],phone:'9'+(1000000+c*7919%8999999),place:places[c%places.length],company:rnd(2)?'جيناكم':'',products:its,subtotal:sub,total:sub,deliveryFee:0,paymentStatus:pay,paidAmount:pay==='paid'?sub:0,status:st,stockDeducted:st==='shipped'||st==='received',created:at,orderDate:at,history:[{status:st,at:at}]});
  }
  var customers=names.map(function(nm,c){return {name:nm,phone:'9'+(1000000+c*7919%8999999),place:places[c%places.length],orders:[]}});
  return {orders:orders,products:products,customers:customers,orderSeq:n+1};
}

/* بحث في الإعدادات (مراجعة 2026-12-11): يعرض كل أداة يطابق اسمها أو وصفها، ومنها ما داخل المجموعات */
function setFind(q){var b=$('setBody');if(!b)return;q=String(q||'').trim();if(!q)return setPaint();
  var n=function(x){return String(x).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase()},nq=n(q);
  var ws=nq.split(/\s+/).filter(Boolean).map(function(w){return w.length>4?w.replace(/^ال/,''):w}),hit=function(t){t=n(t);return ws.every(function(w){return t.indexOf(w)>-1})};
  var ks=Object.keys(SET_I).filter(function(k){if(k==='branches'&&mode()!=='company')return false;var it=SET_I[k],d=typeof it[1]==='function'?it[1]():it[1];return hit(it[0]+' '+d+' '+(SET_KW[k]||''))});
  var hs=SET_HINT.filter(function(h){return hit(h[0])});
  var hh=hs.map(function(h){return '<div class="emd327-item" style="cursor:default"><b>📍 '+esc(h[1])+'</b><span>'+esc(h[2])+'</span></div>'}).join('');
  b.innerHTML=ks.length||hs.length?'<div class="e445-sec"><div class="e445-t">نتائج البحث</div><div class="emd327-grid">'+ks.map(setItem).join('')+hh+'</div></div>':'<div class="empty">لا توجد إعدادات مطابقة لـ «'+esc(q)+'».</div>'}
/* كلمات إضافية يبحث بها التاجر (مراجعة الاستخدام 2026-12-12) */
var SET_KW={profile:'شعار رقم هاتف عنوان عمله ريال اسم المتجر',prefix:'ترقيم رقم الطلب',wizard:'شحن توصيل شركات البدايه',invd:'طباعه فاتوره قالب',quick:'طباعه ملصق حراري بلوتوث طابعه مقاس',push:'تنبيه اشعار جوال',wa:'واتساب رساله قالب نص الرساله',tpl:'نموذج طلب',dup:'تكرار مكرر',look:'لون الوان ثيم داكن ليلي خط حجم شعار',lang:'انجليزي english عربي',lock:'كلمه السر كلمه المرور رمز قفل خروج',sec:'صلاحيات سجل',staff:'موظف عامل صلاحيات',bk:'نسخه احتياطيه تصدير استيراد ملف',bk2:'تخزين مساحه',lost:'طلب ضاع اختفى مفقود',help:'دعم مشكله مساعده تواصل',pwa:'تثبيت ايفون اندرويد شاشه'};
var SET_HINT=[['سعر اسعار السعر تسعير تكلفه','الأسعار والتكلفة','من «💰 المالية» ← «🏷️ الأسعار»، أو اضغط اسم المنتج في صفحة «📦 المنتجات».'],['رسوم التوصيل شحن شركات شركه الشحن مندوب استلام','رسوم التوصيل وطرق الاستلام في المتجر','من «🏬 المتجر» ← «🚚 التوصيل والدفع». وفي الطلب نفسه تكتب الرسوم وشركة الشحن.'],['منتج منتجات مخزون كميه','المنتجات والمخزون','من «المزيد» ← «📦 المنتجات» أو «🏬 المخزن».'],['متجر تصميم المتجر رابط المتجر','المتجر الإلكتروني','من «المزيد» ← «🏬 المتجر».']];
