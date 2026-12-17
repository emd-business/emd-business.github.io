/* EMD Business — عامل الخدمة: يفتح التطبيق بدون إنترنت، ويجلب آخر نسخة أولًا عند توفر الاتصال.
   لا يلمس أي طلبات خارجية (التتبع/المزامنة/الدعم) ولا صفحات أخرى مثل owner.html
   V158: الجلب من الشبكة يتجاوز ذاكرة المتصفح المؤقتة (كانت تُبقي النسخة القديمة حتى 10 دقائق بعد النشر)،
   ورقم النسخة هنا (emd-app-vNNN) هو ما يقارنه التطبيق ليعرف أن هناك تحديثًا.
   V297: لا شاشة سوداء أبدًا: (1) لا تُحذف النسخة المحفوظة القديمة حتى تُحفظ الجديدة فعلًا،
   (2) إذا تأخرت الشبكة ولا توجد نسخة محفوظة تظهر صفحة «جارٍ الاتصال» فيها إعادة المحاولة وإصلاح التشغيل
   بدل شاشة فارغة تنتظر إلى الأبد. البيانات (الطلبات والمنتجات) لا تُمس. */
var C='emd-app-v310t';
var SHELL=['/','/manifest.webmanifest','/icon-192.png','/icon-512.png','/icon-maskable-512.png','/apple-touch-icon.png'];
function anyCached(u){
  return caches.match(u).then(function(m){if(m)return m;
    return caches.keys().then(function(k){k=k.filter(function(x){return x.indexOf('emd-app-')===0});
      var i=0;function nx(){if(i>=k.length)return undefined;return caches.open(k[i++]).then(function(c){return c.match(u)}).then(function(m){return m||nx()})}return nx()})});
}
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){return Promise.all(SHELL.map(function(u){
    return fetch(u,{cache:'no-store'}).then(function(x){if(x&&x.ok)return c.put(u,x);throw 0}).catch(function(){
      /* V297: تعذر الجلب: انسخ النسخة المحفوظة السابقة إلى الذاكرة الجديدة حتى لا تضيع */
      return anyCached(u).then(function(m){if(m)return c.put(u,m)}).catch(function(){})})}))}).then(function(){return self.skipWaiting()}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.open(C).then(function(c){return c.match('/')}).then(function(has){
    /* V297: لا تحذف الذاكرات القديمة إلا إذا كانت الجديدة تحمل الصفحة */
    if(!has)return;
    return caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('emd-app-')===0&&x!==C}).map(function(x){return caches.delete(x)}))});
  }).catch(function(){}).then(function(){return self.clients.claim()}));
});
var WAIT_HTML='<!DOCTYPE html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0f172a"><title>EMD Business</title>'+
'<style>html,body{margin:0;height:100%;background:#0f172a;color:#fff;font-family:system-ui,Tahoma,Arial}.w{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;gap:14px}'+
'img{width:84px;height:84px;border-radius:20px}h1{font-size:20px;margin:0}p{margin:0;color:#cbd5e1;font-size:15px;line-height:1.7;max-width:340px}'+
'.s{width:28px;height:28px;border-radius:50%;border:3px solid rgba(212,175,55,.25);border-top-color:#d4af37;animation:r .8s linear infinite}@keyframes r{to{transform:rotate(360deg)}}'+
'button{font:inherit;font-weight:800;border:0;border-radius:14px;padding:13px 22px;cursor:pointer}.a{background:#d4af37;color:#0f172a}.b{background:transparent;color:#cbd5e1;border:1px solid #334155;font-size:14px}</style></head>'+
'<body><div class="w"><img src="/icon-192.png" alt=""><h1>EMD Business</h1><div class="s"></div>'+
'<p id="m">الاتصال بالإنترنت بطيء الآن، وجارٍ فتح التطبيق… بياناتك محفوظة على جهازك.</p>'+
'<button class="a" onclick="location.reload()">🔄 إعادة المحاولة</button>'+
'<button class="b" id="fx">🔧 إصلاح التشغيل</button></div>'+
'<script>var n=0;setInterval(function(){n++;fetch("/?ping="+Date.now(),{method:"HEAD",cache:"no-store"}).then(function(r){if(r.ok)location.reload()}).catch(function(){if(n>2)document.getElementById("m").textContent="لا يوجد اتصال بالإنترنت. تأكد من الواي فاي أو البيانات ثم اضغط «إعادة المحاولة». بياناتك محفوظة على جهازك."})},6000);'+
'document.getElementById("fx").onclick=function(){var p=[];try{if(navigator.serviceWorker)p.push(navigator.serviceWorker.getRegistrations().then(function(L){return Promise.all(L.map(function(r){return r.unregister()}))}))}catch(e){}'+
'try{p.push(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf("emd-app-")===0}).map(function(x){return caches.delete(x)}))}))}catch(e){}'+
'Promise.all(p).catch(function(){}).then(function(){location.replace("/?fix="+Date.now())})}</script></body></html>';
function waitPage(){return new Response(WAIT_HTML,{status:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})}
function networkFirst(r){
  return new Promise(function(res){
    var done=false;function give(x){if(!done&&x){done=true;res(x)}}
    /* بعد 4 ثوانٍ: النسخة المحفوظة إن وُجدت. بعد 12 ثانية بدون أي نسخة: صفحة الانتظار بدل الشاشة السوداء */
    var t=setTimeout(function(){anyCached('/').then(give).catch(function(){})},4000);
    var t2=setTimeout(function(){anyCached('/').then(function(m){give(m||waitPage())},function(){give(waitPage())})},12000);
    fetch(new Request(r,{cache:'no-store'})).then(function(x){
      clearTimeout(t);clearTimeout(t2);
      if(x&&x.ok){var cp=x.clone();caches.open(C).then(function(c){c.put('/',cp)})}
      if(x&&x.ok)give(x);else anyCached('/').then(function(m){give(m||x)},function(){give(x)});
    }).catch(function(){
      clearTimeout(t);clearTimeout(t2);
      anyCached('/').then(function(m){give(m||waitPage())},function(){give(waitPage())});
    });
  });
}
self.addEventListener('message',function(e){if(e.data==='emd-skip-waiting')self.skipWaiting()});
self.addEventListener('fetch',function(e){
  var r=e.request,u=new URL(r.url);
  /* V223: صور المنتجات من السحابة: من الذاكرة أولًا، فتظهر بدون إنترنت */
  if(r.method==='GET'&&u.pathname.indexOf('/storage/v1/object/public/emd-products/')===0){e.respondWith(caches.open('emd-img-v1').then(function(c){return c.match(r).then(function(m){return m||fetch(r).then(function(x){if(x&&(x.ok||x.type==='opaque'))c.put(r,x.clone());return x})})}));return}
  if(r.method!=='GET'||u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    if(u.pathname==='/'||u.pathname==='/index.html'){e.respondWith(networkFirst(r))}
    return;
  }
  if(SHELL.indexOf(u.pathname)>0){e.respondWith(caches.match(r).then(function(m){return m||fetch(r)}))}
});
/* V161: إشعارات الجوال — استقبال الإشعار وعرضه، وفتح التطبيق على ما يخصه عند الضغط */
self.addEventListener('push',function(e){
  var d={};try{d=e.data?e.data.json():{}}catch(x){d={b:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.t||'EMD Business',{body:d.b||'',tag:d.tag||undefined,renotify:!!d.tag,
    icon:self.registration.scope+'icon-192.png',badge:self.registration.scope+'icon-192.png',dir:'rtl',lang:'ar',data:{go:d.go||'bell'}}));
});
self.addEventListener('notificationclick',function(e){
  e.notification.close();var g=(e.notification.data&&e.notification.data.go)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){
    for(var i=0;i<L.length;i++){var c=L[i];if(c.url.indexOf(self.registration.scope)===0&&'focus' in c){c.postMessage({emd161go:g});return c.focus()}}
    return self.clients.openWindow(self.registration.scope+(g?'?emdgo='+encodeURIComponent(g):''));
  }));
});
