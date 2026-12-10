/* مُولَّد بـ tools/port-studio.py من V276 — لا تعدّل هنا */
(function(){var s=document.createElement("style");s.textContent="\n#emd411Store .e151t .sx{top:auto;bottom:3px;inset-inline-start:3px;background:rgba(10,20,48,.78);font-size:11px}\n#emd411Store .e151t.main .sx{bottom:19px}\n#emd411Store .e276all{border-color:#c9a227!important;background:#fffaf0!important;color:#7a5a0c!important}\n#emd411Store .e276s{border-color:#c9a227;background:linear-gradient(160deg,#fffaf0,#f7ecd2);color:#7a5a0c}\n\n\n.emd276-ok{padding:9px;border-radius:10px;background:#f6fff7;border:1px solid #d8f0dc;margin:6px 0;font-size:12px}\n.emd276-warn{padding:9px;border-radius:10px;background:#fff9ed;border:1px solid #f1dfb5;margin:6px 0;font-size:12px}\n";document.head.appendChild(s)})();
(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;
var window=new Proxy(RW,{get:function(t,k){if(k==='localStorage')return PLS;var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});
function EVERY(f,ms){var h={on:1};h.t=setTimeout(function t(){if(!h.on)return;f();h.t=setTimeout(t,ms)},ms);return h}
function STOPEV(h){if(h){h.on=0;clearTimeout(h.t)}}

window.EMD_STUDIO_BASE=window.EMD_STUDIO_BASE||"https://emd-business.github.io/studio/";
/* EMD استوديو الصور — المحرّك (يعمل على جهاز التاجر بالكامل، لا تُرسل الصورة لأي خادم)
   النموذج: U2Net (رخصة Apache-2.0) عبر onnxruntime-web (رخصة MIT). */
(function(){
'use strict';
var X={};
var BASE='',ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';               /* مجلد ملفات الاستوديو (ort + النموذج) */
var MODEL='u2netp.onnx';
var ortP=null,SES={};
X.config=function(o){if(o.base)BASE=new URL(o.base.replace(/\/?$/,'/'),location.href).href;if(o.model)MODEL=o.model;if(o.ort)ORT=o.ort};
function loadOrt(){if(ortP)return ortP;ortP=new Promise(function(ok,no){
  if(window.ort&&window.ort.InferenceSession)return ok(window.ort);
  var s=document.createElement('script');s.src=ORT+'ort.wasm.min.js';s.async=true;
  s.onload=function(){try{var o=window.ort;o.env.wasm.wasmPaths=ORT;o.env.wasm.numThreads=1;o.env.wasm.proxy=false;ok(o)}catch(e){no(e)}};
  s.onerror=function(){ortP=null;no(new Error('ort'))};document.head.appendChild(s)});return ortP}
/* تحميل النموذج مع نسبة التقدّم + حفظه في ذاكرة المتصفح (Cache) حتى لا يُحمَّل مرة ثانية */
function fetchModel(onp,mdl){var url=BASE+(mdl||MODEL),ck='emd-studio-v1';
  function viaNet(){return fetch(url).then(function(r){if(!r.ok)throw new Error('model '+r.status);var tot=+r.headers.get('content-length')||0;
    if(!r.body||!r.body.getReader)return r.arrayBuffer();var rd=r.body.getReader(),parts=[],got=0;
    return (function pump(){return rd.read().then(function(x){if(x.done){var b=new Uint8Array(got),o=0;parts.forEach(function(p){b.set(p,o);o+=p.length});return b.buffer}parts.push(x.value);got+=x.value.length;if(onp&&tot)onp(got/tot);return pump()})})()})
    .then(function(buf){try{if(window.caches)caches.open(ck).then(function(c){c.put(url,new Response(buf.slice(0)))}).catch(function(){})}catch(e){}return buf})}
  if(!window.caches)return viaNet();
  return caches.open(ck).then(function(c){return c.match(url)}).then(function(m){if(m){onp&&onp(1);return m.arrayBuffer()}return viaNet()},viaNet)}
X.ready=function(onp,mdl){mdl=mdl||MODEL;if(SES[mdl])return SES[mdl];var p=SES[mdl]=loadOrt().then(function(ort){return fetchModel(onp,mdl).then(function(buf){return ort.InferenceSession.create(buf,{executionProviders:['wasm'],graphOptimizationLevel:'all'})})});
  p.catch(function(){delete SES[mdl]});return p};
/* هل النموذج محمّل سابقًا في ذاكرة المتصفح؟ */
X.cached=function(mdl){var url=BASE+(mdl||MODEL);if(!window.caches)return Promise.resolve(false);return caches.open('emd-studio-v1').then(function(c){return c.match(url)}).then(function(m){return !!m},function(){return false})};

function cv(w,h){var c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c}
X.canvas=cv;
/* يحجّم الصورة الأصلية لحد أقصى (الذاكرة على الجوال) */
X.fit=function(im,max){var w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,k=Math.min(1,max/Math.max(w,h)),c=cv(Math.round(w*k),Math.round(h*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c};

/* القناع: قيمة 0..255 لكل بكسل بحجم الصورة */
X.mask=function(src,mdl,onp){return X.ready(onp,mdl).then(function(ses){var S=320,c=cv(S,S),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,S,S);
  var d=g.getImageData(0,0,S,S).data,n=S*S,f=new Float32Array(3*n),mx=1,i;for(i=0;i<n*4;i+=4){var m=Math.max(d[i],d[i+1],d[i+2]);if(m>mx)mx=m}
  var M=[0.485,0.456,0.406],D=[0.229,0.224,0.225];
  for(i=0;i<n;i++){f[i]=(d[i*4]/mx-M[0])/D[0];f[n+i]=(d[i*4+1]/mx-M[1])/D[1];f[2*n+i]=(d[i*4+2]/mx-M[2])/D[2]}
  var ort=window.ort,inp={};inp[ses.inputNames[0]]=new ort.Tensor('float32',f,[1,3,S,S]);
  return ses.run(inp).then(function(out){var o=out[ses.outputNames[0]].data,lo=Infinity,hi=-Infinity;for(i=0;i<n;i++){if(o[i]<lo)lo=o[i];if(o[i]>hi)hi=o[i]}
    var mc=cv(S,S),mg=mc.getContext('2d'),md=mg.createImageData(S,S),r=hi-lo||1;
    for(i=0;i<n;i++){var v=(o[i]-lo)/r;v=Math.max(0,Math.min(1,(v-0.06)/0.88));var a=Math.round(v*255);md.data[i*4]=md.data[i*4+1]=md.data[i*4+2]=255;md.data[i*4+3]=a}
    mg.putImageData(md,0,0);
    var W=src.width,H=src.height,big=cv(W,H),bg=big.getContext('2d');bg.imageSmoothingEnabled=true;bg.imageSmoothingQuality='high';bg.drawImage(mc,0,0,W,H);
    var bd=bg.getImageData(0,0,W,H).data,A=new Uint8ClampedArray(W*H);for(i=0;i<W*H;i++)A[i]=bd[i*4+3];
    return {w:W,h:H,a:A}})})};

/* قص المنتج: الصورة مع الشفافية */
X.cutout=function(src,mk){var W=src.width,H=src.height,c=cv(W,H),g=c.getContext('2d');g.drawImage(src,0,0);var D=g.getImageData(0,0,W,H),d=D.data;
  for(var i=0;i<W*H;i++)d[i*4+3]=mk?mk.a[i]:255;g.putImageData(D,0,0);return c};

/* حدود المنتج داخل الصورة */
X.bbox=function(c){var W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data,x0=W,y0=H,x1=-1,y1=-1;
  for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(d[(y*W+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return {x:0,y:0,w:W,h:H};return {x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}};

/* تحسين الإضاءة والألوان: شدّ المستويات (1%–99%) + تشبّع خفيف — بالبكسلات حتى يعمل على كل المتصفحات */
X.enhance=function(c,amt){if(!amt)return c;var W=c.width,H=c.height,g=c.getContext('2d'),D=g.getImageData(0,0,W,H),d=D.data,hist=new Uint32Array(256),n=0,i;
  for(i=0;i<d.length;i+=4){if(d[i+3]<128)continue;hist[(d[i]*77+d[i+1]*151+d[i+2]*28)>>8]++;n++}
  if(!n)return c;var lo=0,hi=255,s=0;for(i=0;i<256;i++){s+=hist[i];if(s>n*0.01){lo=i;break}}s=0;for(i=255;i>=0;i--){s+=hist[i];if(s>n*0.01){hi=i;break}}
  if(hi-lo<40){lo=Math.max(0,lo-20);hi=Math.min(255,hi+20)}
  var k=255/(hi-lo),t=amt,sat=1+0.12*t,LUT=new Uint8ClampedArray(256);for(i=0;i<256;i++){var v=(i-lo)*k;v=i+(v-i)*t;LUT[i]=v}
  for(i=0;i<d.length;i+=4){var r=LUT[d[i]],gg=LUT[d[i+1]],b=LUT[d[i+2]],L=(r*77+gg*151+b*28)>>8;d[i]=L+(r-L)*sat;d[i+1]=L+(gg-L)*sat;d[i+2]=L+(b-L)*sat}
  g.putImageData(D,0,0);return c};

function hex(h){h=String(h||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(function(x){return x+x}).join('');var n=parseInt(h,16)||0;return [n>>16&255,n>>8&255,n&255]}
function mix(a,b,t){return 'rgb('+[0,1,2].map(function(i){return Math.round(a[i]+(b[i]-a[i])*t)}).join(',')+')'}
/* التركيب النهائي
   o: {size, bg:'white'|'color'|'grad'|'none'|'keep', color, shadow:bool, pad:0..0.3, enhance:0..1} */
/* تمويه بلا ctx.filter (حتى يعمل على Safari): تصغير ثم تكبير على مراحل */
function blur(c,r){if(r<1)return c;var w=c.width,h=c.height,f=Math.max(1.5,r/2),t=c,steps=0;
  while(steps<4&&Math.min(t.width,t.height)>8){var n=cv(Math.max(1,t.width/f),Math.max(1,t.height/f));var ng=n.getContext('2d');ng.imageSmoothingQuality='high';ng.drawImage(t,0,0,n.width,n.height);t=n;steps++;if(Math.pow(f,steps)>=r)break}
  var o=cv(w,h),og=o.getContext('2d');og.imageSmoothingEnabled=true;og.imageSmoothingQuality='high';og.drawImage(t,0,0,w,h);return o}
X.blur=blur;
/* ظل المنتج: نسخة سوداء من شكله */
function sil(cut,b,w,h,alpha){var c=cv(w,h),g=c.getContext('2d');g.drawImage(cut,b.x,b.y,b.w,b.h,0,0,w,h);g.globalCompositeOperation='source-in';g.fillStyle='rgba(0,0,0,'+alpha+')';g.fillRect(0,0,w,h);return c}
/* التركيب النهائي
   o: {size, bg:'white'|'color'|'grad'|'none'|'keep', color, sh:'none'|'soft'|'real'|'side'|'reflect'|'float', scene:'flat'|'floor'|'spot', pad, enhance} */
X.compose=function(src,mk,o){o=o||{};var S=o.size||1080,cut=X.cutout(src,o.bg==='keep'?null:mk);if(o.enhance)X.enhance(cut,o.enhance);
  var out=cv(S,S),g=out.getContext('2d');
  if(o.bg==='keep'){var k=Math.max(S/cut.width,S/cut.height);g.drawImage(cut,(S-cut.width*k)/2,(S-cut.height*k)/2,cut.width*k,cut.height*k);return out}
  var sh=o.sh||(o.shadow===false?'none':'soft'),scene=o.scene||'flat',C=hex(o.color),solid=o.bg!=='none';
  var b=X.bbox(cut),pad=o.pad==null?0.12:o.pad,room=S*(1-2*pad),lift=sh==='float'?0.06:(sh==='reflect'?0.09:(sh==='none'?0:0.03));
  var U=o.unit,k2=U?Math.min(room/U.w,room*(1-lift)/U.h):Math.min(room/b.w,room*(1-lift)/b.h),w=b.w*k2,h=b.h*k2,x=(S-w)/2,y=U?(S+U.h*k2)/2-S*lift-h:(S-h)/2-S*lift,base=y+h,floorY=Math.min(S*0.94,base+(sh==='float'?S*0.07:0));
  /* الخلفية والمشهد */
  if(solid){var L=function(t){return mix(C,[255,255,255],t)},D=function(t){return mix(C,[0,0,0],t)};
    if(o.bg==='white'){g.fillStyle='#fff';g.fillRect(0,0,S,S)}
    else if(o.bg==='color'){g.fillStyle='rgb('+C.join(',')+')';g.fillRect(0,0,S,S)}
    else {var gr=g.createRadialGradient(S/2,S*0.42,S*0.05,S/2,S*0.5,S*0.75);gr.addColorStop(0,L(0.82));gr.addColorStop(1,L(0.25));g.fillStyle=gr;g.fillRect(0,0,S,S)}
    if(scene==='floor'){/* جدار وأرضية: الأرضية أغمق قليلًا بخط أفق ناعم */var hz=Math.min(S*0.9,floorY-h*0.1),fl=g.createLinearGradient(0,hz-S*0.05,0,S);
      fl.addColorStop(0,'rgba(0,0,0,0)');fl.addColorStop(0.22,'rgba(0,0,0,.07)');fl.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=fl;g.fillRect(0,hz-S*0.05,S,S);
      var wl=g.createLinearGradient(0,hz-S*0.25,0,hz);wl.addColorStop(0,'rgba(255,255,255,0)');wl.addColorStop(1,'rgba(255,255,255,.35)');g.fillStyle=wl;g.fillRect(0,hz-S*0.25,S,S*0.25)}
    if(scene==='spot'){/* إضاءة مركّزة خلف المنتج + أطراف أغمق */var sp=g.createRadialGradient(S/2,y+h*0.45,S*0.02,S/2,y+h*0.5,S*0.62);sp.addColorStop(0,'rgba(255,255,255,.75)');sp.addColorStop(0.45,'rgba(255,255,255,.18)');sp.addColorStop(1,'rgba(0,0,0,.28)');g.fillStyle=sp;g.fillRect(0,0,S,S)}}
  else if(scene!=='flat'){}
  g.imageSmoothingQuality='high';
  /* الظلال */
  if(sh!=='none'){
    if(sh==='soft'||sh==='float'){var far=sh==='float',cx=S/2,cy=floorY,rx=w*(far?0.36:0.44),ry=Math.max(6,w*(far?0.045:0.06));g.save();g.translate(cx,cy);g.scale(1,ry/rx);
      var sg=g.createRadialGradient(0,0,0,0,0,rx);sg.addColorStop(0,'rgba(0,0,0,'+(far?.26:.34)+')');sg.addColorStop(0.55,'rgba(0,0,0,'+(far?.10:.13)+')');sg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sg;g.beginPath();g.arc(0,0,rx,0,Math.PI*2);g.fill();g.restore()}
    if(sh==='real'||sh==='side'){/* ظل مُسقَط من شكل المنتج نفسه على الأرض (منظور) */
      var side=sh==='side',ss=sil(cut,b,w,h,1),sq=side?0.42:0.3,skew=side?-1.5:-0.6,M=side?70:50,pw=Math.ceil(w+h*Math.abs(skew)+2*M),ph=Math.ceil(h*sq+2*M),pc=cv(pw,ph),pg=pc.getContext('2d');
      pg.save();pg.translate(M,M+h*sq);pg.transform(1,0,skew,sq,0,0);pg.drawImage(ss,0,-h,w,h);pg.restore();
      var fd=pg.createLinearGradient(0,M+h*sq,0,M);fd.addColorStop(0,'rgba(0,0,0,1)');fd.addColorStop(1,'rgba(0,0,0,.1)');pg.globalCompositeOperation='destination-in';pg.fillStyle=fd;pg.fillRect(0,0,pw,ph);
      var bl=blur(pc,side?12:8);g.save();g.globalAlpha=side?0.5:0.55;g.drawImage(bl,x-M,base-(M+h*sq));g.restore();
      /* ظل التلامس: خط داكن ضيق تحت القاعدة */
      var c2=S/2,rx2=w*0.4,ry2=Math.max(4,w*0.025);g.save();g.translate(c2,base);g.scale(1,ry2/rx2);var cg=g.createRadialGradient(0,0,0,0,0,rx2);cg.addColorStop(0,'rgba(0,0,0,.42)');cg.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=cg;g.beginPath();g.arc(0,0,rx2,0,Math.PI*2);g.fill();g.restore()}
    if(sh==='reflect'){/* انعكاس على أرضية لامعة */
      var r2=cv(w,h*0.55),r2g=r2.getContext('2d');r2g.save();r2g.scale(1,-1);r2g.drawImage(cut,b.x,b.y,b.w,b.h,0,-h,w,h);r2g.restore();
      var fdr=r2g.createLinearGradient(0,0,0,r2.height);fdr.addColorStop(0,'rgba(0,0,0,.38)');fdr.addColorStop(1,'rgba(0,0,0,0)');r2g.globalCompositeOperation='destination-in';r2g.fillStyle=fdr;r2g.fillRect(0,0,w,r2.height);
      g.drawImage(blur(r2,2),x,base+2);
      var c3=S/2,rx3=w*0.42,ry3=Math.max(4,w*0.03);g.save();g.translate(c3,base);g.scale(1,ry3/rx3);var rg3=g.createRadialGradient(0,0,0,0,0,rx3);rg3.addColorStop(0,'rgba(0,0,0,.28)');rg3.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=rg3;g.beginPath();g.arc(0,0,rx3,0,Math.PI*2);g.fill();g.restore()}}
  g.drawImage(cut,b.x,b.y,b.w,b.h,x,y,w,h);
  /* لمعة خفيفة من الأعلى تعطي إحساسًا بالعمق */
  if(o.light){var lc=cv(w,h),lg=lc.getContext('2d');lg.drawImage(cut,b.x,b.y,b.w,b.h,0,0,w,h);lg.globalCompositeOperation='source-atop';var lgr=lg.createLinearGradient(0,0,w*0.6,h);lgr.addColorStop(0,'rgba(255,255,255,.22)');lgr.addColorStop(0.45,'rgba(255,255,255,0)');lgr.addColorStop(1,'rgba(0,0,0,.14)');lg.fillStyle=lgr;lg.fillRect(0,0,w,h);g.drawImage(lc,x,y)}
  /* للحركة السينمائية: المنتج وحده + موضعه + هل الخلفية داكنة */
  var pc2=cv(Math.round(w),Math.round(h));pc2.getContext('2d').drawImage(cut,b.x,b.y,b.w,b.h,0,0,pc2.width,pc2.height);
  var lum=solid?(o.bg==='white'?255:(C[0]*.3+C[1]*.59+C[2]*.11)*(o.bg==='grad'?0.6:1)+(o.bg==='grad'?100:0)):255;
  out._t={bx:b.x,by:b.y,k:k2,ox:x,oy:y};out._cut=pc2;out._box=[x/S,y/S,w/S,h/S].map(function(n){return Math.round(n*1000)});out._dark=lum<140||scene==='spot'&&lum<170;return out};
window.EMDStudioCore=X;
})();

/* EMD V276: الحركة السينمائية لصور المنتج (تعمل في الاستوديو وفي صفحة المتجر)
   الصورة تحمل وصف الحركة في آخر رابطها: ...jpg#fx=cine~b=x,y,w,h~c=اسم-صورة-المنتج-المفرغة.png~s=w
   الطبقات: الصورة الأصلية ← دخان ← المنتج المفرّغ ← ضوء متحرك بشكل المنتج ← لمعان. كلها CSS خفيفة وتتوقف خارج الشاشة. */
(function(){
'use strict';
if(window.EMDFx)return;
var CSS='.emdfx{position:absolute;overflow:hidden;pointer-events:none;z-index:1;border-radius:inherit;direction:ltr}'+
'.emdfx .fi{position:absolute;transform-origin:50% 60%}'+
'.emdfx .fi>img{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}'+
'.emdfx .fi>img.fc{position:absolute;display:block;max-width:none;right:auto;bottom:auto}'+
'.emdfx .fl{position:absolute;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;mix-blend-mode:soft-light;overflow:hidden}'+
'.emdfx .fl i{position:absolute;inset:-60%;display:block}'+
'.emdfx .fs{position:absolute;left:0;right:0;bottom:0;top:0}'+
'.emdfx .fs i{position:absolute;bottom:2%;width:34%;height:22%;border-radius:50%;opacity:0;background:radial-gradient(ellipse at 50% 60%,var(--fxs,rgba(255,255,255,.5)) 0,rgba(255,255,255,0) 66%)}'+
'.emdfx .fp i{position:absolute;width:3.2%;aspect-ratio:1;opacity:0;background:radial-gradient(circle,#fff 0 18%,rgba(255,255,255,0) 60%),linear-gradient(90deg,transparent 46%,#fff 50%,transparent 54%),linear-gradient(0deg,transparent 46%,#fff 50%,transparent 54%)}'+
'.emdfx.on .fi.cam{animation:fxcam 10s ease-in-out infinite alternate}'+
'.emdfx.on .fl.orbit i{animation:fxrot 7s linear infinite;background:radial-gradient(circle at 50% 22%,rgba(255,255,255,.95) 0,rgba(255,255,255,0) 30%),radial-gradient(circle at 50% 80%,rgba(0,0,0,.55) 0,rgba(0,0,0,0) 34%)}'+
'.emdfx.on .fl.sweep i{animation:fxsw 4.5s ease-in-out infinite;background:linear-gradient(110deg,rgba(255,255,255,0) 40%,rgba(255,255,255,.95) 50%,rgba(255,255,255,0) 60%)}'+
'.emdfx.on .fs i{animation:fxsm 8s ease-in-out infinite}'+
'.emdfx.on .fs i:nth-child(2){animation-delay:-2s;left:30%}.emdfx.on .fs i:nth-child(3){animation-delay:-4s;left:58%}.emdfx.on .fs i:nth-child(4){animation-delay:-6s;left:12%}.emdfx.on .fs i:nth-child(5){animation-delay:-1s;left:70%}.emdfx.on .fs i:nth-child(6){animation-delay:-5s;left:42%}'+
'.emdfx.on .fp i{animation:fxsp 3.2s ease-in-out infinite}'+
'@keyframes fxcam{0%{transform:scale(1) translate(0,0)}100%{transform:scale(1.07) translate(-1.2%,-1.5%)}}'+
'@keyframes fxrot{to{transform:rotate(360deg)}}'+
'@keyframes fxsw{0%{transform:translateX(-70%)}55%,100%{transform:translateX(70%)}}'+
'@keyframes fxsm{0%{opacity:0;transform:translate(0,40%) scale(.7,.5) rotate(-6deg)}35%{opacity:.7}100%{opacity:0;transform:translate(18%,-260%) scale(1.8,1.3) rotate(10deg)}}'+
'@keyframes fxsp{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}'+
'.emdfx .fv{position:absolute;inset:0;background-repeat:no-repeat;background-position:0 0;background-color:#fff}'+
'.emdfx.on .fv{animation:fxspin 4.5s infinite}'+
'.emdfx .fvb{position:absolute;top:6%;left:6%;background:rgba(10,20,48,.75);color:#fff;font:700 11px/1.9 system-ui,sans-serif;padding:0 8px;border-radius:12px}'+
'@keyframes fxspin{from{background-position:0 0}to{background-position:100% 0}}'+
'@media (prefers-reduced-motion:reduce){.emdfx .fi,.emdfx i{animation:none!important}}';
function css(){if(document.getElementById('emdfxcss'))return;var s=document.createElement('style');s.id='emdfxcss';s.textContent=CSS;document.head.appendChild(s)}
/* قراءة وصف الحركة من الرابط */
function parse(u){u=String(u||'');var i=u.indexOf('#fx=');if(i<0)return null;var base=u.slice(0,i),o={base:base,fx:'',b:null,c:'',s:'w'};
  u.slice(i+1).split('~').forEach(function(p){var k=p.split('=')[0],v=decodeURIComponent(p.slice(k.length+1));if(k==='fx')o.fx=v;else if(k==='b')o.b=v.split(',').map(Number);else if(k==='c')o.c=v;else if(k==='s')o.s=v});
  if(o.fx==='spin'){o.n=parseInt(String(u.split('~n=')[1]||''),10);return o.n>=2&&o.n<=36?o:null}
  if(!/^(cine|orbit|sweep|smoke|spark)$/.test(o.fx)||!o.b||o.b.length!==4||o.b.some(function(n){return !(n>=0&&n<=1000)}))return null;
  if(o.c&&!/^(https:|data:image\/)/.test(o.c)){if(!/^[a-z0-9-]{1,60}\.(png|jpg)$/.test(o.c))return null;o.c=base.replace(/[^\/]*$/,'')+o.c}
  return o}
function has(fx,k){return fx==='cine'||fx===k}
/* يبني الطبقات داخل عنصر بحجم الصورة الكاملة (مربع) */
function build(o){if(o.fx==='spin')return spin(o);var d=document.createElement('div');d.className='fi'+(o.fx==='cine'?' cam':'');var b=o.b.map(function(n){return n/10+'%'});
  var h='<img alt="" src="'+o.base.replace(/"/g,'%22')+'">';
  if(has(o.fx,'smoke'))h+='<div class="fs" style="--fxs:'+(o.s==='d'?'rgba(60,60,70,.32)':'rgba(255,255,255,.6)')+'"><i></i><i></i><i></i><i></i></div>';
  if(o.c){h+='<img class="fc" alt="" src="'+o.c.replace(/"/g,'%22')+'" style="left:'+b[0]+';top:'+b[1]+';width:'+b[2]+';height:'+b[3]+'">';
    var lt=o.fx==='sweep'?'sweep':(o.fx==='smoke'||o.fx==='spark'?'':'orbit');
    if(lt)h+='<div class="fl '+lt+'" style="left:'+b[0]+';top:'+b[1]+';width:'+b[2]+';height:'+b[3]+';-webkit-mask-image:url(&quot;'+o.c.replace(/"/g,'%22')+'&quot;);mask-image:url(&quot;'+o.c.replace(/"/g,'%22')+'&quot;)"><i></i></div>'}
  if(has(o.fx,'spark')){h+='<div class="fp">';for(var i=0;i<7;i++){var x=o.b[0]/10+Math.random()*o.b[2]/10,y=o.b[1]/10+Math.random()*o.b[3]/10*.8;h+='<i style="left:'+x.toFixed(1)+'%;top:'+y.toFixed(1)+'%;animation-delay:-'+(Math.random()*3.2).toFixed(2)+'s"></i>'}h+='</div>'}
  d.innerHTML=h;return d}
/* عرض 360°: الصورة شريط من لقطات متتالية، تدور تلقائيًا */
function spin(o){var d=document.createElement('div');d.className='fi';d.style.inset='0';d.style.width='100%';d.style.height='100%';
  d.innerHTML='<div class="fv" style="background-image:url(&quot;'+o.base.replace(/"/g,'%22')+'&quot;);background-size:'+(o.n*100)+'% 100%;animation-timing-function:steps('+o.n+',jump-none)"></div><b class="fvb">🔄 360°</b>';return d}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(E){E.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'40px'}):null;
/* يضع الطبقة فوق صورة <img> بالضبط مع مراعاة object-fit */
function place(img,L){var p=img.offsetParent;if(!p)return;var cw=img.clientWidth,ch=img.clientHeight,nw=img.naturalWidth||1,nh=img.naturalHeight||1,fit=getComputedStyle(img).objectFit,s;
  s=fit==='contain'||fit==='scale-down'?Math.min(cw/nw,ch/nh):(fit==='fill'?0:Math.max(cw/nw,ch/nh));
  L.style.left=img.offsetLeft+'px';L.style.top=img.offsetTop+'px';L.style.width=cw+'px';L.style.height=ch+'px';
  var fi=L.firstChild;if(!fi)return;if(L._spin){fi.style.left='0';fi.style.top='0';fi.style.width='100%';fi.style.height='100%';var v=fi.firstChild,m=Math.max(cw,ch);if(v){v.style.inset='auto';v.style.width=m+'px';v.style.height=m+'px';v.style.left=(cw-m)/2+'px';v.style.top=(ch-m)/2+'px'}return}if(!s){fi.style.left='0';fi.style.top='0';fi.style.width='100%';fi.style.height='100%';return}
  fi.style.width=nw*s+'px';fi.style.height=nh*s+'px';fi.style.left=(cw-nw*s)/2+'px';fi.style.top=(ch-nh*s)/2+'px'}
function attachImg(img){var o=parse(img.getAttribute('src'));img.setAttribute('data-fx','1');if(!o)return;css();
  function go(){var par=img.parentNode;if(!par)return;if(getComputedStyle(par).position==='static')par.style.position='relative';
    var L=document.createElement('div');L.className='emdfx';L._spin=o.fx==='spin';L.appendChild(build(o));par.insertBefore(L,img.nextSibling);place(img,L);
    if(io)io.observe(L);else L.classList.add('on');
    if('ResizeObserver' in window)new ResizeObserver(function(){place(img,L)}).observe(img)}
  if(img.complete&&img.naturalWidth)go();else img.addEventListener('load',go,{once:true})}
function scan(root){var L=(root||document).querySelectorAll('img[src*="#fx="]:not([data-fx])');for(var i=0;i<L.length;i++)attachImg(L[i])}
var mo=null,t=0;
function watch(){scan()}
/* للاستوديو: طبقة معاينة فوق عنصر مربع */
function preview(host,o){css();var old=host.querySelector('.emdfx');if(old)old.remove();if(!o||!o.fx)return;var L=document.createElement('div');L.className='emdfx on';L.style.inset='0';var fi=build(o);fi.style.inset='0';L.appendChild(fi);host.appendChild(L)}
window.EMDFx={parse:parse,scan:scan,watch:watch,preview:preview};
})();

/* ===== EMD V276: «📸 استوديو الصور» للمتجر =====
   التاجر يختار صورًا عادية ← تفريغ الخلفية تلقائيًا على جهازه ← خلفية استوديو + ظل + توسيط + تحسين الإضاءة ← حفظ.
   لا تُرسل الصور إلى أي خادم أثناء المعالجة. */
(function(){
'use strict';
if(window.EMDStudioV276)return;
var X=function(){return window.EMDStudioCore};
var PK='emd276_studio';
var FAST='u2netp.onnx',HQ='silueta.onnx';
function base(){return window.EMD_STUDIO_BASE||new URL('studio/',location.href).href}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pref(){var d={bg:'grad',color:'#f1ece4',shadow:true,sh:'real',scene:'flat',light:false,fx:'none',enhance:true,pad:12,hq:false,tp:'',badge:'',off:'20',wm:false};try{var o=JSON.parse(PLS.getItem(PK)||'{}');for(var k in o)if(k in d)d[k]=o[k]}catch(e){}return d}
function savePref(){try{PLS.setItem(PK,JSON.stringify(P))}catch(e){}}
var P=pref(),W=null,ST=null;P.badge='';/* الملصق لا يُحفظ بين الجلسات حتى لا يُطبَّق على كل الصور بالخطأ */
/* قوالب جاهزة: كل قالب يضبط الخلفية والظل والمشهد والحركة مرة واحدة */
var TPL=[
 {k:'store',n:'بلون متجري',bg:'grad',c:'store',sh:'real',scene:'floor',light:false,fx:'none'},
 {k:'gold',n:'فخامة ذهبية',bg:'color',c:'#17120a',sh:'reflect',scene:'spot',light:true,fx:'sweep'},
 {k:'night',n:'عطور ليلية',bg:'color',c:'#0a1430',sh:'reflect',scene:'spot',light:true,fx:'cine'},
 {k:'rose',n:'ناعم وردي',bg:'grad',c:'#f6e0ea',sh:'soft',scene:'flat',light:false,fx:'spark'},
 {k:'wood',n:'طبيعي دافئ',bg:'grad',c:'#e6d5bb',sh:'real',scene:'floor',light:false,fx:'none'},
 {k:'tech',n:'تقني داكن',bg:'color',c:'#111827',sh:'reflect',scene:'spot',light:true,fx:'orbit'},
 {k:'sky',n:'منعش سماوي',bg:'grad',c:'#d7ecf7',sh:'float',scene:'flat',light:false,fx:'none'},
 {k:'clean',n:'أبيض تجاري',bg:'white',c:'#ffffff',sh:'soft',scene:'flat',light:false,fx:'none'}];
function tplColor(t){return t.c==='store'?((ST&&ST.colors[0])||'#f1ece4'):t.c}
var BADGES=[['','بدون'],['new','🆕 جديد'],['sale','٪ خصم'],['best','🔥 الأكثر طلبًا'],['limited','⏳ كمية محدودة']];
var FONT="'Noto Kufi Arabic','Reem Kufi','Tajawal','Segoe UI',Tahoma,sans-serif";

var CSS='#e276{position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,48,.72);display:flex;align-items:flex-end;justify-content:center;direction:rtl;font-family:inherit}'+
'#e276 .sh{background:#fff;color:#0f172a;width:min(620px,100%);max-height:100%;height:100%;display:flex;flex-direction:column;overflow:hidden}'+
'@media(min-width:700px){#e276{align-items:center;padding:16px}#e276 .sh{height:auto;max-height:96vh;border-radius:22px}}'+
'#e276 .hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:#0a1430;color:#f3e7c4}'+
'#e276 .hd b{font-size:16px}#e276 .hd small{display:block;font-size:11.5px;color:#cbd5e1;font-weight:400}'+
'#e276 .hd button{border:0;background:rgba(255,255,255,.12);color:#fff;width:38px;height:38px;border-radius:12px;font-size:20px;cursor:pointer}'+
'#e276 .bd{flex:1;overflow:auto;padding:12px 14px 4px}'+
'#e276 .stage{position:relative;width:min(100%,420px);aspect-ratio:1;margin:0 auto;border-radius:16px;overflow:hidden;box-shadow:0 6px 24px rgba(15,23,42,.18);'+
'background:#fff conic-gradient(#e2e8f0 25%,#fff 0 50%,#e2e8f0 0 75%,#fff 0) 0 0/20px 20px;touch-action:none}'+
'#e276 .stage canvas{width:100%;height:100%;display:block}'+
'#e276 .busy{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(255,255,255,.86);font-weight:700;color:#0a1430;text-align:center;padding:16px}'+
'#e276 .busy i{display:block;width:70%;height:8px;border-radius:8px;background:#e2e8f0;overflow:hidden}#e276 .busy i u{display:block;height:100%;width:0;background:#c9a227;transition:width .2s}'+
'#e276 .busy[hidden]{display:none}'+
'#e276 .cmp{position:absolute;z-index:3;bottom:8px;left:8px;border:0;border-radius:20px;padding:6px 12px;background:rgba(10,20,48,.78);color:#fff;font:inherit;font-size:12.5px;font-weight:700;cursor:pointer;user-select:none;-webkit-user-select:none}'+
'#e276 .strip{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 2px;justify-content:center}'+
'#e276 .strip button{flex:0 0 auto;width:52px;height:52px;border-radius:10px;border:2px solid transparent;padding:0;overflow:hidden;background:#f1f5f9;cursor:pointer;position:relative}'+
'#e276 .strip button[aria-pressed=true]{border-color:#c9a227}#e276 .strip img{width:100%;height:100%;object-fit:cover}'+
'#e276 .strip s{position:absolute;inset:auto 2px 2px auto;background:#16a34a;color:#fff;border-radius:50%;width:16px;height:16px;font-size:10px;line-height:16px;text-decoration:none}'+
'#e276 h4{margin:14px 0 6px;font-size:13.5px;color:#0a1430}'+
'#e276 .chips{display:flex;flex-wrap:wrap;gap:6px}'+
'#e276 .chips button{border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;border-radius:12px;padding:8px 10px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;min-height:40px}'+
'#e276 .chips button[aria-pressed=true]{border-color:#0a1430;background:#0a1430;color:#f3e7c4}'+
'#e276 .sw{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}'+
'#e276 .sw button{width:34px;height:34px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px #cbd5e1;cursor:pointer;padding:0}'+
'#e276 .sw button[aria-pressed=true]{box-shadow:0 0 0 3px #c9a227}'+
'#e276 .sw label{display:inline-flex;align-items:center;gap:4px;font-size:12px;color:#475569}#e276 .sw input{width:38px;height:34px;border:0;padding:0;background:none}'+
'#e276 .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13.5px}'+
'#e276 .row input[type=range]{flex:1;max-width:220px;accent-color:#c9a227}'+
'#e276 .tg{position:relative;width:46px;height:26px;flex:0 0 auto}#e276 .tg input{opacity:0;position:absolute;inset:0;margin:0;cursor:pointer}'+
'#e276 .tg span{position:absolute;inset:0;border-radius:20px;background:#cbd5e1;transition:.2s;pointer-events:none}#e276 .tg span:after{content:"";position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}'+
'#e276 .tg input:checked+span{background:#16a34a}#e276 .tg input:checked+span:after{right:23px}'+
'#e276 details{margin-top:10px;border:1px solid #e2e8f0;border-radius:12px;padding:0 10px}#e276 summary{cursor:pointer;padding:10px 0;font-weight:700;font-size:13.5px}'+
'#e276 .note{font-size:12px;color:#64748b;line-height:1.7;margin:6px 0}'+
'#e276 .ft{display:grid;grid-template-columns:1fr 2fr;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e2e8f0;background:#fff}'+
'#e276 .ft button{border:0;border-radius:14px;padding:12px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:48px}'+
'#e276 .ft .no{background:#f1f5f9;color:#0f172a}#e276 .ft .ok{background:#0a1430;color:#f3e7c4}#e276 .ft .ok:disabled{opacity:.5}'+
'#e276 .tps{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:6px}'+
'#e276 .tps button{display:flex;flex-direction:column;align-items:center;gap:4px;border:1.5px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px 4px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;color:#0f172a}'+
'#e276 .tps button[aria-pressed=true]{border-color:#c9a227;box-shadow:0 0 0 2px #c9a22744}'+
'#e276 .tps i{width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}'+
'#e276 .adv{margin-top:10px}'+
'#e276 .so{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}'+
'#e276 .so button{border:1.5px solid #c9a227;background:#fffaf0;color:#7a5a0c;border-radius:12px;padding:10px 6px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;min-height:44px}'+
'#e276 .grp{text-align:center;margin-top:8px;font-size:12.5px;color:#0a1430;font-weight:700}#e276 .grp[hidden]{display:none}'+
'#e276 .grp button{border:1.5px dashed #c9a227;background:#fffaf0;color:#7a5a0c;border-radius:12px;padding:9px 14px;font:inherit;font-weight:800;cursor:pointer}'+
'#e276 .grp u{cursor:pointer;color:#b91c1c;margin-inline-start:6px}'+
'#e276 .qw{margin:8px auto 0;max-width:420px;background:#fff7ed;border:1px solid #fed7aa;color:#9a3412;border-radius:12px;padding:8px 10px;font-size:12.5px;line-height:1.7}'+
'#e276 .qw[hidden]{display:none}'+
'#e276 .brush{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:6px}#e276 .brush[hidden]{display:none}';

/* حالة الجلسة: صور الأصل + الأقنعة + النتائج */
function item(src,m){return {src:src,meta:m||null,mask:null,mhq:false,out:null,thumb:'',q:[]}}

function open(o){o=o||{};var L=(o.images||[]).slice(0,o.max||5);if(!L.length)return;
  X().config({base:base(),model:FAST,ort:window.EMD_STUDIO_ORT||undefined});
  P.badge='';ST={items:[],cur:0,done:o.onDone,colors:(o.colors||[]).filter(function(c){return /^#[0-9a-f]{6}$/i.test(c||'')}),brush:null,cmp:false,busy:false,title:o.title||'',
    spin:!!o.spin,name:o.name||'',price:o.price||'',cur$:o.currency||'ر.ع',link:o.link||'',store:o.store||'',logo:null,fit:L.length>8?800:1200};
  if(o.logo){var li=new Image();li.crossOrigin='anonymous';li.onload=function(){if(ST){ST.logo=li;if(P.wm)renderAll()}};li.src=o.logo}
  if(!document.getElementById('e276css')){var s=document.createElement('style');s.id='e276css';s.textContent=CSS;document.head.appendChild(s)}
  if(W)W.remove();W=document.createElement('div');W.id='e276';W.setAttribute('role','dialog');W.setAttribute('aria-modal','true');W.setAttribute('aria-label','استوديو الصور');document.body.appendChild(W);
  paint();bind();
  Promise.all(L.map(function(x){return loadAny(x&&x.src?x.src:x)})).then(function(srcs){srcs.forEach(function(c,i){if(c)ST.items.push(item(c,L[i]&&L[i].src?L[i]:null))});
    if(!ST.items.length){busy('تعذّرت قراءة الصورة. جرّب صورة أخرى.');return}paintStrip();process(0)})}

function loadAny(x){return new Promise(function(ok){var im=new Image();im.crossOrigin='anonymous';
  im.onload=function(){try{ok(X().fit(im,ST?ST.fit:1200))}catch(e){ok(null)}};im.onerror=function(){ok(null)};
  if(typeof x==='string'){im.src=x;return}var r=new FileReader();r.onload=function(){im.src=String(r.result)};r.onerror=function(){ok(null)};r.readAsDataURL(x)})}

function paint(){var bgs=[['grad','🌫️ تدرّج ناعم'],['white','⬜ أبيض'],['color','🎨 لون'],['none','◻️ مفرّغة'],['keep','🖼️ الخلفية الأصلية']];
  var sw=ST.colors.concat(['#ffffff','#f1ece4','#f6e9ef','#e8f0f7','#e7efe6','#fbf3d9','#1f2937','#0a1430']).filter(function(c,i,a){return a.indexOf(c.toLowerCase())===i}).slice(0,10);
  W.innerHTML='<div class="sh"><div class="hd"><div><b>📸 استوديو الصور</b><small>'+esc(ST.title||'صورة احترافية لمنتجك خلال ثوانٍ')+'</small></div><button type="button" data-x aria-label="إغلاق">×</button></div>'+
  '<div class="bd"><div class="stage" id="e276st"><canvas id="e276cv" width="1080" height="1080"></canvas><div class="busy" id="e276b"><span id="e276bt">جارٍ تجهيز الاستوديو…</span><i><u id="e276bp"></u></i></div>'+
  '<button type="button" class="cmp" id="e276cmp" aria-label="اضغط مطوّلًا لرؤية الصورة الأصلية">👁 اضغط مطوّلًا: قبل</button></div>'+
  '<div class="strip" id="e276str"></div>'+'<div class="brush" id="e276brw" hidden><div class="chips"><button type="button" data-bm="add" aria-pressed="true">🖌️ استرجاع</button><button type="button" data-bm="del" aria-pressed="false">🧽 مسح</button><button type="button" data-br="off" aria-pressed="false">✓ انتهيت</button></div>'+
  '<div class="row" style="width:100%"><span>حجم الفرشاة</span><input type="range" id="e276bs" min="8" max="90" value="34" aria-label="حجم الفرشاة"></div></div>'+
  '<div class="grp" id="e276grp" hidden></div>'+
  '<div class="qw" id="e276q" hidden></div>'+
  '<h4>✨ قوالب جاهزة</h4><div class="tps" id="e276tp">'+TPL.map(function(t){var c=tplColor(t);return '<button type="button" data-tp="'+t.k+'" aria-pressed="'+(P.tp===t.k)+'"><i style="background:'+(t.bg==='white'?'#fff':c)+'"></i>'+t.n+'</button>'}).join('')+'</div>'+
  '<details class="adv" id="e276adv"'+(P.tp?'':' open')+'><summary>🎛️ تخصيص يدوي</summary>'+
  '<h4>الخلفية</h4><div class="chips" id="e276bg">'+bgs.map(function(b){return '<button type="button" data-bg="'+b[0]+'" aria-pressed="'+(P.bg===b[0])+'">'+b[1]+'</button>'}).join('')+'</div>'+
  '<div class="sw" id="e276sw">'+sw.map(function(c){return '<button type="button" data-c="'+c+'" style="background:'+c+'" aria-label="لون '+c+'" aria-pressed="'+(P.color.toLowerCase()===c.toLowerCase())+'"></button>'}).join('')+
  '<label>لون آخر <input type="color" id="e276cc" value="'+esc(P.color)+'"></label></div>'+
  '<h4>الظل</h4><div class="chips" id="e276shc">'+[['none','بدون'],['soft','🌑 ناعم'],['real','🧊 واقعي ثلاثي الأبعاد'],['side','☀️ ضوء جانبي'],['reflect','🪞 انعكاس'],['float','🎈 طافٍ']].map(function(b){return '<button type="button" data-sh="'+b[0]+'" aria-pressed="'+(P.sh===b[0])+'">'+b[1]+'</button>'}).join('')+'</div>'+
  '<h4>المشهد</h4><div class="chips" id="e276scn">'+[['flat','مسطّح'],['floor','🏛️ أرضية استوديو'],['spot','🔦 إضاءة مركّزة']].map(function(b){return '<button type="button" data-scn="'+b[0]+'" aria-pressed="'+(P.scene===b[0])+'">'+b[1]+'</button>'}).join('')+'</div>'+
  '<h4>🎬 حركة سينمائية <small style="font-weight:400;color:#64748b">(تتحرك في المتجر للزبون)</small></h4><div class="chips" id="e276fx">'+[['none','بدون'],['cine','🎬 سينمائي كامل'],['orbit','🔄 ضوء يدور'],['sweep','✨ ضوء عابر'],['smoke','🌫️ دخان'],['spark','💫 لمعان']].map(function(b){return '<button type="button" data-fx="'+b[0]+'" aria-pressed="'+(P.fx===b[0])+'">'+b[1]+'</button>'}).join('')+'</div>'+
  '<h4>اللمسات</h4>'+
  '<div class="row"><span>💡 لمعة ضوء على المنتج</span><label class="tg"><input type="checkbox" id="e276lt"'+(P.light?' checked':'')+'><span></span></label></div>'+
  '<div class="row"><span>✨ تحسين الإضاءة والألوان</span><label class="tg"><input type="checkbox" id="e276en"'+(P.enhance?' checked':'')+'><span></span></label></div>'+
  '<div class="row"><span>📐 حجم المنتج في الإطار</span><input type="range" id="e276pd" min="2" max="26" step="1" value="'+(28-P.pad)+'" aria-label="حجم المنتج"></div></details>'+
  '<h4>🏷️ ملصق على الصورة</h4><div class="chips" id="e276bd">'+BADGES.map(function(b){return '<button type="button" data-bd="'+b[0]+'" aria-pressed="'+(P.badge===b[0])+'">'+b[1]+'</button>'}).join('')+'</div>'+
  '<div class="row" id="e276offr"'+(P.badge==='sale'?'':' hidden')+'><span>نسبة الخصم ٪</span><input type="number" id="e276off" min="5" max="90" step="5" value="'+esc(P.off)+'" inputmode="numeric" style="width:90px;padding:8px;border:1px solid #cbd5e1;border-radius:10px;font:inherit"></div>'+
  '<div class="row"><span>✍️ شعار المتجر في الزاوية (يحمي صورك من النسخ)</span><label class="tg"><input type="checkbox" id="e276wm"'+(P.wm?' checked':'')+'><span></span></label></div>'+
  '<h4>📱 للسوشال ميديا</h4><p class="note">من نفس الصورة: منشور وستوري جاهزة بالاسم والسعر ورابط متجرك، وفيديو قصير بالحركة السينمائية.</p>'+
  '<div class="row"><span>اسم المنتج</span><input type="text" id="e276nm" value="'+esc(ST.name)+'" maxlength="60" style="flex:1;max-width:240px;padding:8px;border:1px solid #cbd5e1;border-radius:10px;font:inherit"></div>'+
  '<div class="row"><span>السعر</span><input type="text" id="e276pr" value="'+esc(ST.price)+'" maxlength="20" inputmode="decimal" style="width:120px;padding:8px;border:1px solid #cbd5e1;border-radius:10px;font:inherit"></div>'+
  '<div class="so"><button type="button" data-so="post">⬜ منشور مربع</button><button type="button" data-so="story">📱 ستوري</button><button type="button" data-so="vpost">🎥 فيديو مربع ٥ ث</button><button type="button" data-so="vstory">🎥 فيديو ستوري ٥ ث</button></div>'+
  '<details id="e276more"><summary>⚙️ تصحيح التفريغ</summary>'+
  '<p class="note">إن قُصّ جزء من المنتج أو بقي جزء من الخلفية، صحّحه بإصبعك: «استرجاع» يعيد ما حُذف، و«مسح» يحذف ما بقي.</p>'+
  '<div class="chips"><button type="button" data-br="on" aria-pressed="false">✏️ تصحيح يدوي</button><button type="button" data-hq aria-pressed="'+(!!P.hq)+'">🎯 تفريغ أدق</button></div>'+
  
  '<p class="note">«تفريغ أدق» يُحمّل نموذجًا أكبر (44 ميجا) مرة واحدة، ويفيد في الصور الصعبة.</p></details>'+
  '<p class="note">🔒 تُعالَج الصور على جهازك، ولا تُرسل إلى أي جهة.</p></div>'+
  '<div class="ft"><button type="button" class="no" data-x>إلغاء</button><button type="button" class="ok" id="e276ok" disabled>✓ حفظ الصور</button></div></div>'}

function paintStrip(){var s=W&&W.querySelector('#e276str');if(!s)return;if(ST.items.length<2){s.innerHTML='';return}
  s.innerHTML=ST.items.map(function(it,i){if(!it.thumb)it.thumb=it.src.toDataURL('image/jpeg',.6);return '<button type="button" data-it="'+i+'" aria-pressed="'+(i===ST.cur)+'" aria-label="الصورة '+(i+1)+'"><img alt="" src="'+(it.out?it.out.toDataURL('image/jpeg',.5):it.thumb)+'">'+(it.isGroup?'<s style="background:#c9a227">🧩</s>':(it.mask?'<s>✓</s>':''))+'</button>'}).join('')}
function okBtn(){var b=W&&W.querySelector('#e276ok');if(!b)return;var n=ST.items.some(function(i){return i.isGroup})?1:ST.items.filter(function(i){return i.mask}).length;b.disabled=!n||ST.busy;b.textContent=ST.spin?'✓ حفظ عرض 360°':(n>1?'✓ حفظ '+n+' صور':'✓ حفظ الصورة')}
function busy(t,p){var b=W&&W.querySelector('#e276b');if(!b)return;if(t==null){b.hidden=true;return}b.hidden=false;W.querySelector('#e276bt').textContent=t;W.querySelector('#e276bp').style.width=Math.round((p||0)*100)+'%'}

/* معالجة كل الصور بالترتيب: القناع مرة واحدة لكل صورة، ثم التركيب حسب الخيارات */
function process(i){if(!ST)return;var it=ST.items[i];if(!it){ST.busy=false;okBtn();paintGroupBtn();spinPreview();return}
  ST.busy=true;okBtn();var mdl=P.hq?HQ:FAST;
  X().cached(mdl).then(function(hit){
    var label=ST.items.length>1?'جارٍ تفريغ الصورة '+(i+1)+' من '+ST.items.length+'…':'جارٍ تفريغ الخلفية…';
    if(i===ST.cur||!ST.items[ST.cur].mask)busy(hit?label:'جارٍ تجهيز الاستوديو أول مرة ('+(P.hq?'55':'16')+' ميجا تقريبًا)…',0);
    return X().mask(it.src,mdl,function(p){if(!hit)busy('جارٍ تجهيز الاستوديو أول مرة ('+(P.hq?'55':'16')+' ميجا تقريبًا)… '+Math.round(p*100)+'٪',p);if(p>=1)busy(label,1)})})
  .then(function(m){if(!ST)return;it.mask=m;it.mhq=!!P.hq;quality(it);render(it);if(i===ST.cur){show();busy(null);paintQ()}paintStrip();if(ST.items.length>8&&i!==ST.cur){it.thumb=it.out.toDataURL('image/jpeg',.5);it.out=null}process(i+1)},
    function(e){if(!ST)return;console.warn('studio',e);ST.busy=false;okBtn();
      busy(navigator.onLine===false?'لا يوجد اتصال بالإنترنت لتجهيز الاستوديو أول مرة. اتصل ثم أعد المحاولة.':'تعذّر تجهيز الاستوديو على هذا الجهاز. جرّب متصفح Chrome أو Safari محدّثًا.')})}

function opts(){var o={size:1080,bg:P.bg,color:P.color,sh:P.sh,scene:P.scene,light:P.light,enhance:P.enhance?0.65:0,pad:P.pad/100};
  /* عرض 360°: مقياس واحد لكل اللقطات، وبلا تحسين تلقائي مختلف بين لقطة وأخرى */
  if(ST&&ST.spin){o.enhance=0;o.unit=spinUnit()}return o}
function spinUnit(){if(ST.unit&&ST.unitN===ST.items.filter(function(i){return i.mask}).length)return ST.unit;var w=1,h=1,n=0;ST.items.forEach(function(it){if(!it.mask)return;n++;var m=it.mask,x0=m.w,x1=-1,y0=m.h,y1=-1;
  for(var y=0;y<m.h;y+=2)for(var x=0;x<m.w;x+=2)if(m.a[y*m.w+x]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1>0){w=Math.max(w,x1-x0);h=Math.max(h,y1-y0)}});ST.unit={w:w,h:h};ST.unitN=n;return ST.unit}
function fxOf(it){if(P.fx==='none'||P.bg==='keep'||!it||!it.out||!it.out._cut)return null;return {fx:P.fx,b:it.out._box,s:it.out._dark?'w':'d'}}
function render(it){if(!(it&&it.mask))return;it.out=X().compose(it.src,it.mask,opts());decorate(it.out)}
/* الملصق والشعار يُرسمان على الصورة نفسها */
function badgeText(){return P.badge==='new'?'جديد':P.badge==='sale'?'خصم '+toAr(String(Math.max(1,Math.min(95,parseInt(P.off,10)||20))))+'٪':P.badge==='best'?'الأكثر طلبًا':P.badge==='limited'?'كمية محدودة':''}
function toAr(t){return String(t).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function decorate(c){var g=c.getContext('2d'),S=c.width,t=badgeText();
  if(t){g.save();g.font='800 '+Math.round(S*0.042)+'px '+FONT;g.direction='rtl';var tw=g.measureText(t).width,pw=tw+S*0.06,ph=S*0.075,x=S-S*0.04-pw,y=S*0.04;
    var col=P.badge==='sale'?'#dc2626':P.badge==='new'?'#0a1430':P.badge==='best'?'#ea580c':'#7c2d12';
    g.shadowColor='rgba(0,0,0,.25)';g.shadowBlur=S*0.02;g.shadowOffsetY=S*0.006;g.fillStyle=col;rr(g,x,y,pw,ph,ph/2);g.fill();g.shadowColor='transparent';
    g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;rr(g,x+4,y+4,pw-8,ph-8,(ph-8)/2);g.stroke();
    g.fillStyle=P.badge==='new'?'#f3e7c4':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x+pw/2,y+ph/2+S*0.003);g.restore()}
  if(P.wm&&ST&&ST.logo){var L=ST.logo,d=S*0.11,lx=S*0.035,ly=S-S*0.035-d;g.save();g.globalAlpha=0.85;g.beginPath();g.arc(lx+d/2,ly+d/2,d/2,0,Math.PI*2);g.closePath();g.fillStyle='rgba(255,255,255,.9)';g.fill();g.clip();
    var k=Math.min(d/L.width,d/L.height)*0.86;g.drawImage(L,lx+(d-L.width*k)/2,ly+(d-L.height*k)/2,L.width*k,L.height*k);g.restore()}}
/* فحص الجودة: صغيرة، مظلمة، غير واضحة، أو مقصوصة من الطرف */
function quality(it){var q=[],s=it.src,W0=s.width,H0=s.height;if(Math.max(W0,H0)<600)q.push('الصورة صغيرة، وقد تظهر غير واضحة في المتجر.');
  try{var n=160,c=X().canvas(n,Math.round(n*H0/W0)),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(s,0,0,c.width,c.height);var d=g.getImageData(0,0,c.width,c.height).data,w=c.width,h=c.height,G=new Float32Array(w*h),sum=0,i;
    for(i=0;i<w*h;i++){G[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;sum+=G[i]}var mean=sum/(w*h);if(mean<70)q.push('الصورة مظلمة.');
    var lv=0,lm=0,cnt=0;for(var y=1;y<h-1;y++)for(var x=1;x<w-1;x++){var j=y*w+x,v=4*G[j]-G[j-1]-G[j+1]-G[j-w]-G[j+w];lm+=v;lv+=v*v;cnt++}lm/=cnt;var vr=lv/cnt-lm*lm;if(vr<35)q.push('الصورة غير واضحة (مهزوزة أو بعيدة).')}catch(e){}
  if(it.mask){var m=it.mask,e=0,mw=m.w,mh=m.h;function col(x){for(var y=0;y<mh;y+=3)if(m.a[y*mw+x]>160)return 1;return 0}function row(y){for(var x=0;x<mw;x+=3)if(m.a[y*mw+x]>160)return 1;return 0}
    e=col(1)+col(mw-2)+row(1);if(e>=1)q.push('جزء من المنتج ملاصق لحافة الصورة وقد يكون مقصوصًا.')}
  it.q=q}
function paintQ(){var b=W&&W.querySelector('#e276q'),it=ST&&ST.items[ST.cur];if(!b)return;if(!it||!it.q||!it.q.length){b.hidden=true;return}
  b.hidden=false;b.innerHTML='⚠️ '+it.q.map(esc).join(' ')+'<br>💡 صوّر المنتج قرب نافذة بضوء النهار، على سطح بسيط، واترك مسافة حوله.'}
/* مزامنة الأزرار مع الإعدادات بعد تطبيق قالب */
function syncUI(){var m={'#e276bg [data-bg]':['data-bg','bg'],'#e276shc [data-sh]':['data-sh','sh'],'#e276scn [data-scn]':['data-scn','scene'],'#e276fx [data-fx]':['data-fx','fx'],'#e276tp [data-tp]':['data-tp','tp'],'#e276bd [data-bd]':['data-bd','badge']};
  Object.keys(m).forEach(function(sel){W.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',String(x.getAttribute(m[sel][0])===String(P[m[sel][1]])))})});
  paintKeep();var lt=W.querySelector('#e276lt');if(lt)lt.checked=!!P.light;var en=W.querySelector('#e276en');if(en)en.checked=!!P.enhance;var o=W.querySelector('#e276offr');if(o)o.hidden=P.badge!=='sale'}
function renderAll(){if(ST&&ST.spin){var c0=ST.items[ST.cur];if(c0&&c0.mask)render(c0);show();spinPreview();return}if(ST.items.length<=8){ST.items.forEach(function(it){if(it.mask)render(it)});show();paintStrip();return}
  /* صور كثيرة: نرسم الحالية فورًا، والمصغّرات بالتدريج حتى لا يثقل الجهاز */
  var cu=ST.items[ST.cur];if(cu&&cu.mask)render(cu);show();clearTimeout(renderAll.t);var i=0;
  (function next(){if(!ST)return;var it=ST.items[i++];if(!it){paintStrip();return}if(it!==cu&&it.mask){render(it);it.thumb=it.out.toDataURL('image/jpeg',.5);it.out=null}renderAll.t=setTimeout(next,30)})()}
function show(){var cv=W&&W.querySelector('#e276cv'),it=ST&&ST.items[ST.cur];if(!cv||!it)return;var g=cv.getContext('2d');g.clearRect(0,0,1080,1080);var st=W.querySelector('#e276st');
  if(ST.brush||ST.cmp||!it.out){if(window.EMDFx)EMDFx.preview(st,null)}
  if(ST.brush){drawBrushView(g,it);return}
  if(ST.cmp||!it.out){var s=it.src,k=Math.min(1080/s.width,1080/s.height);g.fillStyle='#fff';g.fillRect(0,0,1080,1080);g.drawImage(s,(1080-s.width*k)/2,(1080-s.height*k)/2,s.width*k,s.height*k);return}
  g.drawImage(it.out,0,0);
  /* معاينة الحركة: نفس محرك صفحة المتجر */
  var f=fxOf(it);if(window.EMDFx){if(!f){EMDFx.preview(st,null);return}
    if(!it._fxU||it._fxK!==it.out){it._fxK=it.out;it._fxU=[it.out.toDataURL('image/jpeg',.85),it.out._cut.toDataURL('image/png')]}
    EMDFx.preview(st,{base:it._fxU[0],c:it._fxU[1],fx:f.fx,b:f.b,s:f.s});var L=st.querySelector('.emdfx');if(L)st.insertBefore(L,st.querySelector('.busy'))}}

/* التصحيح اليدوي: الأصل مع تظليل أحمر على ما سيُحذف */
function brushT(it){var s=it.src,k=Math.min(1080/s.width,1080/s.height);return {k:k,ox:(1080-s.width*k)/2,oy:(1080-s.height*k)/2}}
function drawBrushView(g,it){var s=it.src,T=brushT(it);g.fillStyle='#fff';g.fillRect(0,0,1080,1080);g.drawImage(s,T.ox,T.oy,s.width*T.k,s.height*T.k);
  var m=it.mask,c=X().canvas(m.w,m.h),cg=c.getContext('2d'),D=cg.createImageData(m.w,m.h);for(var i=0;i<m.w*m.h;i++){D.data[i*4]=230;D.data[i*4+1]=40;D.data[i*4+2]=60;D.data[i*4+3]=Math.round((255-m.a[i])*0.55)}
  cg.putImageData(D,0,0);g.drawImage(c,T.ox,T.oy,m.w*T.k,m.h*T.k)}
function dab(it,px,py,r,add){var m=it.mask,T=brushT(it),cx=(px-T.ox)/T.k,cy=(py-T.oy)/T.k,R=r/T.k,x0=Math.max(0,Math.floor(cx-R)),x1=Math.min(m.w-1,Math.ceil(cx+R)),y0=Math.max(0,Math.floor(cy-R)),y1=Math.min(m.h-1,Math.ceil(cy+R));
  for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){var d=Math.hypot(x-cx,y-cy);if(d>R)continue;var f=Math.min(1,(R-d)/(R*0.25)),i=y*m.w+x,v=add?255:0;m.a[i]=Math.round(m.a[i]+(v-m.a[i])*f)}}

function bind(){
  W.addEventListener('click',function(e){var t=e.target,b;
    if(t===W||t.closest('[data-x]')){close();return}
    if(b=t.closest('[data-bg]')){P.bg=b.getAttribute('data-bg');P.tp='';press('#e276tp [data-tp]',null);savePref();press('#e276bg [data-bg]',b);renderAll();return}
    if(b=t.closest('[data-sh]')){P.sh=b.getAttribute('data-sh');P.tp='';press('#e276tp [data-tp]',null);savePref();press('#e276shc [data-sh]',b);renderAll();return}
    if(b=t.closest('[data-scn]')){P.scene=b.getAttribute('data-scn');P.tp='';press('#e276tp [data-tp]',null);savePref();press('#e276scn [data-scn]',b);renderAll();return}
    if(b=t.closest('[data-fx]')){P.fx=b.getAttribute('data-fx');P.tp='';press('#e276tp [data-tp]',null);savePref();press('#e276fx [data-fx]',b);show();return}
    if(b=t.closest('[data-c]')){P.color=b.getAttribute('data-c');if(P.bg!=='grad'&&P.bg!=='color')P.bg='grad';savePref();paintKeep();renderAll();return}
    if(b=t.closest('[data-it]')){var pv=ST.items[ST.cur];if(ST.items.length>8&&pv&&pv.out){pv.thumb=pv.out.toDataURL('image/jpeg',.5);pv.out=null}ST.cur=+b.getAttribute('data-it');var cu=ST.items[ST.cur];if(cu&&cu.mask&&!cu.out)render(cu);paintStrip();show();paintQ();return}
    if(b=t.closest('[data-tp]')){var tp=TPL.filter(function(x){return x.k===b.getAttribute('data-tp')})[0];if(!tp)return;P.tp=tp.k;P.bg=tp.bg;P.color=tplColor(tp);P.sh=tp.sh;P.scene=tp.scene;P.light=tp.light;P.fx=tp.fx;P.enhance=true;savePref();syncUI();renderAll();return}
    if(b=t.closest('[data-bd]')){P.badge=b.getAttribute('data-bd');savePref();syncUI();renderAll();return}
    if(b=t.closest('[data-so]')){social(b.getAttribute('data-so'));return}
    if(t.closest('[data-grp]')){makeGroup();return}
    if(t.closest('[data-grpx]')){ST.items=ST.items.filter(function(i){return !i.isGroup});ST.cur=0;paintStrip();show();okBtn();paintGroupBtn();return}
    if(b=t.closest('[data-br]')){var on=b.getAttribute('data-br')==='on';var it=ST.items[ST.cur];if(on&&(!it||!it.mask))return;ST.brush=on?{add:true}:null;W.querySelector('#e276brw').hidden=!on;if(!on)render(it);else W.querySelector('.bd').scrollTop=0;show();paintStrip();return}
    if(b=t.closest('[data-bm]')){if(ST.brush)ST.brush.add=b.getAttribute('data-bm')==='add';press('#e276brw [data-bm]',b);return}
    if(t.closest('[data-hq]')){if(ST.busy)return;P.hq=!P.hq;savePref();t.closest('[data-hq]').setAttribute('aria-pressed',String(P.hq));ST.items.forEach(function(it){it.mask=null;it.out=null});ST.brush=null;W.querySelector('#e276brw').hidden=true;busy('…',0);process(0);return}
    if(t.closest('#e276ok')){finish();return}});
  W.addEventListener('input',function(e){var t=e.target;
    if(t.id==='e276cc'){P.color=t.value;if(P.bg!=='grad'&&P.bg!=='color')P.bg='color';savePref();paintKeep();renderAll()}
    if(t.id==='e276pd'){P.pad=28-(+t.value);savePref();renderAll()}
    if(t.id==='e276off'){P.off=t.value;savePref();clearTimeout(bind.to);bind.to=setTimeout(renderAll,250)}
    if(t.id==='e276nm')ST.name=t.value;if(t.id==='e276pr')ST.price=t.value});
  W.addEventListener('change',function(e){var t=e.target;if(t.id==='e276lt'){P.light=t.checked;savePref();renderAll()}if(t.id==='e276en'){P.enhance=t.checked;savePref();renderAll()}if(t.id==='e276wm'){P.wm=t.checked;savePref();if(P.wm&&!ST.logo)toast('أضف شعار متجرك من «الهوية» أولًا');renderAll()}});
  var cmp=W.querySelector('#e276cmp');function cm(v){return function(e){e.preventDefault();ST.cmp=v;show()}}
  cmp.addEventListener('pointerdown',cm(true));['pointerup','pointerleave','pointercancel'].forEach(function(k){cmp.addEventListener(k,cm(false))});
  var st=W.querySelector('#e276st'),down=false;
  function pt(e){var r=st.getBoundingClientRect();return [(e.clientX-r.left)/r.width*1080,(e.clientY-r.top)/r.height*1080]}
  st.addEventListener('pointerdown',function(e){if(!ST.brush||e.target.closest('.cmp'))return;down=true;st.setPointerCapture&&st.setPointerCapture(e.pointerId);paintAt(e)});
  st.addEventListener('pointermove',function(e){if(down)paintAt(e)});
  ['pointerup','pointercancel'].forEach(function(k){st.addEventListener(k,function(){down=false})});
  function paintAt(e){var it=ST.items[ST.cur];if(!it||!it.mask)return;var p=pt(e),r=+(W.querySelector('#e276bs').value||34);dab(it,p[0],p[1],r,ST.brush.add);if(!paintAt.f){paintAt.f=requestAnimationFrame(function(){paintAt.f=0;show()})}}
}
function toast(t){var b=W&&W.querySelector('#e276q');if(!b)return;b.hidden=false;b.textContent=t;setTimeout(paintQ,3500)}
function press(sel,b){W.querySelectorAll(sel).forEach(function(x){x.setAttribute('aria-pressed',String(x===b))})}
function paintKeep(){W.querySelectorAll('#e276bg [data-bg]').forEach(function(x){x.setAttribute('aria-pressed',String(x.getAttribute('data-bg')===P.bg))});
  W.querySelectorAll('#e276sw [data-c]').forEach(function(x){x.setAttribute('aria-pressed',String(x.getAttribute('data-c').toLowerCase()===String(P.color).toLowerCase()))});var cc=W.querySelector('#e276cc');if(cc&&cc.value!==P.color)cc.value=P.color}

function finish(){if(ST.spin){finishSpin();return}var L=ST.items.filter(function(i){return i.mask});if(L.some(function(i){return i.isGroup}))L=L.filter(function(i){return i.isGroup});if(!L.length)return;if(ST.brush){ST.brush=null;L.forEach(render)}
  /* كل صورة: نص بيانات، أو كائن {d, fx:{fx,b,s,cut}} إن اختار التاجر حركة */
  var png=P.bg==='none',out=L.map(function(it){if(!it.out)render(it);var d=it.out.toDataURL(png?'image/png':'image/jpeg',.9),f=fxOf(it),r;if(!f)r=d;else{f.cut=it.out._cut.toDataURL('image/png');r={d:d,fx:f}}
    if(ST.items.length>8&&it!==ST.items[ST.cur])it.out=null;if(it.meta){if(typeof r==='string')r={d:r};r.meta=it.meta}return r}),cb=ST.done;close();if(cb)cb(out)}
function close(){if(ST&&ST.spinT)STOPEV(ST.spinT);if(W){W.remove();W=null}ST=null}
/* أداة: تحويل صورة بيانات إلى ملف لمسار الرفع المعتاد */
function toFile(d,i){var m=/^data:([^;]+);base64,(.*)$/.exec(d),b=atob(m[2]),a=new Uint8Array(b.length);for(var j=0;j<b.length;j++)a[j]=b.charCodeAt(j);return new File([a],'studio-'+(i||0)+(m[1]==='image/png'?'.png':'.jpg'),{type:m[1]})}
/* ===== تكوين مجموعة: 2–4 منتجات في صورة واحدة (طقم/باقة) ===== */
function makeGroup(){var L=ST.items.filter(function(i){return i.mask&&!i.isGroup});if(L.length<2)return;
  var parts=L.map(function(it){var c=X().cutout(it.src,it.mask),b=X().bbox(c);return {c:c,b:b}}),n=parts.length,mid=(n-1)/2,Ht=900,ov=0.14;
  parts.forEach(function(p,i){var big=Math.abs(i-mid)<0.6;p.k=Ht*(big?1:0.82)/p.b.h;p.w=p.b.w*p.k;p.h=p.b.h*p.k});
  var tw=parts.reduce(function(a,p){return a+p.w},0)-parts.slice(1).reduce(function(a,p){return a+p.w*ov},0),Wc=Math.ceil(tw)+40,Hc=Ht+40,c=X().canvas(Wc,Hc),g=c.getContext('2d');
  var xs=[],x=20;parts.forEach(function(p,i){xs.push(x);x+=p.w*(1-ov)});
  /* الأطراف أولًا ثم الوسط في الأمام */
  var order=parts.map(function(p,i){return i}).sort(function(a,b){return Math.abs(b-mid)-Math.abs(a-mid)});
  order.forEach(function(i){var p=parts[i];g.drawImage(p.c,p.b.x,p.b.y,p.b.w,p.b.h,xs[i],20+Ht-p.h,p.w,p.h)});
  var d=g.getImageData(0,0,Wc,Hc).data,A=new Uint8ClampedArray(Wc*Hc);for(var j=0;j<Wc*Hc;j++)A[j]=d[j*4+3];
  var it=item(c,null);it.mask={w:Wc,h:Hc,a:A};it.isGroup=true;ST.items=ST.items.filter(function(i){return !i.isGroup});ST.items.push(it);ST.cur=ST.items.length-1;render(it);paintStrip();show();okBtn();paintGroupBtn()}
function paintGroupBtn(){var b=W&&W.querySelector('#e276grp');if(!b)return;if(ST.spin){b.hidden=false;b.textContent='🔄 عرض 360°: '+ST.items.filter(function(i){return i.mask}).length+' لقطات، بالترتيب الذي صوّرتها به';return}var n=ST.items.filter(function(i){return i.mask&&!i.isGroup}).length,has=ST.items.some(function(i){return i.isGroup});
  b.hidden=!(n>=2&&n<=4);b.innerHTML=has?'🧩 صورة المجموعة جاهزة، وتُحفظ وحدها. <u data-grpx>إلغاء المجموعة</u>':'<button type="button" data-grp>🧩 اجمعها في صورة واحدة (طقم أو باقة)</button>'}
/* ===== عرض 360°: كل اللقطات بنفس الإعدادات في شريط واحد ===== */
function finishSpin(){var L=ST.items.filter(function(i){return i.mask});if(L.length<2){toast('اختر لقطتين على الأقل');return}
  var n=L.length,fs=n>16?360:(n>10?420:480),c=X().canvas(fs*n,fs),g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
  L.forEach(function(it,i){var o=X().compose(it.src,it.mask,opts());decorate(o);g.drawImage(o,i*fs,0,fs,fs)});
  var q=0.84,d=c.toDataURL('image/jpeg',q);while(d.length*0.75>400000&&q>0.4){q-=0.08;d=c.toDataURL('image/jpeg',q)}
  var cb=ST.done;close();if(cb)cb([{d:d,spin:n,w:c.width}])}
function spinPreview(){if(!ST||!ST.spin)return;var L=ST.items.filter(function(i){return i.mask});if(L.length<2)return;var cv=W.querySelector('#e276cv'),g=cv.getContext('2d'),i=0;
  STOPEV(ST.spinT);ST.spinT=EVERY(function(){if(!ST||!W||ST.cmp||ST.brush){return}var it=L[i++%L.length];if(!it.out)render(it);g.drawImage(it.out,0,0,1080,1080);if(L.length>8)it.out=null},Math.max(120,4500/L.length))}
/* ===== السوشال ميديا: منشور، ستوري، وفيديو قصير بالحركة ===== */
function cur(){var it=ST&&ST.items[ST.cur];if(it&&it.mask&&!it.out)render(it);return it&&it.out?it:null}
function avgColor(c){var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,8).data,r=0,gg=0,b=0,n=0;for(var i=0;i<d.length;i+=16){r+=d[i];gg+=d[i+1];b+=d[i+2];n++}return [r/n|0,gg/n|0,b/n|0]}
function isDark(c){return c[0]*.3+c[1]*.59+c[2]*.11<140}
/* الحركة مرسومة على لوحة (للفيديو) — نفس فكرة حركة المتجر */
function fxFrame(g,it,x,y,S,t,fx){var o=it.out,cut=o._cut,b=o._box.map(function(n){return n/1000*S}),T=5,p=t/T,dark=o._dark;
  var z=fx==='cine'?1+0.07*(0.5-0.5*Math.cos(Math.PI*p)):1;g.save();g.beginPath();g.rect(x,y,S,S);g.clip();g.translate(x+S/2,y+S*0.6);g.scale(z,z);g.translate(-S/2,-S*0.6);
  g.drawImage(o,0,0,S,S);
  if(fx==='cine'||fx==='smoke'){for(var i=0;i<6;i++){var ph=((p*1.6+i/6)%1),sx=b[0]+b[2]*(0.1+0.8*((i*0.37)%1))+ph*S*0.06,sy=b[1]+b[3]*(1.02-ph*1.1),r=S*(0.08+0.12*ph),a=Math.sin(Math.PI*ph)*0.55;
    var gr=g.createRadialGradient(sx,sy,0,sx,sy,r);gr.addColorStop(0,dark?'rgba(255,255,255,'+a+')':'rgba(70,70,80,'+(a*0.5)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.save();g.translate(sx,sy);g.scale(1.4,0.8);g.translate(-sx,-sy);g.beginPath();g.arc(sx,sy,r,0,Math.PI*2);g.fill();g.restore()}}
  g.drawImage(cut,b[0],b[1],b[2],b[3]);
  if(fx==='cine'||fx==='orbit'||fx==='sweep'){var lc=X().canvas(Math.max(1,b[2]),Math.max(1,b[3])),lg=lc.getContext('2d'),w=lc.width,h=lc.height;
    if(fx==='sweep'){var sx2=-w*0.7+w*2.4*Math.min(1,(p*2)%1.25),sg=lg.createLinearGradient(sx2-w*0.3,0,sx2+w*0.3,h*0.4);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(0.5,'rgba(255,255,255,.95)');sg.addColorStop(1,'rgba(255,255,255,0)');lg.fillStyle=sg;lg.fillRect(0,0,w,h)}
    else{var an=p*Math.PI*2*(fx==='cine'?0.75:1),cx=w/2+Math.cos(an-Math.PI/2)*w*0.45,cy=h/2+Math.sin(an-Math.PI/2)*h*0.45,R=Math.max(w,h)*0.55;
      var hg=lg.createRadialGradient(cx,cy,0,cx,cy,R);hg.addColorStop(0,'rgba(255,255,255,.95)');hg.addColorStop(1,'rgba(255,255,255,0)');lg.fillStyle=hg;lg.fillRect(0,0,w,h);
      var dx=w-cx,dy=h-cy,dg=lg.createRadialGradient(dx,dy,0,dx,dy,R);dg.addColorStop(0,'rgba(0,0,0,.6)');dg.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=dg;lg.fillRect(0,0,w,h)}
    lg.globalCompositeOperation='destination-in';lg.drawImage(cut,0,0,w,h);g.save();g.globalCompositeOperation='soft-light';g.drawImage(lc,b[0],b[1]);g.restore()}
  if(fx==='cine'||fx==='spark'){for(var k=0;k<7;k++){var q=(p*1.5+k*0.143)%1,a2=Math.sin(Math.PI*q),px=b[0]+b[2]*((k*0.61+0.13)%1),py=b[1]+b[3]*0.8*((k*0.37+0.21)%1),rs=S*0.022*a2;
    if(a2<0.05)continue;g.save();g.translate(px,py);g.rotate(q*Math.PI/2);g.fillStyle='rgba(255,255,255,'+a2+')';g.beginPath();for(var m=0;m<8;m++){var rr2=m%2?rs*0.22:rs;g.lineTo(Math.cos(m*Math.PI/4)*rr2,Math.sin(m*Math.PI/4)*rr2)}g.closePath();g.fill();g.restore()}}
  g.restore()}
function wrapText(g,t,maxW){var w=String(t).split(/\s+/),L=[],line='';w.forEach(function(x){var tt=line?line+' '+x:x;if(g.measureText(tt).width>maxW&&line){L.push(line);line=x}else line=tt});if(line)L.push(line);return L.slice(0,2)}
/* يرسم إطارًا واحدًا: kind=post|story، t=الزمن بالثواني أو null لصورة ثابتة */
function frame(g,kind,Wd,Hd,it,t){var o=it.out,bc=avgColor(o),dk=isDark(bc),ink=dk?'#fff':'#0a1430',sub=dk?'rgba(255,255,255,.75)':'#475569',fx=P.fx==='none'?'cine':P.fx,sc=Wd/1080;
  g.fillStyle='rgb('+bc.join(',')+')';g.fillRect(0,0,Wd,Hd);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
  var nm=(ST.name||'').trim(),pr=(ST.price||'').trim(),link=ST.link?ST.link.replace(/^https?:\/\//,''):'';
  if(kind==='story'){var top=Hd*0.12,S=Wd;
    if(ST.logo){var d=96*sc;g.save();g.beginPath();g.arc(Wd/2,top*0.55,d/2,0,Math.PI*2);g.fillStyle='#fff';g.fill();g.clip();var L=ST.logo,k=Math.min(d/L.width,d/L.height)*0.86;g.drawImage(L,Wd/2-L.width*k/2,top*0.55-L.height*k/2,L.width*k,L.height*k);g.restore()}
    else if(ST.store){g.fillStyle=ink;g.font='800 '+Math.round(44*sc)+'px '+FONT;g.fillText(ST.store,Wd/2,top*0.55)}
    if(t==null)g.drawImage(o,0,top,S,S);else fxFrame(g,it,0,top,S,t,fx);
    var bcs='rgb('+bc.join(',')+')',bct='rgba('+bc.join(',')+',0)',f1=g.createLinearGradient(0,top,0,top+S*0.1);f1.addColorStop(0,bcs);f1.addColorStop(1,bct);g.fillStyle=f1;g.fillRect(0,top,S,S*0.1);
    var f2=g.createLinearGradient(0,top+S*0.86,0,top+S);f2.addColorStop(0,bct);f2.addColorStop(1,bcs);g.fillStyle=f2;g.fillRect(0,top+S*0.86,S,S*0.14+1);
    var y=top+S+70*sc;if(nm){g.fillStyle=ink;g.font='800 '+Math.round(64*sc)+'px '+FONT;wrapText(g,nm,Wd*0.86).forEach(function(l){g.fillText(l,Wd/2,y);y+=82*sc})}
    if(pr){g.font='800 '+Math.round(54*sc)+'px '+FONT;var pt=toAr(pr)+' '+ST.cur$,pw=g.measureText(pt).width+70*sc,ph=92*sc;y+=20*sc;g.fillStyle='#c9a227';rr(g,Wd/2-pw/2,y-ph/2,pw,ph,ph/2);g.fill();g.fillStyle='#0a1430';g.fillText(pt,Wd/2,y+3*sc);y+=ph}
    g.fillStyle=ink;g.font='800 '+Math.round(46*sc)+'px '+FONT;g.fillText('🛒 اطلب الآن',Wd/2,Hd-150*sc);if(link){g.fillStyle=sub;g.font='600 '+Math.round(30*sc)+'px '+FONT;g.direction='ltr';g.fillText(link,Wd/2,Hd-90*sc);g.direction='rtl'}}
  else{if(t==null)g.drawImage(o,0,0,Wd,Wd);else fxFrame(g,it,0,0,Wd,t,fx);
    if(nm||pr){var gh=Hd*0.26,gg=g.createLinearGradient(0,Hd-gh,0,Hd);gg.addColorStop(0,'rgba(10,20,48,0)');gg.addColorStop(1,'rgba(10,20,48,.82)');g.fillStyle=gg;g.fillRect(0,Hd-gh,Wd,gh);
      g.fillStyle='#fff';g.font='800 '+Math.round(54*sc)+'px '+FONT;if(nm)g.fillText(wrapText(g,nm,Wd*0.8)[0],Wd/2,Hd-(pr?150:80)*sc);
      if(pr){g.font='800 '+Math.round(46*sc)+'px '+FONT;var pt2=toAr(pr)+' '+ST.cur$,pw2=g.measureText(pt2).width+56*sc,ph2=78*sc;g.fillStyle='#c9a227';rr(g,Wd/2-pw2/2,Hd-70*sc-ph2/2,pw2,ph2,ph2/2);g.fill();g.fillStyle='#0a1430';g.fillText(pt2,Wd/2,Hd-68*sc)}}}}
function fname(ext){var n=(ST.name||'product').trim().replace(/[\\\/:*?"<>|#]+/g,'').replace(/\s+/g,'-').slice(0,40)||'product';return n+'-'+Date.now().toString(36)+'.'+ext}
function shareBlob(bl,name){var f;try{f=new File([bl],name,{type:bl.type})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]}))return navigator.share({files:[f]}).catch(function(e){if(e&&e.name!=='AbortError')dl(bl,name)});dl(bl,name)}
function dl(bl,name){var u=URL.createObjectURL(bl),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
function social(kind){var it=cur();if(!it){toast('انتظر حتى تجهز الصورة');return}
  var story=/story/.test(kind),vid=kind.charAt(0)==='v',Wd=vid?720:1080,Hd=story?Math.round(Wd*16/9):Wd,c=X().canvas(Wd,Hd),g=c.getContext('2d');
  if(!vid){frame(g,story?'story':'post',Wd,Hd,it,null);c.toBlob(function(b){if(b)shareBlob(b,fname('jpg'))},'image/jpeg',.92);return}
  if(!window.MediaRecorder||!c.captureStream){toast('جهازك لا يدعم إنشاء الفيديو. جرّب Chrome أو Safari محدّثًا.');return}
  var types=['video/mp4;codecs=avc1.42E01E','video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'],mt=types.filter(function(x){try{return MediaRecorder.isTypeSupported(x)}catch(e){return false}})[0]||'';
  var st=c.captureStream(30),rec,ch=[];try{rec=new MediaRecorder(st,mt?{mimeType:mt,videoBitsPerSecond:5000000}:{})}catch(e){toast('تعذّر إنشاء الفيديو على هذا الجهاز.');return}
  rec.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
  rec.onstop=function(){busy(null);var ty=(rec.mimeType||mt||'video/webm').split(';')[0],bl=new Blob(ch,{type:ty});if(!bl.size){toast('تعذّر إنشاء الفيديو.');return}shareBlob(bl,fname(/mp4/.test(ty)?'mp4':'webm'))};
  frame(g,story?'story':'post',Wd,Hd,it,0);rec.start(250);var t0=performance.now(),D=5;busy('🎥 جارٍ تجهيز الفيديو…',0);
  (function tick(){if(!ST){try{rec.stop()}catch(e){}return}var t=(performance.now()-t0)/1000;if(t>=D){frame(g,story?'story':'post',Wd,Hd,it,D);setTimeout(function(){rec.stop()},120);return}
    frame(g,story?'story':'post',Wd,Hd,it,t);busy('🎥 جارٍ تجهيز الفيديو… '+Math.round(t/D*100)+'٪',t/D);requestAnimationFrame(tick)})()}
/* ===== دليل تصوير 360°: لقطة لقطة مع رسم يوضّح مكان الكاميرا ===== */
var SHOTS=[{n:'الأمام',a:0},{n:'الأمام من اليمين',a:45},{n:'اليمين',a:90},{n:'الخلف من اليمين',a:135},{n:'الخلف',a:180},{n:'الخلف من اليسار',a:225},{n:'اليسار',a:270},{n:'الأمام من اليسار',a:315},
  {n:'من الأعلى',x:'top'},{n:'من الأسفل',x:'bottom'}];
var GCSS='#e276g{position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,48,.72);display:flex;align-items:flex-end;justify-content:center;direction:rtl}'+
'#e276g .sh{background:#fff;color:#0f172a;width:min(560px,100%);height:100%;max-height:100%;display:flex;flex-direction:column;overflow:hidden}'+
'@media(min-width:700px){#e276g{align-items:center;padding:16px}#e276g .sh{height:auto;max-height:96vh;border-radius:22px}}'+
'#e276g .hd{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#0a1430;color:#f3e7c4}#e276g .hd b{font-size:16px}#e276g .hd small{display:block;font-size:11.5px;color:#cbd5e1}'+
'#e276g .hd button{border:0;background:rgba(255,255,255,.12);color:#fff;width:38px;height:38px;border-radius:12px;font-size:20px;cursor:pointer}'+
'#e276g .bd{flex:1;overflow:auto;padding:12px 14px}#e276g svg{display:block;width:min(100%,330px);margin:0 auto}'+
'#e276g .now{text-align:center;font-weight:800;font-size:17px;color:#0a1430;margin:6px 0 2px}#e276g .how{text-align:center;font-size:13px;color:#475569;line-height:1.7;margin:0 0 8px}'+
'#e276g .cap{display:block;width:100%;border:0;border-radius:16px;padding:14px;font:inherit;font-weight:800;font-size:16px;background:#c9a227;color:#0a1430;cursor:pointer;min-height:52px}'+
'#e276g .row2{display:flex;gap:8px;margin-top:8px}#e276g .row2 .gal{flex:1;text-align:center;border:1.5px solid #cbd5e1;background:#fff;border-radius:12px;padding:10px;font-weight:700;font-size:13px;cursor:pointer}#e276g .row2 button{flex:1;border:1.5px solid #cbd5e1;background:#fff;border-radius:12px;padding:10px;font:inherit;font-weight:700;font-size:13px;cursor:pointer}'+
'#e276g .slots{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:12px 0}'+
'#e276g .slots button{position:relative;aspect-ratio:1;border-radius:10px;border:2px dashed #cbd5e1;background:#f8fafc;padding:0;overflow:hidden;cursor:pointer;font:inherit;font-size:10px;color:#64748b;line-height:1.3}'+
'#e276g .slots button[data-cur=true]{border:2px solid #c9a227;background:#fffaf0}#e276g .slots img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'+
'#e276g .slots i{position:absolute;bottom:2px;left:2px;right:2px;background:rgba(10,20,48,.75);color:#fff;border-radius:6px;font-style:normal;font-size:9.5px;padding:1px 2px}'+
'#e276g .slots .op{border-style:dotted}'+
'#e276g details{border:1px solid #e2e8f0;border-radius:12px;padding:0 10px;margin-top:6px}#e276g summary{cursor:pointer;padding:10px 0;font-weight:700;font-size:13.5px}'+
'#e276g ul{margin:0 0 10px;padding-inline-start:18px;font-size:13px;line-height:1.9;color:#334155}'+
'#e276g .ft{display:grid;grid-template-columns:1fr 2fr;gap:8px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid #e2e8f0}'+
'#e276g .ft button{border:0;border-radius:14px;padding:12px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:48px}#e276g .ft .no{background:#f1f5f9}#e276g .ft .ok{background:#0a1430;color:#f3e7c4}#e276g .ft .ok:disabled{opacity:.45}';
/* رسم من الأعلى: المنتج في الوسط والكاميرات حوله، أو رسم جانبي للقطة من الأعلى/الأسفل */
function gSvg(i,F){var sh=SHOTS[i]||SHOTS[0],h='<svg viewBox="0 0 320 270" role="img" aria-label="مكان الكاميرا: '+sh.n+'">';
  if(sh.x){var up=sh.x==='top';h+='<text x="160" y="18" text-anchor="middle" font-size="12" fill="#64748b">منظر من الجانب</text>'+
    '<line x1="40" y1="200" x2="280" y2="200" stroke="#cbd5e1" stroke-width="3"/><rect x="125" y="'+(up?120:110)+'" width="70" height="'+(up?80:70)+'" rx="10" fill="#e2e8f0" stroke="#0a1430" stroke-width="2"/><text x="160" y="'+(up?165:150)+'" text-anchor="middle" font-size="13" font-weight="700" fill="#0a1430">المنتج</text>';
    if(up)h+='<g transform="translate(160 52)"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="#c9a227"/><circle r="8" fill="#0a1430"/></g><path d="M160 70 L160 112" stroke="#c9a227" stroke-width="3" stroke-dasharray="5 4" marker-end="url(#ar)"/>';
    else h+='<rect x="125" y="180" width="70" height="20" fill="#fff" opacity=".9"/><text x="160" y="235" text-anchor="middle" font-size="12" fill="#475569">اقلب المنتج بلطف، أو صوّره مرفوعًا</text><g transform="translate(160 215)"><rect x="-22" y="-12" width="44" height="24" rx="6" fill="#c9a227"/><circle r="7" fill="#0a1430"/></g>';
    return h+'<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#c9a227"/></marker></defs></svg>'}
  h+='<text x="160" y="16" text-anchor="middle" font-size="12" fill="#64748b">منظر من الأعلى · نفس المسافة ونفس الارتفاع</text><circle cx="160" cy="145" r="92" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6 6"/>'+
    '<rect x="135" y="120" width="50" height="50" rx="8" fill="#e2e8f0" stroke="#0a1430" stroke-width="2"/><text x="160" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#0a1430">المنتج</text>'+
    '<text x="160" y="196" text-anchor="middle" font-size="10" fill="#0a1430">▲ الأمام</text>';
  for(var k=0;k<8;k++){var A=SHOTS[k].a*Math.PI/180,x=160+Math.sin(A)*92,y=145+Math.cos(A)*92,cur=k===i,done=F&&F[k];
    h+='<g transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+(SHOTS[k].a)+')"><rect x="-14" y="-10" width="28" height="20" rx="5" fill="'+(cur?'#c9a227':(done?'#16a34a':'#94a3b8'))+'"/><circle r="5.5" fill="#0a1430"/></g>'+
      '<text x="'+(160+Math.sin(A)*118).toFixed(1)+'" y="'+(149+Math.cos(A)*114).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="800" fill="'+(cur?'#b45309':'#334155')+'">'+(done?'✓':toAr(k+1))+'</text>'}
  return h+'</svg>'}
function guide(o){o=o||{};var F=[],cur=0,G=document.createElement('div');G.id='e276g';G.setAttribute('role','dialog');G.setAttribute('aria-modal','true');
  if(!document.getElementById('e276gcss')){var st=document.createElement('style');st.id='e276gcss';st.textContent=GCSS;document.head.appendChild(st)}
  document.body.appendChild(G);
  function how(i){var s=SHOTS[i];if(s.x==='top')return 'ارفع الجوال فوق المنتج ووجّهه إلى الأسفل (اختيارية)';if(s.x==='bottom')return 'صوّر قاعدة المنتج من الأسفل (اختيارية)';
    return i===0?'قف أمام المنتج، والجوال بمستوى منتصفه، والمنتج في وسط الشاشة':'تحرّك حول المنتج ثُمن دورة إلى يمينك، بنفس المسافة والارتفاع، ولا تحرّك المنتج'}
  function paintG(){var n=F.slice(0,8).filter(Boolean).length,s=SHOTS[cur];
    G.innerHTML='<div class="sh"><div class="hd"><div><b>🔄 تصوير 360°</b><small>'+esc(o.title||'')+'</small></div><button type="button" data-gx aria-label="إغلاق">×</button></div><div class="bd">'+gSvg(cur,F)+
    '<p class="now">اللقطة '+toAr(cur+1)+': '+esc(s.n)+'</p><p class="how">'+esc(how(cur))+'</p>'+
    '<label class="cap" role="button">📷 صوّر '+esc(s.n)+'<input type="file" accept="image/*" capture="environment" data-gcap hidden></label>'+
    '<div class="row2"><label class="gal" role="button">🖼️ من المعرض<input type="file" accept="image/*" data-gone hidden></label>'+(cur>=8?'<button type="button" data-gskip>تخطَّ</button>':'')+'</div>'+
    '<div class="slots">'+SHOTS.map(function(x,i){return '<button type="button" data-gi="'+i+'" data-cur="'+(i===cur)+'" class="'+(x.x?'op':'')+'" aria-label="'+esc(x.n)+'">'+(F[i]?'<img alt="" src="'+F[i]._u+'">':'<span style="display:block;padding:4px">'+toAr(i+1)+'<br>'+esc(x.n)+'</span>')+(F[i]?'<i>'+esc(x.n)+'</i>':'')+'</button>'}).join('')+'</div>'+
    '<details'+(n?'':' open')+'><summary>💡 نصائح لعرض 360° احترافي</summary><ul>'+
    '<li>ضع المنتج على سطح ثابت وخلفية بسيطة، ولا تحرّكه طوال التصوير. أنت من يدور حوله.</li>'+
    '<li>أو ضعه على طبق دوّار، وأدِر الطبق ثُمن دورة بين كل لقطة والجوال ثابت.</li>'+
    '<li>حافظ على <b>نفس المسافة</b> و<b>نفس الارتفاع</b> في كل اللقطات الثماني، والمنتج في وسط الشاشة.</li>'+
    '<li>ضوء ثابت من نافذة أو مصباح، بلا فلاش، وبلا ظل يدك على المنتج.</li>'+
    '<li>لقطتا «من الأعلى» و«من الأسفل» اختياريتان، وتُضافان صورتين عاديتين للمنتج لأن الدوران أفقي فقط.</li></ul></details>'+
    '<details><summary>🖼️ عندي صور جاهزة</summary><p class="how" style="text-align:start">اختر 8 لقطات أو أكثر حول المنتج بالترتيب (من الأمام ثم باتجاه اليمين).</p><label class="cap" style="background:#f1f5f9;font-size:14px" role="button">اختيار الصور بالترتيب<input type="file" accept="image/*" multiple data-gmany hidden></label></details>'+
    '</div><div class="ft"><button type="button" class="no" data-gx>إلغاء</button><button type="button" class="ok" data-gok'+(n>=4?'':' disabled')+'>✓ ابدأ ('+toAr(n)+' من ٨)</button></div></div>'}
  function put(i,f){if(!f)return;if(F[i]&&F[i]._u)URL.revokeObjectURL(F[i]._u);f._u=URL.createObjectURL(f);F[i]=f;var nx=-1;for(var k=0;k<SHOTS.length;k++){var j=(i+1+k)%SHOTS.length;if(!F[j]){nx=j;break}}cur=nx<0?i:nx;paintG()}
  function end(){F.forEach(function(f){if(f&&f._u)URL.revokeObjectURL(f._u)});G.remove()}
  G.addEventListener('click',function(e){var t=e.target,b;if(t===G||t.closest('[data-gx]')){end();return}
    if(b=t.closest('[data-gi]')){cur=+b.getAttribute('data-gi');paintG();return}
    if(t.closest('[data-gskip]')){var nx=SHOTS.findIndex(function(x,i){return i>cur&&!F[i]});if(nx<0)nx=SHOTS.findIndex(function(x,i){return !F[i]});cur=nx<0?cur:nx;paintG();return}
    if(t.closest('[data-gok]')){var sp=F.slice(0,8).filter(Boolean),ex=F.slice(8).filter(Boolean);end();if(o.onDone)o.onDone({spin:sp,extra:ex})}});
  G.addEventListener('change',function(e){var t=e.target,fs=[].slice.call(t.files||[]);if(!fs.length)return;
    if(t.hasAttribute('data-gcap')||t.hasAttribute('data-gone')){put(cur,fs[0]);return}
    if(t.hasAttribute('data-gmany')){fs.slice(0,8).forEach(function(f,i){f._u=URL.createObjectURL(f);F[i]=f});cur=F.slice(0,8).filter(Boolean).length>=8?8:F.findIndex(function(x){return !x});if(cur<0)cur=8;paintG()}});
  paintG()}
window.EMDStudioV276={open:open,guide:guide,close:close,toFile:toFile,pref:function(){return P}};
})();


})(window);
