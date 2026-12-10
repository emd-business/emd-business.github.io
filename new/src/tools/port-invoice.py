# يبني src/lazy/invoice.js: تصميم الفاتورة وإرسالها (V273) + تخصيص القوالب وتصميم التاجر من Canva (V286) + «📷 ارفع فاتورتك» بالذكاء الاصطناعي (V287).
# يُحمَّل عند فتح فاتورة أو «🧾 تصميم الفاتورة». داخل غلاف التجربة: localStorage = مفاتيح التجربة، وdb = بيانات التطبيق الجديد،
# وبطاقة الإعدادات القديمة (inject كل 1.5 ثانية) محذوفة لأن البند موجود في «⚙️ الإعدادات ← الفاتورة والملصق».
import re,sys,os,json
LIVE=sys.argv[1] if len(sys.argv)>1 else '/home/user/emd-business.github.io/index.html'
h=open(LIVE,encoding='utf8').read()
def block(tag_id,kind):
  a=h.index('<%s id="%s"'%(kind,tag_id));a=h.index('>',a)+1;b=h.index('</%s>'%kind,a);return h[a:b]
def rep(x,a,b,n=1):
  c=x.count(a);assert c==n,(c,a[:90]);return x.replace(a,b)
core=block('EMD-V273-invoice-core','script')
js=block('EMD-V273-invoice-js','script')
js=rep(js,"setInterval(inject,1500);setTimeout(inject,400);","")
js=re.sub(r"\(function wrapExtra\(\)\{var E=window\.EMD150;if\(!E\|\|typeof E\.extra!=='function'\)\{setTimeout\(wrapExtra,800\);return\}","(function wrapExtra(){var E=window.EMD150;if(!E||typeof E.extra!=='function'){return}",js,count=1)
js=rep(js,"function cloudSave(){if(clBusy)return;var api=window.EMD247api,h=$('e273Cl');","function cloudSave(){if(clBusy)return;var api=window.EMD247api,h=$('e273Cl');if(PH.coBlock()){if(h)h.textContent='🧪 في التجربة لا يُحفظ تصميم الفاتورة في المتجر.';return}")
assert 'setInterval' not in js and 'MutationObserver' not in js and 'setInterval' not in core
both=core+'\n'+js
both=re.sub(r"(?<![\w.$])(window\.)?localStorage\b",'PLS',both)
css=block('EMD-V273-invoice-css','style')
wrap=("(function(RW){var PH=RW.EMDPosH,PLS=PH.ls;\n"
  "var EMDBusinessProfileV333=RW.EMDBusinessProfileV333||PH.alias.EMDBusinessProfileV333,EMDLookV89=RW.EMDLookV89||PH.alias.EMDLookV89;\n"
  "var window=new Proxy(RW,{get:function(t,k){if(k==='db')return PH.db();if(k==='localStorage')return PLS;if(PH.alias[k]&&!(k in t))return PH.alias[k];var v=t[k];return typeof v==='function'&&PH.nat(v)?v.bind(t):v},set:function(t,k,v){t[k]=v;return true},has:function(t,k){return k in t}});\n")
out=('/* مُولَّد بـ tools/port-invoice.py من V273 وV286 وV287 — لا تعدّل هنا */\n(function(){var s=document.createElement("style");s.textContent='+json.dumps(css,ensure_ascii=False)+
  ';document.head.appendChild(s)})();\n'+wrap+both+'\n})(window);\n')
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lazy','invoice.js'),'w',encoding='utf8').write(out);print('invoice.js',len(out.encode()),'bytes')
