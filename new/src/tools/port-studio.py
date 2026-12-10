# يبني src/lazy/studio.js: «📸 استوديو الصور» (V276) من التطبيق الحالي — يُحمَّل مع «🛍️ متجري».
# التغييرات: دوران عرض 360° بمؤقت متكرر (setTimeout) بدل setInterval، ومراقب الصور المتحركة (#fx) يفحص عند الطلب بدل MutationObserver،
# وإعدادات الاستوديو تُحفظ بمفاتيح التجربة emd_rb_* داخل غلاف التجربة.
import re,sys,os,json
LIVE=sys.argv[1] if len(sys.argv)>1 else '/home/user/emd-business.github.io/index.html'
h=open(LIVE,encoding='utf8').read()
def block(tag_id,kind):
  a=h.index('<%s id="%s"'%(kind,tag_id));a=h.index('>',a)+1;b=h.index('</%s>'%kind,a);return h[a:b]
def rep(x,a,b,n=1):
  c=x.count(a);assert c==n,(c,a[:90]);return x.replace(a,b)
js=block('EMD-V276-studio','script')
js=rep(js,"ST.spinT=setInterval(function","ST.spinT=EVERY(function")
js=rep(js,"clearInterval(ST.spinT)","STOPEV(ST.spinT)",2)
js=re.sub(r"function watch\(\)\{if\(mo\|\|!\('MutationObserver' in window\)\)return;.*?mo\.observe\(document\.body,\{childList:true,subtree:true\}\);scan\(\)\}","function watch(){scan()}",js,count=1,flags=re.S)
assert 'setInterval' not in js and 'MutationObserver' not in js and 'clearInterval' not in js
js=re.sub(r"(?<![\w.$])(window\.)?localStorage\b",'PLS',js)
css=block('EMD-V276-studio-css','style')
try:css+='\n'+block('emd-v276-css','style')
except ValueError:pass
helpers="function EVERY(f,ms){var h={on:1};h.t=setTimeout(function t(){if(!h.on)return;f();h.t=setTimeout(t,ms)},ms);return h}\nfunction STOPEV(h){if(h){h.on=0;clearTimeout(h.t)}}\n"
wrap=("(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;\n"
  "var window=new Proxy(RW,{get:function(t,k){if(k==='localStorage')return PLS;var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});\n")
out=('/* مُولَّد بـ tools/port-studio.py من V276 — لا تعدّل هنا */\n(function(){var s=document.createElement("style");s.textContent='+json.dumps(css,ensure_ascii=False)+
  ';document.head.appendChild(s)})();\n'+wrap+helpers+js+'\n})(window);\n')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lazy','studio.js'),'w',encoding='utf8').write(out);print('studio.js',len(out.encode()),'bytes')
