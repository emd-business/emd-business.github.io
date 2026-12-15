/* ---------- إدخال الطلب من رسالة ---------- */
var parserP=null,lastMsg='';
function loadParser(){
  if(window.EMDParse)return Promise.resolve(window.EMDParse);
  if(!parserP)parserP=new Promise(function(ok,no){var sc=document.createElement('script');sc.src='parse.js?v=1';sc.onload=function(){ok(window.EMDParse)};sc.onerror=function(){parserP=null;no(new Error('parse.js'))};document.head.appendChild(sc)});
  return parserP;
}
function importSheet(msg){
  /* مطابق لنافذة «🤖 استيراد طلب من رسالة» في التطبيق الحالي: «✨ تحليل الطلب» (يتوهج عند رسالة جاهزة من معالج الترحيب)، «🧠 قراءة ذكية»، «✍️ كتابة طلب يدوي»، «مسح»، «🧠 التعلّم»، «📝 رسائل جاهزة للعملاء» */
  var d=openSheet('<div class="sh"><div><h3>🤖 استيراد طلب من رسالة</h3><small>الصق الرسالة كما وصلت، حتى لو كانت غير مرتبة.</small></div><button class="x" data-act="close">إغلاق ✕</button></div>'+
    '<textarea class="in msg" id="rawMsg" placeholder="مثال:&#10;ابي ٢ عطر عود ملكي&#10;محمد 99112233&#10;نزوى">'+esc(msg||'')+'</textarea>'+
    '<div class="foot"><button class="btn dark'+(msg?' glow':'')+'" data-act="doParse">✨ تحليل الطلب</button><button class="btn aib on" style="width:auto;margin:0" data-act="aiReadMsg">🧠 قراءة ذكية</button></div>'+
    '<div class="foot"><button class="btn" data-act="manualOrder">✍️ كتابة طلب يدوي</button><button class="btn" data-act="clearMsg">مسح</button></div>'+
    '<div class="foot"><button class="btn" data-act="learnSheet">🧠 التعلّم</button><button class="btn" data-act="tplOpen">📝 رسائل جاهزة للعملاء</button></div>'+
    (navigator.clipboard&&navigator.clipboard.readText?'<button class="btn" data-act="pasteMsg" style="width:100%;margin-top:6px">📋 لصق من الحافظة</button>':''));
  loadParser().catch(function(){});
  setTimeout(function(){var t=$('rawMsg');if(t&&!t.value)t.focus()},60);
  return d;
}
/* «🧠 التعلّم»: الكلمات التي تعلّمها التحليل من تصحيحاتك (كلمة العميل = المنتج)، مع حذف أي كلمة */
var LEARN_AK='emd_rb_learn103';
function learnData(){var d;try{d=JSON.parse(lsGet(LEARN_AK)||'{}')||{}}catch(e){d={}}d.alias=d.alias||{};return d}
function learnSheet(){var A=learnData().alias,K=Object.keys(A).filter(function(k){return A[k]&&A[k].p});
  openSheet('<div class="sh"><div><h3>🧠 ما تعلّمه التطبيق</h3><small>عندما تصحّح منتجًا بعد التحليل يتعلّم التطبيق كلمة العميل، فيفهمها تلقائيًا في المرة القادمة.</small></div><button class="x" data-act="backImport">رجوع ✕</button></div>'+
    (K.length?K.map(function(k){return '<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)"><span>«'+esc(A[k].src||k)+'» = <b>'+esc(A[k].p)+'</b></span><button class="btn" data-act="learnDel" data-k="'+esc(k)+'">🗑️ حذف</button></div>'}).join(''):'<p class="note">لم يتعلّم التطبيق أي كلمة بعد. ستظهر هنا الكلمات بعد أول تصحيح.</p>'))}
function learnDel(k){var d=learnData();delete d.alias[k];lsSet(LEARN_AK,JSON.stringify(d));learnSheet()}
function aiReadMsg(){var raw=($('rawMsg')||{}).value||'';if(!raw.trim()){toast('ألصق الرسالة أولًا');return}doParse(function(){aiRead(document.querySelector('[data-act=aiRead]'))})}
function doParse(after){
  var raw=($('rawMsg')||{}).value||'';if(!raw.trim()){toast('ألصق الرسالة أولًا');return}
  lastMsg=raw;
  loadParser().then(function(P){
    P.setup({prods:function(){return db.products},lk:'emd_rb_learn232',ak:'emd_rb_learn103'});
    var r=P.parse(parseClean(raw)); // تنظيف V120 كما في التطبيق الحالي
    var its=r.items.map(function(x){var p=x.p?product(x.p):null;return x.p?{name:x.p,qty:x.q,unitPrice:catPrice(p),parsed:1}:{name:'',qty:x.q,raw:x.raw,opts:x.opts,parsed:1}});
    var pre={name:r.name,phone:r.phone,place:r.place,company:r.company,method:r.method,paymentMethod:r.pay,note:r.note,products:its,paymentStatus:'unpaid'};
    var c=r.phone&&custByKey(phoneKey(r.phone));
    if(c){if(!pre.name)pre.name=c.name||'';if(!pre.place)pre.place=c.place||''}
    var st={r:r,cust:c};
    aiLast={pre:JSON.parse(JSON.stringify(pre)),st:st};
    closeSheet();newOrder(pre,st);if(after)after();
  }).catch(function(){toast('تعذّر تحميل المحلّل. تحقّق من الاتصال وحاول مجددًا.')});
}
function importBar(st){
  var r=st.r,miss=[];if(!r.phone)miss.push('الرقم');if(!r.place)miss.push('المكان');if(!r.items.length)miss.push('المنتجات');
  var amb=r.items.filter(function(x){return !x.p}).length;
  var h='';
  if(st.cust)h+='<div class="okbar">👤 عميل سابق: '+esc(st.cust.name||st.cust.phone)+' — عدد طلباته: '+((st.cust.orders||[]).length||'—')+'</div>';
  if(r.left.length)h+='<div class="left">🟡 كلمات لم تُفهم: '+r.left.map(function(x){return '<b>'+esc(x)+'</b>'}).join(' ')+'<small>إن كانت منتجًا فأضفه بزر «＋ إضافة منتج» واختره، وسيتعلّمه التطبيق للمرات القادمة.</small></div>';
  if(miss.length)h+='<div class="left">⚠️ لم أجد في الرسالة: '+miss.join('، ')+'. أكملها يدويًا.</div>';
  else if(amb)h+='<div class="left">⚠️ '+(amb===1?'منتج واحد يحتاج':'عدد '+amb+' منتجات تحتاج')+' اختيارك من القائمة.</div>';
  else if(!r.left.length&&!st.ai)h+='<div class="okbar">✅ فهمتُ الرسالة كاملة.</div>';
  return h+aiImportBar(st);
}
function learnImport(box,st,o){
  try{
    var fin={place:o.place,items:[]};
    box.querySelectorAll('.it').forEach(function(row){var nm=row.querySelector('[data-k=name]').value.trim();if(!nm)return;
      fin.items.push({p:nm,q:Math.max(1,Math.round(num(row.querySelector('[data-k=qty]').value))||1),raw:row.dataset.raw||'',added:!row.dataset.parsed})});
    var P=window.EMDParse,snap=P.snap?P.snap():null,out=P.learn(st.r,fin);
    if(out&&out.length)setTimeout(function(){learnAsk(out,snap)},900);
  }catch(e){}
}

/* سؤال قبل حفظ ما تعلّمه التحليل من تصحيحك (مراجعة الاستخدام 2026-12-12): كان يحفظ بصمت، فقد يتعلّم خطأ يتكرر */
function learnAsk(out,snap){
  var d=openSheet('<div class="sh"><div><h3>🧠 هل أحفظ ما تعلّمته؟</h3><small>من تصحيحك لهذا الطلب. إذا حفظته سيفهمه التحليل تلقائيًا في الطلبات القادمة.</small></div><button class="x" data-act="close">إغلاق ✕</button></div>'+
    '<div class="list">'+out.map(function(x){return '<div class="card" style="padding:10px 12px;margin:6px 0;font-weight:700">'+esc(x)+'</div>'}).join('')+'</div>'+
    '<div class="foot"><button class="btn green" type="button" data-lk="ok">✅ احفظ</button><button class="btn" type="button" data-lk="no">↩️ لا تحفظ</button></div>');
  var done=false,fin=function(keep){if(done)return;done=true;if(!keep&&snap&&window.EMDParse.restore)window.EMDParse.restore(snap);closeSheet(d);toast(keep?'🧠 حُفظ، وسيُستخدم في الطلبات القادمة.':'لم يُحفظ شيء.')};
  d.querySelector('[data-lk=ok]').onclick=function(){fin(true)};d.querySelector('[data-lk=no]').onclick=function(){fin(false)};
}
