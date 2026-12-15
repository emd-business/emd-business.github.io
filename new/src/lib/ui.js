function toast(t){var el=$('toast');el.textContent=t;el.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(function(){el.style.display='none'},2400)}
/* ---------- 5) النوافذ ---------- */
function openSheet(html,cls){
  var d=document.createElement('div');d.className='sheet '+(cls||'');d.innerHTML='<div class="box">'+html+'</div>';
  d.addEventListener('click',function(e){if(e.target===d)closeSheet(d)});
  $('sheets').appendChild(d);document.body.style.overflow='hidden';if(window.__lookSweep)setTimeout(lookSweep);return d;
}
function closeSheetIfMenu(b){var s=b.closest('.sheet');if(s&&s.querySelector('.list,.grid3'))closeSheet(s)}
function closeSheet(d){d=d||$('sheets').lastElementChild;if(d)d.remove();if(!$('sheets').children.length)document.body.style.overflow=''}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSheet()});

/* نسخ نص مع بديل إذا رفض المتصفح الحافظة (فحص 2026-12-16) */
function copyText(t,msg){var ok=function(){toast(msg||'📋 نُسخ')},fb=function(){try{var a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(a);a.select();var r=document.execCommand('copy');a.remove();if(r)return ok()}catch(e){}toast('تعذّر النسخ تلقائيًا. حدّد النص وانسخه يدويًا.')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,fb);else fb()}
