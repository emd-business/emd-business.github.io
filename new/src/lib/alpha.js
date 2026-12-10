/* ---------- الصور الشفافة (V274): صورة PNG مفرّغة تبقى شفافة، والصور العادية JPG خفيفة ---------- */
var ALPHA={has:function(c){try{var w=c.width,h=c.height,g=c.getContext('2d'),st=Math.max(1,Math.floor(Math.sqrt(w*h/40000)));var d=g.getImageData(0,0,w,h).data;for(var y=0;y<h;y+=st)for(var x=0;x<w;x+=st){if(d[(y*w+x)*4+3]<250)return true}return false}catch(e){return false}},
 png:function(im,max,lim){var m=max,out='';for(var i=0;i<6;i++){var sc=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*sc));c.height=Math.max(1,Math.round(im.height*sc));c.getContext('2d').drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/png');if(out.length<=lim)return out;m=Math.round(m*0.8)}return out}};
window.EMDAlphaV274=ALPHA;
