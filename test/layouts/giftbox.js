/* ===== GIFTBOX START: تصميم «علبة الهدايا» + «حاسبة التوزيعات» (مكوّن عام) =====
   يُنقل كما هو إلى store/index.html. كل ما فيه من بيانات المتجر:
   - الحاسبة تظهر تلقائيًا لأي منتج له خيارات أرقام (مثل: «مسك ربع تولة - 20 حبة» و«- 50 حبة»).
   - الثيمات من B.themes إن وُجدت (قائمة نصوص)، وإلا قائمة افتراضية.
   - الثيم والاسم يصلان مع الطلب في ملاحظة الطلب (fNote)، مثل تصميم «برطمان الطبيعة». */
LX.giftbox=1;N8K.giftbox=1;
Object.assign(N8.pt,{giftbox:'gb'});
Object.assign(T.ar,{gbTap:'المسي العلبة',gbCalc:'احسبي توزيعاتك',gbCalcE:'اختاري الكمية والثيم، ويظهر السعر مباشرة.',gbProd:'التوزيعة',gbQty:'الكمية',gbTheme:'الثيم',gbName:'الاسم على البطاقة (اختياري)',gbNameP:'مثال: من عائلة فلان',gbEach:'الحبة بـ %s',gbTot:'المجموع',gbAdd:'أضيفي إلى الحقيبة',gbOk:'أُضيفت ✓',gbNote:'توزيعات: ',gbCard:'البطاقة: ',gbNo:'بدون ثيم',gbBz:'بيسة'});
if(T.en)Object.assign(T.en,{gbTap:'Tap the box',gbCalc:'Price your giveaways',gbCalcE:'Pick the quantity and theme to see the price instantly.',gbProd:'Giveaway',gbQty:'Quantity',gbTheme:'Theme',gbName:'Name on the card (optional)',gbNameP:'e.g. From the X family',gbEach:'%s each',gbTot:'Total',gbAdd:'Add to bag',gbOk:'Added ✓',gbNote:'Giveaways: ',gbCard:'Card: ',gbNo:'No theme',gbBz:'bz'});
var gbS={g:0,v:0,th:'',nm:'',G:[]};
var gbTHD=[['مواليد','👶','#8ec5ea'],['أعراس','💍','#e3bf62'],['العيد الوطني','🇴🇲','#c8102e'],['تخرج','🎓','#34466b']];
function gbNum(s){var m=String(s||'').replace(/[٠-٩]/g,function(d){return String(d.charCodeAt(0)-1632)}).match(/\d+/);return m?+m[0]:0}
function gbList(G){return (G||[]).filter(function(g){return g.in&&g.v&&g.v.length>1&&g.v.every(function(x){return gbNum(x.label)>0})})}
function gbThemes(){var L=Array.isArray(B.themes)&&B.themes.length?B.themes.map(function(n,i){var d=gbTHD.filter(function(x){return x[0]===n})[0];return [String(n),d?d[1]:'🎀',d?d[2]:['#d17b98','#c9a24a','#7fb7a4','#9b8ac4'][i%4]]}):gbTHD.slice();L.push([t('gbNo'),'✨','#c9a24a']);return L}
function gbEach(p,n){if(!n)return '';var e=p/n;return e<1?Math.round(e*1000)+' '+t('gbBz'):money(e)}
function gbTag(){var TH=gbThemes(),cur=TH.filter(function(x){return x[0]===gbS.th})[0]||['','🎀','var(--accent)'],C=gbList(gbS.G),g=C[gbS.g],v=g&&g.v[gbS.v],n=v?gbNum(v.label):0;
  return '<svg viewBox="0 0 160 120" role="img" aria-label="'+esc(gbS.th||t('gbTheme'))+'"><path d="M80 6v20" stroke="#c9a24a" stroke-width="2"/><path class="gb-pt" d="M30 26h100l14 18v62a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V44z" fill="'+cur[2]+'"/><circle cx="80" cy="40" r="5" fill="#fff"/><rect x="34" y="52" width="92" height="48" rx="8" fill="#fff" opacity=".92"/>'+
   '<text x="80" y="74" text-anchor="middle" font-size="18">'+cur[1]+'</text><text x="80" y="93" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4a2a35" font-family="Tajawal,sans-serif">'+esc((gbS.nm||v166nm()).slice(0,22))+'</text>'+
   (n?'<g><circle cx="140" cy="28" r="17" fill="#c9a24a"/><text x="140" y="33" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Tajawal,sans-serif">×'+n+'</text></g>':'')+'</svg>'}
function gbCalc(G){var C=gbList(G);if(!C.length)return '';if(gbS.g>=C.length)gbS.g=0;var g=C[gbS.g];if(gbS.v>=g.v.length)gbS.v=0;var v=g.v[gbS.v],n=gbNum(v.label),pr=+v.p.price,TH=gbThemes();
  return '<section class="gb-calc" id="gbCalc" aria-labelledby="gbCt"><h2 id="gbCt">🎁 '+esc(t('gbCalc'))+'</h2><p>'+esc(t('gbCalcE'))+'</p>'+
   (C.length>1?'<span class="gb-l">'+esc(t('gbProd'))+'</span><div class="gb-ch" role="group">'+C.map(function(x,i){return '<button type="button" data-gbg="'+i+'" aria-pressed="'+(i===gbS.g)+'">'+esc(x.base)+'</button>'}).join('')+'</div>':'<b class="gb-pn">'+esc(g.base)+'</b>')+
   '<span class="gb-l">'+esc(t('gbQty'))+'</span><div class="gb-ch q" role="group">'+g.v.map(function(x,i){return '<button type="button" data-gbv="'+i+'" aria-pressed="'+(i===gbS.v)+'"><b>'+esc(x.label)+'</b><small>'+money(x.p.price)+'</small></button>'}).join('')+'</div>'+
   '<span class="gb-l">'+esc(t('gbTheme'))+'</span><div class="gb-ch th" role="group">'+TH.map(function(x){return '<button type="button" data-gbt="'+esc(x[0])+'" aria-pressed="'+(gbS.th===x[0])+'"><i aria-hidden="true">'+x[1]+'</i>'+esc(x[0])+'</button>'}).join('')+'</div>'+
   '<label class="gb-l">'+esc(t('gbName'))+'<input id="gbNm" maxlength="40" autocomplete="off" placeholder="'+esc(t('gbNameP'))+'" value="'+esc(gbS.nm)+'"></label>'+
   '<div class="gb-pv" id="gbPv">'+gbTag()+'</div>'+
   '<div class="gb-sum"><div><span>'+esc(t('gbTot'))+'</span><b>'+money(pr)+'</b><small>'+esc(t('gbEach',gbEach(pr,n)))+'</small></div><button type="button" class="gb-add" data-gbadd="'+esc(v.p.key)+'">'+esc(t('gbAdd'))+'</button></div></section>'}
function gbBox(){var B2=[[-112,-58,'#fff'],[-84,-96,'c'],[-52,-120,'g'],[-18,-104,'#fff'],[16,-128,'c'],[50,-112,'g'],[84,-92,'#fff'],[112,-62,'c'],[-98,-20,'g'],[100,-26,'#fff'],[-66,-70,'#fff'],[66,-74,'c'],[0,-80,'g'],[-34,-58,'c']],ms='';
  B2.forEach(function(b,i){var c=b[2]==='c'?'var(--accent)':b[2]==='g'?'#d9b75c':'#fffaf0';ms+='<g class="gb-ms'+(i%3?' fl':'')+'" style="--i:'+i+';--x:'+b[0]+'px;--y:'+b[1]+'px;--c:'+c+'"><circle cx="150" cy="150" r="'+(i%4?8:10)+'"/><circle cx="147" cy="147" r="2.6"/></g>'});
  return '<svg id="n8Fx" viewBox="0 0 300 240" aria-hidden="true"><ellipse class="gb-sh" cx="150" cy="226" rx="104" ry="9"/>'+ms+
   '<rect class="gb-bd" x="62" y="128" width="176" height="96" rx="9"/><rect class="gb-bd2" x="62" y="128" width="176" height="12"/><rect class="gb-rv" x="140" y="128" width="20" height="96"/>'+
   '<g class="gb-ld"><rect class="gb-lt" x="52" y="104" width="196" height="30" rx="7"/><rect class="gb-rl" x="140" y="104" width="20" height="30"/></g>'+
   '<g class="gb-bw"><path d="M150 102c-30-34-62-22-46-2 9 11 30 8 46 2z"/><path d="M150 102c30-34 62-22 46-2-9 11-30 8-46 2z"/><path d="M146 104l-14 26 10-3 6 8zM154 104l14 26-10-3-6 8z"/><circle cx="150" cy="102" r="8"/></g></svg>'}
R.giftbox=function(G){n8idx(G);gbS.G=G;
  return '<header class="gb-h'+n8in()+'">'+n9hd()+'<button type="button" class="gb-bx" id="gbBx" aria-label="'+esc(t('gbTap'))+'">'+gbBox()+'</button><p class="gb-tp">'+esc(t('gbTap'))+'</p></header>'+gbCalc(G)+
   n8shop(G,'giftbox','gb-g',function(g){return '<article class="n8-c gb-c"><i class="gb-rb" aria-hidden="true"></i>'+n8pic(g)+n8nm(g)+n8pr(g)+n8ctl(g)+'</article>'})};
function gbNoteSet(){var f=$('fNote');if(!f||B.layout!=='giftbox')return;var v=f.value.replace(/^\[[^\]]*\]\s*/,'');if(!gbS.th&&!gbS.nm){f.value=v;return}
  var p=[];if(gbS.th)p.push(gbS.th);if(gbS.nm)p.push(t('gbCard')+gbS.nm);f.value=('['+t('gbNote')+p.join(' · ')+'] '+v).slice(0,300)}
(function(){
  function openBox(){var b=$('gbBx');if(!b)return;if(!N8M){b.classList.add('op');return}b.classList.remove('op');void b.offsetWidth;setTimeout(function(){b.classList.add('op')},280)}
  function redraw(){var c=$('gbCalc');if(c)c.outerHTML=gbCalc(gbS.G)}
  function pv(){var p=$('gbPv');if(!p)return;p.innerHTML=gbTag();if(N8M){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop')}}
  var _w=n8wire;n8wire=function(){_w.apply(this,arguments);if(B.layout==='giftbox')openBox()};
  var _fm=form;form=function(){var h=_fm.apply(this,arguments);setTimeout(gbNoteSet,0);return h};
  $('lx').addEventListener('input',function(e){if(e.target.id!=='gbNm')return;gbS.nm=e.target.value.trim().slice(0,40);var p=$('gbPv');if(p)p.innerHTML=gbTag()});
  $('lx').addEventListener('click',function(e){if(B.layout!=='giftbox'||!e.target.closest)return;var b;
    if((b=e.target.closest('#gbBx'))){if(b.classList.contains('op'))b.classList.remove('op');else b.classList.add('op');nDv();return}
    if((b=e.target.closest('[data-gbg]'))){gbS.g=+b.getAttribute('data-gbg');gbS.v=0;redraw();return}
    if((b=e.target.closest('[data-gbv]'))){gbS.v=+b.getAttribute('data-gbv');redraw();pv();return}
    if((b=e.target.closest('[data-gbt]'))){var th=b.getAttribute('data-gbt');gbS.th=th===t('gbNo')?'':th;[].forEach.call(document.querySelectorAll('[data-gbt]'),function(x){x.setAttribute('aria-pressed',x===b)});pv();return}
    if((b=e.target.closest('[data-gbadd]'))){n8set(b.getAttribute('data-gbadd'),1);gbNoteSet();nDv();b.classList.add('ok');b.textContent=t('gbOk');setTimeout(function(){if(b.isConnected){b.classList.remove('ok');b.textContent=t('gbAdd')}},1500);return}})})();
if(DEMO&&typeof D!=='undefined'){(function(){
  D.giftbox={brand:{name:'علبة الهدايا',desc:'توزيعات لمناسباتكم السعيدة',layout:'giftbox',info:[{t:'التجهيز',b:'نجهز التوزيعات خلال يومين من تأكيد الطلب.'}]},p:[
   ['توزيعة المسك - 20 حبة',2.5,'المسك','🎁','#fbe8ee','#d17b98','حبات مسك صغيرة في علب مزينة.'],['توزيعة المسك - 50 حبة',5.5,'المسك','🎁','#fbe8ee','#d17b98','حبات مسك صغيرة في علب مزينة.'],['توزيعة المسك - 100 حبة',10,'المسك','🎁','#fbe8ee','#d17b98','حبات مسك صغيرة في علب مزينة.'],
   ['علبة هدية المولود',8,'الهدايا','🎀','#fbe8ee','#d17b98','علبة مزينة باسم المولود.'],['بطاقات شكر - 50 بطاقة',3,'الطباعة','💌','#fbe8ee','#d17b98','بطاقات مطبوعة بالاسم.'],['بطاقات شكر - 100 بطاقة',5,'الطباعة','💌','#fbe8ee','#d17b98','بطاقات مطبوعة بالاسم.']]};
  N8.reg([['giftbox','علبة الهدايا']]);
})()}
/* ===== GIFTBOX END ===== */
