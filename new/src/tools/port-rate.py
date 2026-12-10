# يبني src/lazy/rate.js: نافذة التقييم الكاملة (V296) — نسخ التقييم ومشاركته وصور النشر (5 تصاميم × منشور/ستوري).
# تُحمَّل مع مركز التنبيهات. داخل غلاف التجربة: localStorage = مفاتيح التجربة، وdb = بيانات التطبيق الجديد، وفتح الطلب = نافذة الطلب الجديدة.
import re,sys,os,json
LIVE=sys.argv[1] if len(sys.argv)>1 else '/home/user/emd-business.github.io/index.html'
h=open(LIVE,encoding='utf8').read()
def block(tag_id,kind):
  a=h.index('<%s id="%s"'%(kind,tag_id));a=h.index('>',a)+1;b=h.index('</%s>'%kind,a);return h[a:b]
def rep(x,a,b,n=1):
  c=x.count(a);assert c==n,(c,a[:90]);return x.replace(a,b)
js=block('EMD-V296-rate','script')
js=rep(js,"try{if(typeof window.openOrderV26==='function')return window.openOrderV26(id);if(typeof window.openOrder31==='function')return window.openOrder31(id)}catch(e){}","try{PH.openOrder(id)}catch(e){}")
js=rep(js,"var d=window.db||JSON.parse(localStorage.getItem('emd_business_v1')||'{}');","var d=PH.db()||{};")
assert 'setInterval' not in js and 'MutationObserver' not in js and 'openOrderV26' not in js
js=re.sub(r"(?<![\w.$])(window\.)?localStorage\b",'PLS',js)
css=block('EMD-V296-rate-style','style')
try:css+='\n'+block('emd-v296-css','style')
except ValueError:pass
wrap=("(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;\n"
  "var window=new Proxy(RW,{get:function(t,k){if(k==='localStorage')return PLS;var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});\n")
out=('/* مُولَّد بـ tools/port-rate.py من V296 — لا تعدّل هنا */\n(function(){var s=document.createElement("style");s.textContent='+json.dumps(css,ensure_ascii=False)+
  ';document.head.appendChild(s)})();\n'+wrap+js+'\n})(window);\n')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lazy','rate.js'),'w',encoding='utf8').write(out);print('rate.js',len(out.encode()),'bytes')
