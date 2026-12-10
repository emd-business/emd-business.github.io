/* ---------- الذكاء الاصطناعي (V303، منقول من V454): «🧠 قراءة ذكية» لرسالة الطلب، و«🤖 اسأل EMD» ----------
   يمر عبر دالة الخادم emd-ai (Gemini). يحتاج حسابًا سحابيًّا (الرمز نفسه في lib/cloud.js).
   الخصوصية: اسم العميل ورقمه لا يُرسلان؛ تُستبدل بـ[الاسم]/[عميل] و[رقم]، ولا يُرسل من بيانات المتجر إلا أعداد. */
var AI_FN='https://pfkstppvnebagbdckgbu.supabase.co/functions/v1/emd-ai',AI_KEY='sb_publishable__tfVZiyph-xyB87GzmHrkQ_9DVpPHJ0';
var AI_MSG={auth:'الذكاء الاصطناعي يحتاج حسابًا سحابيًّا. سجّل الدخول من «☁️ احفظ بياناتك بحساب» أولًا.',nokey:'الذكاء الاصطناعي لم يُفعَّل بعد في الخادم.',limit:'انتهى الحد اليومي للذكاء الاصطناعي، ويتجدد غدًا.',busy:'الخدمة مشغولة الآن. أعد المحاولة بعد دقيقة.',image:'تعذّر تجهيز صورة الإيصال.',net:'لا يوجد اتصال بالإنترنت.',budget:'توقف الذكاء الاصطناعي لهذا الشهر لبلوغ الميزانية، ويبقى التحليل العادي يعمل.'};
function aiErr(e){return AI_MSG[e&&e.code||'']||'تعذّر الاتصال بالذكاء الاصطناعي. أعد المحاولة.'}
function aiCall(body){
  if(navigator.onLine===false)return Promise.reject({code:'net'});
  return cToken().catch(function(){throw {code:'auth'}}).then(function(t){
    return fetch(AI_FN,{method:'POST',headers:{apikey:AI_KEY,'Content-Type':'application/json','x-emd-token':t},body:JSON.stringify(body)})})
   .then(function(r){return r.json().catch(function(){return {}}).then(function(j){if(!r.ok||!j.ok)throw {code:j.error||'x'};return j})},function(e){throw e&&e.code?e:{code:'net'}})}
function aiN(s){return normTxt(s).replace(/[ً-ْٰ]/g,'')}
function aiRx(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
var AI_PHONE=/(?:\+|00)?(?:[0-9٠-٩۰-۹][ \-]?){7,}/g;
function aiPhones(t){return String(t||'').replace(AI_PHONE,function(m){return / $/.test(m)?'[رقم] ':'[رقم]'})}
function aiProdNames(text){
  var P=[];db.products.forEach(function(p){var n=String(p&&p.name||'').trim();if(n&&P.indexOf(n)<0)P.push(n)});if(P.length<=400)return P;
  var m=' '+aiN(text)+' '; /* كثرة المنتجات: نرسل الأقرب لكلمات الرسالة */
  return P.map(function(p,i){var s=0;aiN(p).split(' ').forEach(function(w){w=w.replace(/^ال/,'');if(w.length>=2&&m.indexOf(w.slice(0,Math.min(w.length,4)))>=0)s+=w.length});return {p:p,s:s,i:i}})
   .sort(function(a,b){return b.s-a.s||a.i-b.i}).slice(0,400).map(function(x){return x.p})}
function aiProdWords(){return ' '+aiProdNames('').map(aiN).join(' ')+' '}
/* رسالة الطلب: الأرقام، ثم اسم العميل الذي استخرجه التحليل العادي وكلماته */
function aiMask(text,name){
  var t=aiPhones(text);name=String(name||'').trim();if(name.length<2)return t;
  var P=aiProdWords();if(P.indexOf(' '+aiN(name)+' ')>=0)return t; /* التحليل ظن اسم منتج اسمًا */
  function sub(w){t=t.replace(new RegExp('(^|[\\s،,:.(])([ولب]?)'+aiRx(w)+'(?=$|[\\s،,:.)!؟?])','g'),'$1$2[الاسم]')}
  sub(name);name.split(/\s+/).forEach(function(w){if(w.length<3||/^ال/.test(w)&&w.length<5||P.indexOf(' '+aiN(w)+' ')>=0)return;sub(w)});
  return t}

/* ═══ ١) القراءة الذكية لرسالة الطلب ═══ */
var aiLast=null; // {pre,st} آخر تحليل عادي، لإعادة فتح النموذج أو التراجع
function aiImportBar(st){
  if(st.ai){var a=st.ai;
    return '<div class="aicard"><b>✨ القراءة الذكية:</b> '+(a.ch.length?'صُحِّح '+esc(a.ch.join('، '))+'.':'لم تجد ما يحتاج تصحيحًا.')+
      (a.learn.length?'<div>🧠 عند الحفظ سيتعلّم التحليل: '+a.learn.map(function(x){return '<span class="aiu">«'+esc(x[0])+'» = '+esc(x[1])+'</span>'}).join(' ')+'</div>':'')+
      (a.unclear&&a.unclear.length?'<div>❔ لم يتأكد من: '+esc(a.unclear.join('، '))+'</div>':'')+
      '<div class="note">راجع الخانات قبل الحفظ.</div><button type="button" class="btn" data-act="aiUndo">↩️ تراجع</button></div>'}
  var weak=!st.r.phone||!st.r.place||!st.r.items.length||st.r.left.length||st.r.items.some(function(x){return !x.p});
  return '<button type="button" class="btn aib'+(weak?' on':'')+'" data-act="aiRead">🧠 قراءة ذكية'+(weak?' — للرسائل الصعبة':'')+'</button>'}
function aiRead(b){
  if(!aiLast||!lastMsg)return;var X=aiLast,r=X.st.r;
  if(b){b.disabled=true;b.textContent='⏳ جارٍ الفهم…'}
  aiCall({action:'order',text:'(ملاحظة: [الاسم] و[رقم] بيانات أخفاها التطبيق عمدًا، فاترك name وphone فارغين ولا تخمّنهما.)\n'+aiMask(lastMsg,r.name),products:aiProdNames(lastMsg)})
   .then(function(j){var o=j.order||{},pre=JSON.parse(JSON.stringify(X.pre)),ch=[],learn=[];
     function put(k,v,l){v=String(v||'').trim();if(!v||/\[/.test(v)||aiN(pre[k]||'')===aiN(v))return;pre[k]=v;ch.push(l)}
     put('name',o.name,'الاسم');put('phone',o.phone,'الرقم');put('place',o.place,'المكان');put('paymentMethod',o.payment,'طريقة الدفع');put('transfer',o.transfer,'رقم التحويل');
     var nt=String(o.note||'').trim();if(nt&&aiN(pre.note||'').indexOf(aiN(nt))<0){pre.note=/^📝/.test(String(pre.note||'').trim())||!pre.note?nt:pre.note+' — '+nt;ch.push('الملاحظات')}
     var its=(o.items||[]).filter(function(x){return x&&(x.product||x.said)});
     if(its.length){
       var rule={};r.items.forEach(function(x){if(x.p)rule[aiN(x.p)]=x.q});
       var nw=its.map(function(x){var p=x.product?product(x.product):null,q=Math.max(1,+x.qty||1);
         if(!p)return {name:'',qty:q,raw:x.said||x.product,parsed:1};
         var it={name:p.name,qty:q,unitPrice:catPrice(p),parsed:1};
         var said=String(x.said||'').trim();
         if(rule[aiN(p.name)]==null&&said&&aiN(said)!==aiN(p.name)&&said.split(/\s+/).length<=4){it.raw=said;it.ai=1;learn.push([said,p.name])}
         return it});
       var a=pre.products.map(function(x){return aiN(x.name||x.raw)+'×'+x.qty}).join('|'),c=nw.map(function(x){return aiN(x.name||x.raw)+'×'+x.qty}).join('|');
       if(a!==c){pre.products=nw;ch.push('المنتجات')}}
     closeSheet();newOrder(pre,{r:r,cust:X.st.cust,ai:{ch:ch,learn:learn,unclear:o.unclear||[]}});
     aiLast={pre:X.pre,st:X.st}})
   .catch(function(e){toast(aiErr(e));if(b){b.disabled=false;b.textContent='🧠 قراءة ذكية'}})}
function aiUndo(){if(!aiLast)return;closeSheet();newOrder(aiLast.pre,aiLast.st)}

/* ═══ ٢) «🤖 اسأل EMD»: مساعد استخدام التطبيق ═══ */
var aiHist=[],aiSeq=0,aiNameRe=null,aiNameKey='';
function aiNames(){ /* أسماء العملاء كاملة وكلماتها (عدا كلمات المنتجات) ← [عميل] */
  var L=db.orders.concat(db.customers||[]),k=L.length+':'+db.products.length;if(aiNameKey===k)return aiNameRe;
  var P=aiProdWords(),S={};
  L.forEach(function(o){var n=String(o&&o.name||'').trim();if(n.length<2||n.indexOf('[')>=0)return;S[n]=1;
    n.split(/\s+/).forEach(function(w){if(w.length<3||/^ال/.test(w)&&w.length<5||P.indexOf(' '+aiN(w)+' ')>=0)return;S[w]=1})});
  var W=Object.keys(S).sort(function(a,b){return b.length-a.length}).slice(0,4000).map(aiRx);
  aiNameKey=k;aiNameRe=W.length?new RegExp('(^|[\\s،,:.(«"\'\\-])([ولب]?)(?:'+W.join('|')+')(?=$|[\\s،,:.)»"\'!؟?\\-])','g'):null;return aiNameRe}
function aiHide(t){t=aiPhones(t);var r=null;try{r=aiNames()}catch(e){}if(r){t=t.replace(r,'$1$2[عميل]').replace(r,'$1$2[عميل]')}return t}
function aiCtx(){
  var st={},now=new Date(),td=now.toDateString(),mo=now.getFullYear()+'-'+now.getMonth(),nT=0,nM=0,sM=0,unp=0;
  db.orders.forEach(function(o){var s=status(o);st[s]=(st[s]||0)+1;var t=odate(o),d=t?new Date(t):null;
    if(d){if(d.toDateString()===td)nT++;if(d.getFullYear()+'-'+d.getMonth()===mo){nM++;(o.products||[]).forEach(function(p){sM+=(+p.qty||0)*(+p.unitPrice||0)})}}
    if(o.paymentStatus!=='paid'&&s!=='cancelled')unp++});
  var low=db.products.filter(function(p){var a=p&&(p.available!=null?p.available:p.stock);return a!=null&&a!==''&&+a<=2}).slice(0,15).map(function(p){return p.name});
  var L=['عدد الطلبات: '+db.orders.length+' ('+Object.keys(st).map(function(k){return (ST[k]?ST[k].l:k)+' '+st[k]}).join('، ')+')','طلبات اليوم: '+nT,'طلبات هذا الشهر: '+nM+'، ومبيعاتها تقريبًا: '+Math.round(sM*1000)/1000+' ر.ع','طلبات غير مدفوعة بالكامل: '+unp,'عدد المنتجات: '+db.products.length];
  if(low.length)L.push('منتجات قاربت النفاد: '+low.join('، '));
  return aiHide(L.join('\n')).slice(0,2500)}
var AI_QS=['كيف أضيف طلبًا من رسالة واتساب؟','كيف أطبع ملصقات عدة طلبات؟','كيف أنشئ متجري الإلكتروني؟','كيف أحفظ بياناتي وأنقلها لجوال آخر؟'];
function askSheet(){
  var d=openSheet('<div class="sh"><div><h3>🤖 اسأل EMD</h3><small>اسأل عن أي شيء في التطبيق، وسأشرح لك الخطوات.</small></div><button class="x" data-act="close">إغلاق ✕</button></div>'+
    '<div class="chips aiqs">'+AI_QS.map(function(q){return '<button type="button" class="chip" data-act="askQ">'+esc(q)+'</button>'}).join('')+'</div>'+
    '<form id="aiAskF" class="airow"><input class="in" id="aiAskIn" maxlength="600" placeholder="اكتب سؤالك هنا…" autocomplete="off"><button class="btn dark" type="submit">اسأل</button></form>'+
    '<div id="aiAns">'+aiHist.map(function(h){return aiBubble(h)}).join('')+'</div>'+
    '<p class="note">إجابات بالذكاء الاصطناعي، وقد تخطئ أحيانًا. أسماء عملائك وأرقامهم لا تُرسل.</p>');
  d.querySelector('#aiAskF').addEventListener('submit',function(e){e.preventDefault();var i=$('aiAskIn');askGo(i.value);i.value=''});
  return d}
function aiBubble(h){return '<div class="aiq">'+esc(h.q)+'</div><div class="aia'+(h.err?' err':'')+'">'+(h.a==null?'⏳ يكتب الإجابة…':esc(h.a))+'</div>'}
function aiPaint(){var a=$('aiAns');if(a){a.innerHTML=aiHist.map(function(h){return aiBubble(h)}).join('');var l=a.lastElementChild;if(l&&l.scrollIntoView)l.scrollIntoView({block:'nearest'})}}
function askGo(q){
  q=String(q||'').trim();if(!q)return;var mq=aiHide(q).slice(0,600),h={q:q,a:null},id=++aiSeq;
  var hist=[];aiHist.filter(function(x){return x.a&&!x.err}).slice(-3).forEach(function(x){hist.push({r:'u',t:x.mq},{r:'a',t:String(x.a).slice(0,600)})});
  h.mq=mq;aiHist.push(h);aiHist=aiHist.slice(-8);aiPaint();
  aiCall({action:'help',q:mq,hist:hist,ctx:aiCtx(),local:''})
   .then(function(j){h.a=String(j.answer||'').trim()||'لم أجد إجابة مناسبة. جرّب صياغة أخرى، أو استخدم «🆘 مساعدة».'})
   .catch(function(e){h.a=aiErr(e);h.err=1}).then(function(){if(id)aiPaint()})}
window.EMDAI={call:aiCall,err:aiErr,n:aiN,mask:aiMask,hide:aiHide,ctx:aiCtx}; // للمتجر (lazy/store.js) وللاختبارات
