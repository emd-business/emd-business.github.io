# يبني src/lazy/bulk.js: «📣 رسالة جماعية» (V260) — اختيار العملاء، نص بقوالب، إرسال واتساب واحدًا واحدًا بحد يومي، والرسائل السابقة.
# الدخول من زر في صفحة العملاء ومن «كل الصفحات › أدوات» (يرسمهما التطبيق الجديد نفسه، لذا تُحذف أزرار الحقن من الكتلة الأصلية).
import re,sys,os,json
LIVE=sys.argv[1] if len(sys.argv)>1 else '/home/user/emd-business.github.io/index.html'
h=open(LIVE,encoding='utf8').read()
def rep(x,a,b,n=1):
  c=x.count(a);assert c==n,(c,a[:90]);return x.replace(a,b)
a=h.index('if(window.EMDBulkV260)return');a=h.rfind('>',0,a)+1;b=h.index('</script>',a);js=h[a:b]
i=js.index('/* ===== زر الدخول في صفحة العملاء');j=js.index('window.EMDBulkV260=')
js=js[:i]+js[j:]
js=rep(js,"var S=window.EMDStoreV411&&window.EMDStoreV411.state&&window.EMDStoreV411.state();","var S=PH.storeState();")
assert 'setInterval' not in js and 'MutationObserver' not in js
js=re.sub(r"(?<![\w.$])(window\.)?localStorage\b",'PLS',js)
c=h.rfind('<style id="emd-v260-css"');c=h.index('>',c)+1;css=h[c:h.index('</style>',c)]
wrap=("(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;\n"
  "var window=new Proxy(RW,{get:function(t,k){if(k==='db')return PH.db();if(k==='localStorage')return PLS;if(PH.alias[k]&&!(k in t))return PH.alias[k];if(k==='save')return PH.alias.save;var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});\n")
out=('/* مُولَّد بـ tools/port-bulk.py من V260 — لا تعدّل هنا */\n(function(){var s=document.createElement("style");s.textContent='+json.dumps(css,ensure_ascii=False)+
  ';document.head.appendChild(s)})();\n'+wrap+js+'\n})(window);\n')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lazy','bulk.js'),'w',encoding='utf8').write(out);print('bulk.js',len(out.encode()),'bytes')
