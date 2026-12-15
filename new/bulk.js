/* مُولَّد بـ tools/port-bulk.py من V260 — لا تعدّل هنا */
(function(){var s=document.createElement("style");s.textContent="\n.e260-entry{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0 4px;padding:13px 15px;border:1px solid #e6d7a8;border-radius:16px;background:linear-gradient(135deg,#fffaf0,#fff);color:#0f1f3d;cursor:pointer;text-align:right;font:inherit;box-shadow:0 4px 14px rgba(15,31,61,.06)}\n.e260-entry .ic{width:42px;height:42px;border-radius:12px;background:#0f1f3d;color:#fff;display:grid;place-items:center;font-size:21px;flex:none}\n.e260-entry b{display:block;font-size:16px}.e260-entry small{display:block;color:#6b7280;font-size:12.5px;margin-top:2px}\n.e260-entry .go{margin-inline-start:auto;color:#b8902a;font-size:20px}\n#e260W{position:fixed;inset:0;z-index:10060;background:rgba(15,31,61,.55);display:none}\n#e260W.show{display:block}\n#e260W .sh{position:absolute;inset:0;max-width:620px;margin:0 auto;background:#f6f7fb;display:flex;flex-direction:column;color:#111827;direction:rtl;font-family:inherit}\n#e260W .hd{background:#0f1f3d;color:#fff;padding:14px 16px 12px;flex:none}\n#e260W .hd .r{display:flex;align-items:center;gap:10px}\n#e260W .hd h3{margin:0;font-size:18px;flex:1}\n#e260W .hd .x{border:0;background:rgba(255,255,255,.12);color:#fff;border-radius:10px;width:36px;height:36px;font-size:18px;cursor:pointer}\n#e260W .hd .hist{border:1px solid rgba(255,255,255,.25);background:transparent;color:#f3e3b3;border-radius:10px;padding:7px 10px;font:inherit;font-size:12.5px;cursor:pointer}\n#e260W .steps{display:flex;gap:6px;margin-top:12px}\n#e260W .steps span{flex:1;text-align:center;font-size:12px;padding:6px 4px;border-radius:9px;background:rgba(255,255,255,.08);color:#cbd5e1}\n#e260W .steps span.on{background:#c9a227;color:#0f1f3d;font-weight:700}\n#e260W .steps span.ok{background:rgba(201,162,39,.25);color:#f3e3b3}\n#e260W .bd{flex:1;overflow:auto;padding:14px 14px 20px}\n#e260W .ft{flex:none;background:#fff;border-top:1px solid #e5e7eb;padding:10px 14px calc(10px + env(safe-area-inset-bottom));display:flex;gap:8px}\n#e260W .btn{border:0;border-radius:13px;padding:13px 16px;font:inherit;font-weight:700;cursor:pointer;font-size:15px}\n#e260W .pri{background:#0f1f3d;color:#fff;flex:1}\n#e260W .pri:disabled{opacity:.4;cursor:default}\n#e260W .sec{background:#eef0f5;color:#0f1f3d}\n#e260W .wa{background:#16a34a;color:#fff;width:100%;font-size:17px;padding:16px}\n#e260W .chips{display:flex;gap:7px;flex-wrap:wrap}\n#e260W .chip{border:1px solid #d6dae3;background:#fff;color:#374151;border-radius:999px;padding:8px 13px;font:inherit;font-size:13.5px;cursor:pointer}\n#e260W .chip.on{background:#0f1f3d;border-color:#0f1f3d;color:#fff}\n#e260W .card{background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:13px;margin-top:12px}\n#e260W .muted{color:#6b7280;font-size:12.5px}\n#e260W .lnk{border:0;background:none;color:#1d4ed8;font:inherit;font-size:13px;cursor:pointer;padding:4px 0}\n#e260W .cnt{display:flex;align-items:center;gap:8px;justify-content:space-between;margin-top:12px}\n#e260W .cnt b{color:#0f1f3d}\n#e260W .row{display:flex !important;flex-wrap:nowrap;align-items:center;gap:11px;padding:11px 4px;border-bottom:1px solid #f1f2f6;cursor:pointer}\n#e260W .row:last-child{border-bottom:0}\n#e260W .row .tx{flex:1;min-width:0}\n#e260W .row .cb{width:22px;height:22px;border:2px solid #b6bdcc;border-radius:7px;flex:none;display:grid;place-items:center;background:#fff;box-sizing:border-box}\n#e260W .row.on .cb{background:#0f1f3d;border-color:#0f1f3d}\n#e260W .row.on .cb:after{content:'✓';color:#fff;font-size:14px;font-weight:800;line-height:1}\n#e260W .row .nm{font-weight:700;font-size:15px}\n#e260W .row .mt{color:#6b7280;font-size:12px;margin-top:2px}\n#e260W .row .opt{margin-inline-start:auto;border:1px solid #e5e7eb;background:#fff;border-radius:10px;padding:6px 9px;font:inherit;font-size:12px;cursor:pointer}\n#e260W select,#e260W .in{width:100%;border:1px solid #d6dae3;border-radius:12px;padding:11px;font:inherit;background:#fff;box-sizing:border-box}\n#e260W textarea{width:100%;min-height:170px;border:1px solid #d6dae3;border-radius:14px;padding:12px;font:inherit;font-size:15px;line-height:1.7;box-sizing:border-box;resize:vertical}\n#e260W .tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}\n#e260W .chk{display:flex !important;align-items:center;gap:9px;margin-top:10px;font-size:14px}\n#e260W .chk input{width:19px !important;height:19px;flex:none;margin:0;accent-color:#0f1f3d}\n#e260W .pv{background:#e7f6e7;border-radius:14px 14px 4px 14px;padding:11px 13px;white-space:pre-wrap;line-height:1.7;font-size:14.5px;margin-top:8px;border:1px solid #cfe9cf}\n#e260W .warn{background:#fff7e6;border:1px solid #f6d58c;color:#7a5200;border-radius:13px;padding:11px 12px;font-size:13.5px;margin-top:12px;line-height:1.7}\n#e260W .info{background:#eef4ff;border:1px solid #c9dbff;color:#1e3a8a;border-radius:13px;padding:11px 12px;font-size:13.5px;margin-top:12px;line-height:1.7}\n#e260W .bar{height:9px;background:#e5e7eb;border-radius:9px;overflow:hidden;margin:10px 0 4px}\n#e260W .bar i{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#e2c35b);border-radius:9px}\n#e260W .who{font-size:20px;font-weight:800;color:#0f1f3d;margin-top:8px}\n#e260W .sub{display:flex;gap:8px;margin-top:10px}\n#e260W .sub .btn{flex:1;font-size:13.5px;padding:11px 8px}\n#e260W .done{text-align:center;padding:26px 10px}\n#e260W .done .big{font-size:52px}\n#e260W .empty{text-align:center;color:#6b7280;padding:24px 8px}\n#e260W .toast{position:absolute;left:50%;bottom:86px;transform:translateX(-50%);background:#0f1f3d;color:#fff;padding:10px 16px;border-radius:12px;font-size:13.5px;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}\n#e260W .toast.on{opacity:1}\n";document.head.appendChild(s)})();
(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;
var window=new Proxy(RW,{get:function(t,k){if(k==='db')return PH.db();if(k==='localStorage')return PLS;if(PH.alias[k]&&!(k in t))return PH.alias[k];if(k==='save')return PH.alias.save;var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});

(function(){
 if(window.EMDBulkV260)return;
 var DAY_LIMIT=50,TOP_N=20;
 var NAME='{الاسم}',FALLBACK='عميلنا العزيز';
 var STOP='لإيقاف هذه الرسائل أرسل: إيقاف';
 var TPL=[
  ['🏷️ عرض وخصم','مرحبًا '+NAME+' 🌷\n\nيسعدنا أن نقدّم لك عرضًا خاصًا: خصم 10٪ على جميع منتجاتنا حتى نهاية الأسبوع.\n\nلطلبك راسلنا هنا مباشرة. 🤍'],
  ['✨ منتج جديد','مرحبًا '+NAME+' ✨\n\nوصلنا منتج جديد نظن أنه سيعجبك: [اسم المنتج].\n\nالكمية محدودة، ولطلبك راسلنا هنا. 🤍'],
  ['🔁 تذكير بالعودة','مرحبًا '+NAME+' 🌷\n\nاشتقنا إليك! مرّ وقت منذ طلبك الأخير، ونحن جاهزون لخدمتك متى شئت.\n\nشكرًا لثقتك بنا. 🤍'],
  ['🌙 تهنئة بمناسبة','مرحبًا '+NAME+' 🌙\n\nكل عام وأنت بخير بمناسبة [المناسبة]. نتمنى لك أيامًا سعيدة.\n\nمع خالص التقدير. 🤍'],
  ['✍️ رسالة فارغة','']
 ];
 var st={step:1,filter:'all',more:false,area:'',prod:'',q:'',from:'',to:'',sel:{},manage:false,showOut:false,text:'',store:false,stop:true,hist:false};
 function $(id){return document.getElementById(id)}
 function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]})}
 function arr(x){return Array.isArray(x)?x:[]}
 function D(){return window.db||{}}
 function digits(v){return String(v||'').replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)}).replace(/\D/g,'')}
 function key(p){var d=digits(p);if(d.indexOf('00')===0)d=d.slice(2);if(d.indexOf('968')===0&&d.length===11)d=d.slice(3);return d}
 function waNum(p){var d=key(p);if(d.length===8)return '968'+d;return d}
 function okNum(p){return waNum(p).length>=10}
 function num(v){var n=Number(String(v==null?'':v).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[^\d.\-]/g,''));return isFinite(n)?n:0}
 function today(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 function B(){var d=D();if(!d.bulkMsg||typeof d.bulkMsg!=='object')d.bulkMsg={};var b=d.bulkMsg;if(!Array.isArray(b.optOut))b.optOut=[];if(!Array.isArray(b.history))b.history=[];if(!b.day||b.day.d!==today())b.day={d:today(),n:0};return b}
 function persist(){try{if(typeof window.save==='function')window.save();else PLS.setItem('emd_business_v1',JSON.stringify(window.db))}catch(e){try{PLS.setItem('emd_business_v1',JSON.stringify(window.db))}catch(_){}}}
 function isOut(k){return B().optOut.indexOf(k)>=0}
 function orderDate(o){var v=o.orderDate||o.created||o.createdAt||o.date||o.at;var t=v?new Date(v).getTime():NaN;return isFinite(t)?t:0}
 function orderTotal(o){var t=num(o.total||o.totalPrice||o.totalAmount||o.amount);if(t)return t;var s=0;arr(o.products||o.items).forEach(function(x){s+=num(x.price)*num(x.qty||x.quantity||1)});return s}
 function items(o){var a=arr(o.products||o.items).map(function(x){return String(x.name||x.product||'').trim()}).filter(Boolean);if(!a.length&&o.product)a=[String(o.product).trim()];return a}
 /* قائمة العملاء الموحّدة: من سجل العملاء والطلبات والبيع المباشر، بالرقم */
 function people(){
  var m={},out=[],d=D();
  function get(phone,name,place){var k=key(phone);if(!k||k.length<7)return null;var c=m[k];if(!c){c={k:k,phone:phone,name:'',place:'',n:0,spent:0,last:0,prods:{},dates:[]};m[k]=c;out.push(c)}if(!c.name&&String(name||'').trim())c.name=String(name).trim();if(!c.place&&String(place||'').trim())c.place=String(place).trim();return c}
  arr(d.customers).forEach(function(c){var x=get(c.phone||c.mobile,c.name,c.place);if(x&&String(c.name||'').trim())x.name=String(c.name).trim()});
  arr(d.orders).concat(arr(d.archivedOrders)).forEach(function(o){if(!o||String(o.status||'')==='cancelled')return;var c=get(o.phone||o.customerPhone,o.name||o.customerName,o.place||o.location);if(!c)return;c.n++;c.spent+=orderTotal(o);var t=orderDate(o);if(t)c.dates.push(t);if(t>c.last)c.last=t;items(o).forEach(function(p){c.prods[p]=1})});
  arr(d.directSales).forEach(function(s){var cu=s&&s.customer;if(!cu)return;var c=get(cu.phone,cu.name,'');if(!c)return;c.n++;c.spent+=num(s.total);var t=new Date(s.at||s.date||s.created||0).getTime()||0;if(t)c.dates.push(t);if(t>c.last)c.last=t;arr(s.items).forEach(function(p){if(p&&p.name)c.prods[p.name]=1})});
  return out.filter(function(c){return okNum(c.phone)});
 }
 function ago(t){if(!t)return 'لا توجد طلبات';var d=Math.floor((Date.now()-t)/864e5);if(d<=0)return 'آخر طلب اليوم';if(d===1)return 'آخر طلب أمس';if(d===2)return 'آخر طلب قبل يومين';if(d<=10)return 'آخر طلب قبل '+d+' أيام';return 'آخر طلب قبل '+d+' يومًا'}
 function filtered(all){
  var now=Date.now(),L=all.filter(function(c){return !isOut(c.k)});
  if(st.filter==='recent')L=L.filter(function(c){return c.last&&now-c.last<=30*864e5});
  else if(st.filter==='idle')L=L.filter(function(c){return c.last&&now-c.last>=60*864e5});
  else if(st.filter==='top'){L=L.filter(function(c){return c.n>0}).sort(function(a,b){return (b.spent-a.spent)||(b.n-a.n)}).slice(0,TOP_N)}
  if(st.area)L=L.filter(function(c){return c.place===st.area});
  if(st.prod)L=L.filter(function(c){return c.prods[st.prod]});
  if(st.from||st.to){var f=st.from?new Date(st.from+'T00:00:00').getTime():0,tt=st.to?new Date(st.to+'T23:59:59').getTime():Infinity;L=L.filter(function(c){return c.dates.some(function(d){return d>=f&&d<=tt})})}
  var q=st.q.trim().toLowerCase();
  if(q)L=L.filter(function(c){return (c.name||'').toLowerCase().indexOf(q)>=0||c.k.indexOf(digits(q)||'~')>=0||(c.place||'').toLowerCase().indexOf(q)>=0});
  if(st.filter!=='top')L.sort(function(a,b){return b.last-a.last||String(a.name).localeCompare(String(b.name),'ar')});
  return L;
 }
 function selectAll(L){st.sel={};L.forEach(function(c){st.sel[c.k]=1})}
 function selCount(){return Object.keys(st.sel).length}
 function personal(text,c){var nm=String((c&&c.name)||'').trim().split(/\s+/)[0]||FALLBACK;var t=String(text||'').split(NAME).join(nm);return t}
 function storeUrl(){try{var S=PH.storeState();var s=S&&(S.pubSlug||(S.pubAt&&S.slug));return s?'https://emd-business.github.io/store/?s='+encodeURIComponent(s):''}catch(e){return ''}}
 function finalText(){var t=st.text.replace(/\s+$/,'');var u=storeUrl();if(st.store&&u)t+='\n\n🛍️ متجرنا: '+u;if(st.stop)t+='\n\n'+STOP;return t}
 function toast(m){var t=$('e260T');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){t.classList.remove('on')},1800)}
 function copy(txt,msg){function ok(){toast(msg)}try{navigator.clipboard.writeText(txt).then(ok,fb)}catch(e){fb()}function fb(){var a=document.createElement('textarea');a.value=txt;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(_){}a.remove();ok()}}

 /* ===== النافذة ===== */
 function shell(){
  var w=$('e260W');if(w)return w;
  w=document.createElement('div');w.id='e260W';
  w.innerHTML='<div class="sh"><div class="hd"><div class="r"><h3>📣 رسالة جماعية</h3><button class="hist" data-a="hist">🕘 الرسائل السابقة</button><button class="x" data-a="x" aria-label="إغلاق">✕</button></div><div class="steps" id="e260S"></div></div><div class="bd" id="e260B"></div><div class="ft" id="e260F"></div><div class="toast" id="e260T"></div></div>';
  document.body.appendChild(w);
  w.addEventListener('click',onClick);
  w.addEventListener('input',onInput);
  w.addEventListener('change',onInput);
  return w;
 }
 function open(){
  shell().classList.add('show');
  st.hist=false;st.manage=false;st.showOut=false;
  var a=B().active;
  if(a&&a.list&&a.idx<a.list.length){st.step=3}else{st.step=1;st.filter='all';st.area='';st.prod='';st.q='';st.sel={}}
  paint();
 }
 function close(){var w=$('e260W');if(w)w.classList.remove('show')}
 function stepsHtml(){if(st.hist)return '';var n=['١ اختيار العملاء','٢ كتابة الرسالة','٣ الإرسال'];return n.map(function(t,i){var c=i+1===st.step?'on':(i+1<st.step?'ok':'');return '<span class="'+c+'">'+t+'</span>'}).join('')}
 function paint(){
  shell();$('e260S').innerHTML=stepsHtml();
  var b=$('e260B'),f=$('e260F');
  if(st.hist){b.innerHTML=histHtml();f.innerHTML='<button class="btn sec" style="flex:1" data-a="unhist">→ رجوع</button>';return}
  if(st.step===1){b.innerHTML=s1();f.innerHTML='<button class="btn pri" data-a="to2" '+(selCount()?'':'disabled')+'>التالي: كتابة الرسالة ←</button>'}
  else if(st.step===2){b.innerHTML=s2();f.innerHTML='<button class="btn sec" data-a="to1">→ رجوع</button><button class="btn pri" data-a="to3" '+(st.text.trim()?'':'disabled')+'>التالي: الإرسال ←</button>'}
  else{b.innerHTML=s3();var a=B().active;f.innerHTML=(a&&a.idx<a.list.length)?'<button class="btn sec" style="flex:1" data-a="pause">⏸ أكمل لاحقًا</button><button class="btn sec" style="flex:1;color:#b91c1c" data-a="cancel">إلغاء الرسالة</button>':'<button class="btn pri" data-a="x">إغلاق</button>'}
 }
 function s1(){
  var all=people();
  if(!all.length)return '<div class="empty">لا يوجد عملاء بأرقام صالحة بعد.<br>يُضاف العملاء تلقائيًا عند تسجيل الطلبات.</div>';
  var L=filtered(all),h='';
  var a=B().active;
  var F=[['all','الكل'],['recent','طلبوا خلال آخر 30 يومًا'],['idle','لم يطلبوا منذ 60 يومًا'],['top','الأكثر شراءً']];
  h+='<div class="chips">'+F.map(function(x){return '<button class="chip'+(st.filter===x[0]?' on':'')+'" data-a="f" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>';
  h+='<button class="lnk" data-a="more" style="margin-top:8px">'+(st.more?'▴ إخفاء التصفية الإضافية':'▾ تصفية أكثر')+(st.area||st.prod||st.from||st.to?' •':'')+'</button>';
  if(st.more){
   var areas={},prods={};all.forEach(function(c){if(c.place)areas[c.place]=1;Object.keys(c.prods).forEach(function(p){prods[p]=1})});
   h+='<div class="card" style="margin-top:6px"><div class="muted" style="margin-bottom:5px">المنطقة</div><select data-i="area"><option value="">كل المناطق</option>'+Object.keys(areas).sort().map(function(x){return '<option'+(x===st.area?' selected':'')+' value="'+esc(x)+'">'+esc(x)+'</option>'}).join('')+'</select>';
   h+='<div class="muted" style="margin:10px 0 5px">من اشترى منتجًا معيّنًا</div><select data-i="prod"><option value="">كل المنتجات</option>'+Object.keys(prods).sort().map(function(x){return '<option'+(x===st.prod?' selected':'')+' value="'+esc(x)+'">'+esc(x)+'</option>'}).join('')+'</select>';
   h+='<div class="muted" style="margin:10px 0 5px">طلبوا في الفترة</div><div style="display:flex;gap:8px;align-items:center"><span class="muted">من</span><input type="date" class="in" style="flex:1;min-width:0;padding:9px" data-i="from" value="'+esc(st.from)+'"><span class="muted">إلى</span><input type="date" class="in" style="flex:1;min-width:0;padding:9px" data-i="to" value="'+esc(st.to)+'"></div>'+((st.from||st.to)?'<button class="lnk" data-a="nodate">✕ مسح التاريخ</button>':'');
   h+='<div class="muted" style="margin:10px 0 5px">بحث</div><input class="in" data-i="q" placeholder="🔎 الاسم أو الرقم" value="'+esc(st.q)+'">';
   h+='<button class="lnk" data-a="manage" style="margin-top:8px">'+(st.manage?'✓ إنهاء إدارة الإيقاف':'🔕 إدارة من لا يرغبون بالرسائل')+'</button></div>';
  }
  if(a&&a.list&&a.idx<a.list.length)h+='<div class="info">لديك رسالة لم تكتمل ('+a.idx+' من '+a.list.length+'). <button class="lnk" data-a="resume">أكمل الإرسال ←</button></div>';
  h+='<div class="cnt"><span>المختارون: <b>'+selCount()+'</b> من '+L.length+'</span><span><button class="lnk" data-a="all">تحديد الكل</button> · <button class="lnk" data-a="none">إلغاء الكل</button></span></div>';
  h+='<div class="card" style="padding:4px 10px">'+(L.length?L.map(function(c){
   var meta=(c.n?('📦 '+c.n+' '+(c.n===1?'طلب':(c.n===2?'طلبان':(c.n<=10?'طلبات':'طلبًا')))+' · '):'')+ago(c.last)+(c.place?' · 📍 '+esc(c.place):'');
   return '<div class="row'+(st.sel[c.k]&&!st.manage?' on':'')+'"'+(st.manage?'':' data-a="tog"')+' data-k="'+c.k+'">'+(st.manage?'':'<span class="cb"></span>')+'<div class="tx"><div class="nm">'+esc(c.name||'بدون اسم')+'</div><div class="mt">📱 '+esc(c.k)+' · '+meta+'</div></div>'+(st.manage?'<button class="opt" data-a="out" data-k="'+c.k+'">🔕 إيقاف</button>':'')+'</div>'}).join(''):'<div class="empty">لا يوجد عملاء ضمن هذا الاختيار.</div>')+'</div>';
  var outs=B().optOut;
  if(outs.length){
   h+='<button class="lnk" data-a="showout" style="margin-top:10px">🔕 لا يرغبون بالرسائل: '+outs.length+' · '+(st.showOut?'إخفاء':'عرض')+'</button>';
   if(st.showOut){var byK={};all.forEach(function(c){byK[c.k]=c});h+='<div class="card" style="padding:4px 10px">'+outs.map(function(k){var c=byK[k];return '<div class="row" style="cursor:default"><div><div class="nm">'+esc(c&&c.name||'بدون اسم')+'</div><div class="mt">📱 '+esc(k)+'</div></div><button class="opt" data-a="in" data-k="'+esc(k)+'">↩︎ إعادة</button></div>'}).join('')+'</div>'}
  }
  return h;
 }
 function s2(){
  var all=people(),first=null;for(var i=0;i<all.length;i++){if(st.sel[all[i].k]){first=all[i];break}}
  var h='<div class="muted">اختر قالبًا جاهزًا أو اكتب رسالتك:</div><div class="chips" style="margin-top:8px">'+TPL.map(function(t,i){return '<button class="chip" data-a="tpl" data-v="'+i+'">'+t[0]+'</button>'}).join('')+'</div>';
  h+='<div class="card"><textarea id="e260Tx" data-i="text" placeholder="اكتب رسالتك هنا…">'+esc(st.text)+'</textarea>';
  h+='<div class="tools"><button class="btn sec" data-a="name" style="padding:9px 12px;font-size:13.5px">👤 إضافة اسم العميل</button></div>';
  h+='<div class="muted" style="margin-top:6px">يُستبدل '+esc(NAME)+' باسم كل عميل، فتصل الرسالة شخصية لكل واحد.</div>';
  var u=storeUrl();
  if(u)h+='<label class="chk"><input type="checkbox" data-i="store"'+(st.store?' checked':'')+'> 🛍️ إرفاق رابط المتجر</label>';
  h+='<div class="muted" style="margin-top:8px;background:#fff7e6;border:1px solid #f3d9a4;border-radius:10px;padding:8px 10px;color:#7a5200">📜 يشترط قانون حماية البيانات العُماني موافقة العميل المسبقة على الرسائل التسويقية. أرسل العروض لمن وافق على استلامها فقط، وأبقِ سطر الإيقاف مفعّلًا.</div>';h+='<label class="chk"><input type="checkbox" data-i="stop"'+(st.stop?' checked':'')+'> إضافة سطر: «'+STOP+'»</label></div>';
  h+='<div class="card"><div class="muted">معاينة كما ستصل إلى '+esc(first&&first.name||FALLBACK)+':</div><div class="pv" id="e260Pv">'+esc(personal(finalText(),first))+'</div></div>';
  return h;
 }
 function s3(){
  var b=B(),a=b.active;
  if(!a)return '<div class="empty">لا توجد رسالة قيد الإرسال.</div>';
  if(a.idx>=a.list.length){
   return '<div class="done"><div class="big">✅</div><h3 style="margin:8px 0">اكتملت الرسالة</h3><div class="muted" style="font-size:14px">أُرسلت إلى '+a.sent.length+' '+(a.skipped.length?'· وتُخطّي '+a.skipped.length:'')+'</div></div>';
  }
  var c=a.list[a.idx],h='';
  var left=a.list.length-a.idx;
  if(b.day.n+left>DAY_LIMIT)h+='<div class="warn">⚠️ ستتجاوز '+DAY_LIMIT+' رسالة اليوم (أُرسلت اليوم '+b.day.n+'). لحماية رقمك من الحظر في واتساب، يُفضّل تقسيم الإرسال على أكثر من يوم: اضغط «أكمل لاحقًا» متى شئت وسيُحفظ مكانك.</div>';
  h+='<div class="card"><div style="display:flex;justify-content:space-between"><span class="muted">التقدم</span><b style="color:#0f1f3d">'+(a.idx+1)+' من '+a.list.length+'</b></div><div class="bar"><i style="width:'+Math.round(a.idx/a.list.length*100)+'%"></i></div>';
  h+='<div class="who">'+esc(c.name||'بدون اسم')+'</div><div class="muted">📱 '+esc(c.k)+'</div>';
  h+='<details style="margin-top:8px"><summary class="muted" style="cursor:pointer">عرض الرسالة</summary><div class="pv">'+esc(personal(a.text,c))+'</div></details>';
  h+='<div style="margin-top:14px"><button class="btn wa" data-a="send">💬 أرسل إلى '+esc(String(c.name||'').split(/\s+/)[0]||'العميل')+'</button></div>';
  h+='<div class="sub"><button class="btn sec" data-a="skip">تخطٍّ</button><button class="btn sec" data-a="optout">🔕 لا يرغب بالرسائل</button></div>';
  if(a.idx>0)h+='<button class="lnk" data-a="back" style="margin-top:8px">↩︎ الرجوع إلى السابق</button>';
  h+='<div class="muted" style="margin-top:10px;line-height:1.7">يفتح واتساب والرسالة جاهزة. اضغط إرسال هناك، ثم ارجع إلى التطبيق ليظهر العميل التالي.</div></div>';
  h+='<button class="lnk" data-a="other" style="margin-top:10px">'+(st.other?'▴ إخفاء الخيارات الأخرى':'▾ خيارات أخرى')+'</button>';
  if(st.other)h+='<div class="card"><div class="muted" style="line-height:1.7">لمن يستخدم «قوائم البث» في واتساب للأعمال: انسخ الأرقام وأضفها إلى قائمة بث، ثم الصق نص الرسالة. لا تصل رسائل البث إلا لمن حفظ رقمك.</div><div class="tools"><button class="btn sec" data-a="cpnums" style="font-size:13.5px;padding:10px 12px">📋 نسخ أرقام المختارين</button><button class="btn sec" data-a="cptext" style="font-size:13.5px;padding:10px 12px">📋 نسخ نص الرسالة</button></div></div>';
  return h;
 }
 function histHtml(){
  var H=B().history;
  if(!H.length)return '<div class="empty">لم تُرسل أي رسالة جماعية بعد.</div>';
  return H.map(function(x,i){var d=new Date(x.at);return '<div class="card"><div style="display:flex;justify-content:space-between;gap:8px"><b>'+d.toLocaleDateString('ar-OM',{day:'numeric',month:'long',year:'numeric'})+'</b><span class="muted">أُرسلت إلى '+x.sent+' من '+x.total+'</span></div><div class="pv" style="max-height:110px;overflow:hidden">'+esc(x.text)+'</div><button class="lnk" data-a="reuse" data-v="'+i+'">↻ استخدام هذا النص مرة أخرى</button></div>'}).join('');
 }
 function finish(){var b=B(),a=b.active;if(!a)return;b.history.unshift({at:a.at,text:a.text,total:a.list.length,sent:a.sent.length,skipped:a.skipped.length});b.history=b.history.slice(0,30)}
 function onInput(e){
  var t=e.target,i=t.getAttribute&&t.getAttribute('data-i');
  if(!i)return;
  if(i==='from'||i==='to'){if(e.type!=='change')return;st[i]=t.value;selectAll(filtered(people()));paint();return}
  if(i==='area'||i==='prod'){st[i]=t.value;selectAll(filtered(people()));paint();return}
  if(i==='q'){if(e.type!=='input')return;st.q=t.value;selectAll(filtered(people()));var p=t.selectionStart;paint();var q=$('e260B').querySelector('[data-i="q"]');if(q){q.focus();try{q.setSelectionRange(p,p)}catch(_){}}return}
  if(i==='text'){st.text=t.value;updPv();var n=$('e260F').querySelector('[data-a="to3"]');if(n)n.disabled=!st.text.trim();return}
  if(i==='store'||i==='stop'){st[i]=t.checked;updPv();return}
 }
 function updPv(){var pv=$('e260Pv');if(!pv)return;var all=people(),first=null;for(var i=0;i<all.length;i++){if(st.sel[all[i].k]){first=all[i];break}}pv.textContent=personal(finalText(),first)}
 function onClick(e){
  var el=e.target.closest&&e.target.closest('[data-a]');
  if(!el){if(e.target.id==='e260W')close();return}
  var a=el.getAttribute('data-a'),v=el.getAttribute('data-v'),k=el.getAttribute('data-k'),b=B();
  if(a==='tog'){if(st.sel[k])delete st.sel[k];else st.sel[k]=1;el.classList.toggle('on',!!st.sel[k]);var s1b=$('e260F').querySelector('[data-a="to2"]');if(s1b)s1b.disabled=!selCount();var cn=$('e260B').querySelector('.cnt b');if(cn)cn.textContent=selCount();return}
  if(el.tagName==='BUTTON')e.preventDefault();
  if(a==='x'){if(b.active&&b.active.idx>=b.active.list.length){finish();b.active=null;persist()}close();return}
  if(a==='hist'){st.hist=true;paint();return}
  if(a==='unhist'){st.hist=false;paint();return}
  if(a==='reuse'){var hx=b.history[+v];if(hx){st.text=hx.text.split('\n\n'+STOP).join('').replace(/\n\n🛍️ متجرنا: \S+/,'');st.hist=false;if(!b.active||b.active.idx>=b.active.list.length){st.step=1;selectAll(filtered(people()))}paint();toast('تم نسخ النص إلى الرسالة الجديدة')}return}
  if(a==='f'){st.filter=v;selectAll(filtered(people()));paint();return}
  if(a==='nodate'){st.from='';st.to='';selectAll(filtered(people()));paint();return}
  if(a==='more'){st.more=!st.more;paint();return}
  if(a==='manage'){st.manage=!st.manage;paint();return}
  if(a==='showout'){st.showOut=!st.showOut;paint();return}
  if(a==='all'){selectAll(filtered(people()));paint();return}
  if(a==='none'){st.sel={};paint();return}
  if(a==='out'){if(!isOut(k))b.optOut.push(k);delete st.sel[k];persist();paint();toast('لن يظهر هذا العميل في الرسائل الجماعية');return}
  if(a==='in'){b.optOut=b.optOut.filter(function(x){return x!==k});persist();paint();return}
  if(a==='resume'){st.step=3;paint();return}
  if(a==='to1'){st.step=1;paint();return}
  if(a==='to2'){if(!selCount()){toast('اختر فئة من الأعلى، أو اضغط «تحديد الكل».');return}st.step=2;paint();return}
  if(a==='tpl'){var tp=TPL[+v];if(tp){if(st.text.trim()&&st.text!==tp[1]&&!confirm('استبدال النص الحالي بالقالب؟'))return;st.text=tp[1];paint();var tx=$('e260Tx');if(tx)tx.focus()}return}
  if(a==='name'){var ta=$('e260Tx');if(!ta)return;var s=ta.selectionStart||0,en=ta.selectionEnd||0;st.text=ta.value.slice(0,s)+NAME+ta.value.slice(en);ta.value=st.text;ta.focus();try{ta.setSelectionRange(s+NAME.length,s+NAME.length)}catch(_){}updPv();return}
  if(a==='to3'){
   if(!st.text.trim())return;
   var list=people().filter(function(c){return st.sel[c.k]&&!isOut(c.k)}).map(function(c){return {k:c.k,name:c.name}});
   if(!list.length)return;
   if(b.active&&b.active.idx<b.active.list.length&&!confirm('لديك رسالة لم تكتمل. هل تريد استبدالها بهذه الرسالة؟'))return;
   if(b.active&&b.active.idx>0)finish();
   b.active={id:'B'+Date.now(),at:new Date().toISOString(),text:finalText(),list:list,idx:0,sent:[],skipped:[]};
   persist();st.step=3;st.other=false;paint();return}
  var ac=b.active;
  if(a==='send'&&ac){var c=ac.list[ac.idx];if(!c)return;var url='https://wa.me/'+waNum(c.k)+'?text='+encodeURIComponent(personal(ac.text,c));try{window.open(url,'_blank')}catch(_){location.href=url}if(ac.sent.indexOf(c.k)<0)ac.sent.push(c.k);b.day.n++;ac.idx++;if(ac.idx>=ac.list.length){finish();var dn=ac;b.active=null;b.lastDone=dn;persist();doneView(dn);return}persist();paint();return}
  if(a==='skip'&&ac){ac.skipped.push(ac.list[ac.idx].k);ac.idx++;if(ac.idx>=ac.list.length){finish();var dn2=ac;b.active=null;persist();doneView(dn2);return}persist();paint();return}
  if(a==='optout'&&ac){var ck=ac.list[ac.idx].k;if(!isOut(ck))b.optOut.push(ck);ac.skipped.push(ck);ac.idx++;if(ac.idx>=ac.list.length){finish();var dn3=ac;b.active=null;persist();doneView(dn3);return}persist();paint();toast('لن يظهر هذا العميل في الرسائل الجماعية');return}
  if(a==='back'&&ac&&ac.idx>0){ac.idx--;var pk=ac.list[ac.idx].k;ac.sent=ac.sent.filter(function(x){return x!==pk});ac.skipped=ac.skipped.filter(function(x){return x!==pk});persist();paint();return}
  if(a==='pause'){close();toast('حُفظ مكانك');return}
  if(a==='cancel'&&ac){if(!confirm('إلغاء هذه الرسالة؟ لن تُرسل إلى العملاء المتبقين.'))return;if(ac.sent.length)finish();b.active=null;persist();st.step=1;selectAll(filtered(people()));paint();return}
  if(a==='other'){st.other=!st.other;paint();return}
  if(a==='cpnums'&&ac){copy(ac.list.slice(ac.idx).map(function(c){return '+'+waNum(c.k)}).join('\n'),'تم نسخ '+(ac.list.length-ac.idx)+' رقمًا');return}
  if(a==='cptext'&&ac){copy(ac.text.split(NAME).join('').replace(/مرحبًا\s+([🌷✨🌙])/,'مرحبًا $1'),'تم نسخ نص الرسالة');return}
 }
 function doneView(a){
  shell();$('e260S').innerHTML=stepsHtml();
  $('e260B').innerHTML='<div class="done"><div class="big">✅</div><h3 style="margin:8px 0">اكتملت الرسالة</h3><div class="muted" style="font-size:14px">أُرسلت إلى '+a.sent.length+(a.skipped.length?' · وتُخطّي '+a.skipped.length:'')+'</div><div class="muted" style="margin-top:10px">تجدها في «🕘 الرسائل السابقة».</div></div>';
  $('e260F').innerHTML='<button class="btn pri" data-a="x">إغلاق</button>';
 }
 window.EMDBulkV260={open:open,close:close,people:people,state:function(){return st}};
})();

})(window);
