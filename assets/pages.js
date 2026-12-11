/* LWS Skills Academy — shared pages JS: header, dropdowns, grouped drawer, footer, back button, FAQ, reveal, forms, tools, quiz */
(function(){
"use strict";
var script=document.currentScript;
var BASE="";
if(script&&script.src){var u=script.src;var i=u.indexOf("assets/pages.js");if(i>-1){var path=u.slice(0,i);var page=location.pathname;BASE=path.indexOf(location.origin)===0?path.slice(location.origin.length):path;/* absolute-ish root path */}}
/* Simpler: derive relative prefix from script tag src attribute */
var srcAttr=script?script.getAttribute("src")||"":"";
var REL=srcAttr.replace(/assets\/pages\.js.*$/,""); /* "" or "../" */
function L(p){return REL+p;}
var WA_GROUP="https://chat.whatsapp.com/DL4lwOCT4bGCfaIrNIeCOk";
var WA_CHANNEL="https://whatsapp.com/channel/0029VbE0bx5BKfhvceuZrE1I";
var YT="https://www.youtube.com/@sigmapackofficial";
var API="https://lws-api-chi.vercel.app/api";
var CHEV='<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
var WA_SVG='<svg class="ic-svg" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C8.83 3 3 8.83 3 16c0 2.5.7 4.9 2 7L3.6 28.4 9.2 26.9c2 1.1 4.3 1.7 6.8 1.7 7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.6c-2.2 0-4.3-.6-6.2-1.7l-.4-.3-3.5 1 .9-3.4-.3-.4C5.4 20 4.8 18.1 4.8 16 4.8 9.8 9.8 4.8 16 4.8S27.2 9.8 27.2 16 22.2 26.6 16 26.6Zm6.1-8.2c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.3-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4Z"/></svg>';
var YT_SVG='<svg class="ic-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12l-6.2 3.6Z"/></svg>';
var MEGA_SVG='<svg class="ic-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>';

var ABOUT=[["Who We Are","Our story, mission and vision","about.html#who"],["Our Journey","2 months of live courses, honestly","about.html#journey"],["Founder","Meet Yawar Rawi","about.html#founder"],["Our Team","Teachers who teach live","about.html#team"],["Legal Status","Online academy in Pakistan","about.html#legal"]];
var SKILLS=[["Scholarship","Merit & need-based support","scholarship.html"],["Online Trainings","How live training works","trainings.html"],["Skill Finder","Answer questions, get matched","skill-finder.html"],["Multi-Skill","Bundle courses and save","multi-skill.html","NEW"],["Free Demo","Lecture 01 of every course","free-demo.html","FREE"],["Student Portal","Dashboard, assignments, certificate","student-portal.html"]];
var COURSES=[["Web Development","Rs 8,000 · Build real websites","courses/web-development.html"],["Video Editing","Rs 6,000 · Edit like a pro","courses/video-editing.html"],["Graphic Design","Rs 6,000 · Design brands & posts","courses/graphic-design.html"],["Vibe Coding","Rs 8,000 · Build apps with AI","courses/vibe-coding.html"],["SEO","Rs 5,000 · Rank on Google","courses/seo.html"],["AI Tools & More","Rs 5,000 · Work 10x faster","courses/ai-tools.html"]];
var RESOURCES=[["Free Tools","QR, invoice, GPA & more","tools.html"],["Blog","Guides and career tips","blog/index.html"],["Reviews & Results","Student stories and results","reviews-results.html"],["Verify Certificate","Check a certificate ID","verify.html"]];

function ddLinks(items){return items.map(function(x){return '<a href="'+L(x[2])+'">'+x[0]+(x[3]?(' <span class="pill '+(x[3]==="FREE"?"pill-free":"pill-new")+'">'+x[3]+"</span>"):"")+"<small>"+x[1]+"</small></a>";}).join("");}
function navItem(label,items){return '<div class="nav-item"><button type="button" aria-haspopup="true">'+label+CHEV+'</button><div class="dropdown">'+ddLinks(items)+"</div></div>";}
function dGroup(label,items,pill){return '<button class="dgroup" type="button" aria-expanded="false"><span>'+label+(pill?(' <span class="pill '+(pill==="FREE"?"pill-free":"pill-new")+'">'+pill+"</span>"):"")+"</span>"+CHEV+'</button><div class="dsub">'+ddLinks(items)+"</div>";}

/* ---- back button ---- */
window.lwsBack=function(fallback){
  var fb=fallback||L("index.html");
  try{
    var ref=document.referrer;
    var sameSite=false;
    if(ref){var ru=new URL(ref);sameSite=(ru.origin===location.origin);}
    if(window.history.length>1&&sameSite){window.history.back();return;}
    if(window.history.length>1&&!ref){window.history.back();return;}
  }catch(e){}
  location.href=fb;
};
function backBarHTML(){
  return '<div class="back-bar"><button type="button" class="back-btn" onclick="lwsBack()" aria-label="Go back">&#8592; Back</button><a class="back-home" href="'+L("index.html")+'">Home</a></div>';
}

/* ---- header + drawer ---- */
var headerMount=document.getElementById("lws-header");
if(headerMount){
  headerMount.innerHTML=
  '<header class="site"><div class="nav">'
  +'<a class="brand" href="'+L("index.html")+'" aria-label="LWS Skills Academy home"><img src="'+L("assets/lws-logo-transparent.png")+'" alt="LWS Skills Academy logo"></a>'
  +'<nav class="nav-links" aria-label="Main">'
  +navItem("About Us",ABOUT)+navItem("Digital Skills",SKILLS)+navItem("Courses",COURSES)
  +'<a href="'+L("tools.html")+'">Tools</a><a href="'+L("reviews-results.html")+'">Reviews</a><a href="'+L("student.html")+'">Student Login</a>'
  +"</nav>"
  +'<a class="btn btn-gold nav-cta" href="'+WA_GROUP+'" target="_blank" rel="noopener">Join WhatsApp Group &#8594;</a>'
  +'<button class="burger" id="lwsBurger" aria-label="Open menu"><span></span><span></span><span></span></button>'
  +"</div></header>"
  +backBarHTML()
  +'<div class="drawer-bg" id="lwsDrawerBg"></div>'
  +'<aside class="drawer" id="lwsDrawer" aria-label="Menu">'
  +'<div class="drawer-head"><a href="'+L("index.html")+'" aria-label="LWS Skills Academy home"><img src="'+L("assets/lws-logo-transparent.png")+'" alt="LWS Skills Academy logo"></a><button class="drawer-x" id="lwsDrawerX" aria-label="Close menu">&#10005;</button></div>'
  +'<a class="dlink" href="'+L("index.html")+'">Home</a>'
  +dGroup("About Us",ABOUT)
  +dGroup("Digital Skills",SKILLS)
  +dGroup("Courses",COURSES,"NEW")
  +dGroup("Resources",RESOURCES)
  +'<a class="dlink" href="'+L("index.html#register")+'">Register Online</a>'
  +'<a class="dlink" href="'+L("student.html")+'">Student Login</a>'
  +'<a class="big-btn soc-yt" href="'+YT+'" target="_blank" rel="noopener">'+YT_SVG+"<span>Subscribe on YouTube<small>Free lessons every week</small></span></a>"
  +'<a class="big-btn soc-wa" href="'+WA_GROUP+'" target="_blank" rel="noopener">'+WA_SVG+"<span>Join WhatsApp Group<small>Classes, guidance and updates</small></span></a>"
  +'<a class="big-btn soc-channel" href="'+WA_CHANNEL+'" target="_blank" rel="noopener">'+MEGA_SVG+"<span>Follow WhatsApp Channel<small>Jobs, tips and batch updates first</small></span></a>"
  +'<div class="dfoot">800+ students trained &bull; 300+ certified<br>LWS Skills Academy</div>'
  +"</aside>";
}
/* back-bar styles injected so every page using pages.js gets it */
var st=document.createElement("style");
st.textContent=".back-bar{position:sticky;top:78px;z-index:850;display:flex;gap:10px;align-items:center;padding:10px 22px;max-width:1280px;margin:0 auto;pointer-events:none}.back-btn,.back-home{pointer-events:auto;display:inline-flex;align-items:center;gap:7px;background:rgba(10,17,40,.92);border:1.5px solid rgba(255,180,0,.65);color:#FFB400;font-weight:800;font-size:14.5px;padding:9px 18px;border-radius:999px;cursor:pointer;font-family:inherit;box-shadow:0 10px 26px -8px rgba(0,0,0,.65);transition:.25s;text-decoration:none}.back-btn:hover,.back-home:hover{background:#FFB400;color:#0A1128;transform:translateY(-2px)}@media(max-width:620px){.back-bar{top:74px;padding:8px 14px}.back-btn,.back-home{font-size:13.5px;padding:8px 15px}}";
document.head.appendChild(st);

/* drawer behaviour + scroll lock (freeze background) */
var drawer=document.getElementById("lwsDrawer"),dbg=document.getElementById("lwsDrawerBg"),burger=document.getElementById("lwsBurger");
var savedY=0,drawerOpen=false;
function lockScroll(){savedY=window.scrollY||0;document.body.classList.add("lws-locked");document.body.style.position="fixed";document.body.style.top=(-savedY)+"px";document.body.style.left="0";document.body.style.right="0";document.body.style.width="100%";}
function unlockScroll(){document.body.classList.remove("lws-locked");document.body.style.position="";document.body.style.top="";document.body.style.left="";document.body.style.right="";document.body.style.width="";window.scrollTo(0,savedY);}
function setDrawer(open){if(!drawer||open===drawerOpen)return;drawerOpen=open;drawer.classList.toggle("open",open);dbg.classList.toggle("open",open);if(open)lockScroll();else unlockScroll();}
if(burger)burger.addEventListener("click",function(){setDrawer(true);});
var dx=document.getElementById("lwsDrawerX");if(dx)dx.addEventListener("click",function(){setDrawer(false);});
if(dbg)dbg.addEventListener("click",function(){setDrawer(false);});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&drawerOpen)setDrawer(false);});
if(drawer){drawer.querySelectorAll(".dgroup").forEach(function(btn){btn.addEventListener("click",function(){var sub=btn.nextElementSibling;var open=sub.classList.toggle("open");btn.classList.toggle("open",open);btn.setAttribute("aria-expanded",open);});});}
/* desktop dropdown click support (touch laptops) */
document.querySelectorAll(".nav-item>button").forEach(function(b){b.addEventListener("click",function(){var p=b.parentElement;var was=p.classList.contains("open");document.querySelectorAll(".nav-item.open").forEach(function(x){x.classList.remove("open");});if(!was)p.classList.add("open");});});

/* ---- footer ---- */
var footMount=document.getElementById("lws-footer");
if(footMount){
  function fl(items){return "<ul>"+items.map(function(x){return '<li><a href="'+L(x[2])+'">'+x[0]+"</a></li>";}).join("")+"</ul>";}
  footMount.innerHTML='<footer class="site"><div class="wrap"><div class="foot-grid">'
  +'<div class="foot-brand"><a href="'+L("index.html")+'"><img src="'+L("assets/lws-logo-transparent.png")+'" alt="LWS Skills Academy logo"></a>'
  +"<p>Learn a professional skill alongside your degree. Live online courses from home, anywhere in Pakistan.</p>"
  +'<div class="social-row"><a class="soc-wa" href="'+WA_GROUP+'" target="_blank" rel="noopener" aria-label="WhatsApp group">'+WA_SVG+'</a><a class="soc-channel" href="'+WA_CHANNEL+'" target="_blank" rel="noopener" aria-label="WhatsApp channel">'+MEGA_SVG+'</a><a class="soc-yt" href="'+YT+'" target="_blank" rel="noopener" aria-label="YouTube">'+YT_SVG+"</a></div></div>"
  +"<div><h4>Digital Skills</h4>"+fl(SKILLS)+"</div>"
  +"<div><h4>Courses</h4>"+fl(COURSES)+"</div>"
  +"<div><h4>Academy</h4>"+fl(ABOUT.concat(RESOURCES).concat([["Contact","","contact.html"],["Privacy Policy","","privacy.html"],["Terms","","terms.html"]]))+"</div>"
  +'</div><div class="foot-bottom"><span>&copy; 2026 LWS Skills Academy &middot; Founded by Yawar Rawi</span><span><b>800+ students trained &middot; 300+ certified</b></span></div>'
  +"</div></footer>";
}

/* ---- FAQ accordion ---- */
document.querySelectorAll(".faq-item").forEach(function(item){
  var q=item.querySelector(".faq-q"),a=item.querySelector(".faq-a");
  if(!q||!a)return;
  q.addEventListener("click",function(){
    var open=item.classList.contains("open");
    var wrap=item.closest(".faq");
    if(wrap)wrap.querySelectorAll(".faq-item.open").forEach(function(o){o.classList.remove("open");o.querySelector(".faq-a").style.maxHeight="0";o.querySelector(".faq-q").setAttribute("aria-expanded","false");});
    if(!open){item.classList.add("open");a.style.maxHeight=a.scrollHeight+"px";q.setAttribute("aria-expanded","true");}
  });
});

/* ---- reveal animations (varied) ---- */
var rvEls=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
  rvEls.forEach(function(el,i){el.style.transitionDelay=((i%4)*0.08)+"s";io.observe(el);});
}else{rvEls.forEach(function(el){el.classList.add("in");});}

/* ---- application forms (scholarship / demo) ---- */
document.querySelectorAll("form.app-form").forEach(function(form){
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var type=form.getAttribute("data-type")||"demo";
    var fd=new FormData(form);
    var payload={type:type,name:(fd.get("name")||"").toString().trim(),phone:(fd.get("phone")||"").toString().trim(),email:(fd.get("email")||"").toString().trim(),course:(fd.get("course")||"").toString().trim(),city:(fd.get("city")||"").toString().trim(),education:(fd.get("education")||"").toString().trim(),message:(fd.get("message")||"").toString().trim()};
    var msg=form.querySelector(".form-msg");
    var btn=form.querySelector("button[type=submit]");
    function show(cls,html){if(msg){msg.className="form-msg "+cls;msg.innerHTML=html;}}
    if(!payload.name||!payload.phone){show("err","Please add your name and WhatsApp number so we can contact you.");return;}
    if(btn){btn.disabled=true;btn.textContent="Sending...";}
    var done=false;
    var timer=setTimeout(function(){if(!done){done=true;finish(false);}},12000);
    function finish(ok){
      if(btn){btn.disabled=false;btn.textContent=btn.getAttribute("data-label")||"Submit Application";}
      if(ok){show("ok","<b>Application received.</b> Our team will contact you on WhatsApp soon. You can also join the <a href=\""+WA_GROUP+"\" target=\"_blank\" rel=\"noopener\">WhatsApp group</a> right now.");form.reset();}
      else{show("err","<b>We could not submit online just now.</b> No problem — send the same details in our <a href=\""+WA_GROUP+"\" target=\"_blank\" rel=\"noopener\">WhatsApp group</a> and mention \""+(type==="scholarship"?"Scholarship":"Free Demo")+" application\". Your details are safe to share there with the admin.");}
    }
    fetch(API+"/applications",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)})
      .then(function(r){if(done)return;done=true;clearTimeout(timer);finish(r.ok);})
      .catch(function(){if(done)return;done=true;clearTimeout(timer);finish(false);});
  });
});
})();
/* ===== QR code encoder (byte mode, EC level M, versions 1-10) — written for LWS, no CDN ===== */
var LWSQR=(function(){
"use strict";
var ECC_PER_BLOCK=[-1,10,16,26,18,24,16,18,22,22,26];
var NUM_BLOCKS=[-1,1,1,1,2,2,4,4,4,5,5];
var ALIGN=[null,[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50]];
var REMAINDER=[0,0,7,7,7,7,7,0,0,0,0];
var EXP=new Array(512),LOG=new Array(256);
(function(){var x=1;for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&0x100)x^=0x11D;}for(var j=255;j<512;j++)EXP[j]=EXP[j-255];})();
function gfMul(a,b){return (a&&b)?EXP[LOG[a]+LOG[b]]:0;}
function rsDivisor(deg){var res=[];for(var i=0;i<deg-1;i++)res.push(0);res.push(1);var root=1;for(var j=0;j<deg;j++){for(var k=0;k<res.length;k++){res[k]=gfMul(res[k],root);if(k+1<res.length)res[k]^=res[k+1];}root=gfMul(root,2);}return res;}
function rsRemainder(data,div){var res=div.map(function(){return 0;});data.forEach(function(b){var factor=b^res.shift();res.push(0);div.forEach(function(c,i){res[i]^=gfMul(c,factor);});});return res;}
function numRawDataModules(ver){var r=(16*ver+128)*ver+64;if(ver>=2){var n=Math.floor(ver/7)+2;r-=(25*n-10)*n-55;if(ver>=7)r-=36;}return r;}
function numDataCodewords(ver){return Math.floor(numRawDataModules(ver)/8)-ECC_PER_BLOCK[ver]*NUM_BLOCKS[ver];}
function utf8(str){var out=[];for(var i=0;i<str.length;i++){var c=str.codePointAt(i);if(c>0xFFFF)i++;if(c<0x80)out.push(c);else if(c<0x800){out.push(0xC0|(c>>6),0x80|(c&63));}else if(c<0x10000){out.push(0xE0|(c>>12),0x80|((c>>6)&63),0x80|(c&63));}else{out.push(0xF0|(c>>18),0x80|((c>>12)&63),0x80|((c>>6)&63),0x80|(c&63));}}return out;}
function encode(text){
  var bytes=utf8(text),ver=0,cap=0;
  for(var v=1;v<=10;v++){var cc=v<=9?8:16;cap=numDataCodewords(v)*8;if(4+cc+bytes.length*8<=cap){ver=v;break;}}
  if(!ver)throw new Error("Text too long for QR (max about 210 characters).");
  var bits=[];
  function push(val,len){for(var i=len-1;i>=0;i--)bits.push((val>>>i)&1);}
  push(0x4,4);push(bytes.length,ver<=9?8:16);
  bytes.forEach(function(b){push(b,8);});
  var capBits=numDataCodewords(ver)*8;
  push(0,Math.min(4,capBits-bits.length));
  while(bits.length%8)bits.push(0);
  for(var pad=0xEC;bits.length<capBits;pad^=0xEC^0x11)push(pad,8);
  var data=[];for(var i=0;i<bits.length;i+=8){var b=0;for(var j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b);}
  /* split into blocks + ECC + interleave */
  var nb=NUM_BLOCKS[ver],eccLen=ECC_PER_BLOCK[ver];
  var rawCW=Math.floor(numRawDataModules(ver)/8);
  var shortLen=Math.floor(rawCW/nb),longBlocks=rawCW%nb;
  var blocks=[],k=0,div=rsDivisor(eccLen);
  for(var bi=0;bi<nb;bi++){
    var datLen=shortLen-eccLen+(bi>=nb-longBlocks?1:0);
    var block=data.slice(k,k+datLen);k+=datLen;
    var ecc=rsRemainder(block,div);
    blocks.push({data:block,ecc:ecc});
  }
  var result=[];
  var maxData=Math.max.apply(null,blocks.map(function(b){return b.data.length;}));
  for(var i2=0;i2<maxData;i2++)blocks.forEach(function(b){if(i2<b.data.length)result.push(b.data[i2]);});
  for(var i3=0;i3<eccLen;i3++)blocks.forEach(function(b){result.push(b.ecc[i3]);});
  /* matrix */
  var size=ver*4+17;
  var mod=[],fn=[];
  for(var y=0;y<size;y++){mod.push(new Array(size).fill(false));fn.push(new Array(size).fill(false));}
  function set(x,y,v){if(0<=x&&x<size&&0<=y&&y<size){mod[y][x]=!!v;fn[y][x]=true;}}
  /* timing */
  for(var t=0;t<size;t++){set(6,t,t%2===0);set(t,6,t%2===0);}
  /* finders */
  function finder(cx,cy){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4);}}
  finder(3,3);finder(size-4,3);finder(3,size-4);
  /* alignment */
  var al=ALIGN[ver];
  al.forEach(function(ay){al.forEach(function(ax){
    if((ax===al[0]&&ay===al[0])||(ax===al[0]&&ay===al[al.length-1])||(ax===al[al.length-1]&&ay===al[0]))return;
    for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(ax+dx,ay+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  });});
  /* reserve format + version */
  function drawFormat(mask){
    var data2=(0<<3)|mask; /* M = 00 */
    var rem=data2;
    for(var i=0;i<10;i++)rem=(rem<<1)^((rem>>>9)*0x537);
    var bits2=((data2<<10)|rem)^0x5412;
    function gb(i){return ((bits2>>>i)&1)!==0;}
    for(var i=0;i<=5;i++)set(8,i,gb(i));
    set(8,7,gb(6));set(8,8,gb(7));set(7,8,gb(8));
    for(var i=9;i<15;i++)set(14-i,8,gb(i));
    for(var i=0;i<8;i++)set(size-1-i,8,gb(i));
    for(var i=8;i<15;i++)set(8,size-15+i,gb(i));
    set(8,size-8,true);
  }
  drawFormat(0); /* reserve */
  if(ver>=7){
    var rem2=ver;
    for(var i=0;i<12;i++)rem2=(rem2<<1)^((rem2>>>11)*0x1F25);
    var vbits=(ver<<12)|rem2;
    for(var i=0;i<18;i++){var bit=((vbits>>>i)&1)!==0;set(size-11+(i%3),Math.floor(i/3),bit);set(Math.floor(i/3),size-11+(i%3),bit);}
  }
  /* data bits zigzag */
  var allBits=[];
  result.forEach(function(b){for(var i=7;i>=0;i--)allBits.push((b>>>i)&1);});
  for(var r=0;r<REMAINDER[ver];r++)allBits.push(0);
  var mask=2,idx=0;
  for(var right=size-1;right>=1;right-=2){
    if(right===6)right=5;
    for(var vert=0;vert<size;vert++){
      for(var j=0;j<2;j++){
        var x=right-j;
        var upward=((right+1)&2)===0;
        var y=upward?size-1-vert:vert;
        if(!fn[y][x]){
          var bit=idx<allBits.length?allBits[idx]:0;idx++;
          var invert=(x%3)===0; /* mask 2: column % 3 == 0 */
          mod[y][x]=!!(bit^(invert?1:0));
        }
      }
    }
  }
  drawFormat(mask);
  return {size:size,modules:mod,version:ver};
}
function drawToCanvas(canvas,text,scale){
  var qr=encode(text),quiet=4,dim=(qr.size+quiet*2)*(scale||8);
  canvas.width=dim;canvas.height=dim;
  var ctx=canvas.getContext("2d");
  ctx.fillStyle="#FFFFFF";ctx.fillRect(0,0,dim,dim);
  ctx.fillStyle="#0A1128";
  var s=scale||8;
  for(var y=0;y<qr.size;y++)for(var x=0;x<qr.size;x++)if(qr.modules[y][x])ctx.fillRect((x+quiet)*s,(y+quiet)*s,s,s);
  return qr;
}
return {encode:encode,drawToCanvas:drawToCanvas};
})();
if(typeof window!=="undefined")window.LWSQR=LWSQR;
/* ===== Free tools + skill finder (only run where elements exist) ===== */
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function copyText(t,btn){if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){if(btn){var o=btn.textContent;btn.textContent="Copied";setTimeout(function(){btn.textContent=o;},1400);}});}

/* word counter */
var wcIn=$("wc-input");
if(wcIn){var wcOut=$("wc-out");var upd=function(){var t=wcIn.value;var words=(t.trim().match(/\S+/g)||[]).length;var chars=t.length;var noSpace=t.replace(/\s/g,"").length;var sentences=(t.match(/[^.!?]+[.!?]+/g)||[]).length;var paras=t.trim()?t.trim().split(/\n\s*\n/).length:0;var read=Math.max(0,Math.round(words/200*60));wcOut.innerHTML="Words: <b>"+words+"</b> &middot; Characters: <b>"+chars+"</b> &middot; Without spaces: <b>"+noSpace+"</b><br>Sentences: <b>"+sentences+"</b> &middot; Paragraphs: <b>"+paras+"</b> &middot; Reading time: <b>"+(read<60?read+" sec":Math.round(read/60)+" min")+"</b>";};wcIn.addEventListener("input",upd);upd();}

/* password generator */
var pwBtn=$("pw-gen");
if(pwBtn){var gen=function(){var len=parseInt($("pw-len").value,10)||16;var sets=[];if($("pw-lower").checked)sets.push("abcdefghjkmnpqrstuvwxyz");if($("pw-upper").checked)sets.push("ABCDEFGHJKMNPQRSTUVWXYZ");if($("pw-num").checked)sets.push("23456789");if($("pw-sym").checked)sets.push("!@#$%^&*()-_=+");if(!sets.length)sets.push("abcdefghjkmnpqrstuvwxyz");var all=sets.join("");var out="";var buf=new Uint32Array(len);(window.crypto||{}).getRandomValues?crypto.getRandomValues(buf):buf.forEach(function(_,i){buf[i]=Math.floor(Math.random()*1e9);});for(var i=0;i<len;i++)out+=all[buf[i]%all.length];$("pw-out").innerHTML="Password: <b>"+esc(out)+"</b>";$("pw-out").setAttribute("data-pw",out);};pwBtn.addEventListener("click",gen);$("pw-len").addEventListener("input",function(){$("pw-len-val").textContent=$("pw-len").value;gen();});["pw-lower","pw-upper","pw-num","pw-sym"].forEach(function(id){$(id).addEventListener("change",gen);});var pc=$("pw-copy");if(pc)pc.addEventListener("click",function(){copyText($("pw-out").getAttribute("data-pw")||"",pc);});gen();}

/* color palette */
var palBtn=$("pal-gen");
if(palBtn){var hslHex=function(h,s,l){s/=100;l/=100;var k=function(n){return(n+h/30)%12;};var a=s*Math.min(l,1-l);var f=function(n){return l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));};var to=function(x){return Math.round(x*255).toString(16).padStart(2,"0");};return("#"+to(f(0))+to(f(8))+to(f(4))).toUpperCase();};
var pal=function(){var base=Math.floor(Math.random()*360);var mode=$("pal-mode").value;var hues=[];if(mode==="analogous")hues=[-40,-20,0,20,40];else if(mode==="complementary")hues=[0,20,180,200,160];else if(mode==="triadic")hues=[0,120,240,30,150];else hues=[0,0,0,0,0];var lights=mode==="mono"?[22,38,52,68,84]:[32,45,55,65,78];var html="";hues.forEach(function(off,i){var hex=hslHex((base+off+360)%360,72,lights[i]);var dark=lights[i]<55;html+='<div class="swatch" data-hex="'+hex+'" style="background:'+hex+';color:'+(dark?"#fff":"#0A1128")+'" title="Click to copy">'+hex+"</div>";});$("pal-out").innerHTML=html;$("pal-out").querySelectorAll(".swatch").forEach(function(s){s.addEventListener("click",function(){copyText(s.getAttribute("data-hex"),null);s.textContent="Copied";setTimeout(function(){s.textContent=s.getAttribute("data-hex");},1200);});});};
palBtn.addEventListener("click",pal);$("pal-mode").addEventListener("change",pal);pal();}

/* image compressor */
var imgIn=$("img-input");
if(imgIn){var imgFile=null,imgURL=null;
imgIn.addEventListener("change",function(){imgFile=imgIn.files[0]||null;if(imgFile)$("img-out").innerHTML="Selected: <b>"+esc(imgFile.name)+"</b> ("+Math.round(imgFile.size/1024)+" KB). Choose quality, then compress.";});
$("img-quality").addEventListener("input",function(){$("img-q-val").textContent=$("img-quality").value+"%";});
$("img-go").addEventListener("click",function(){
  if(!imgFile){$("img-out").innerHTML="Please choose an image first.";return;}
  var q=parseInt($("img-quality").value,10)/100;
  var maxW=parseInt($("img-maxw").value,10)||1920;
  var url=URL.createObjectURL(imgFile);var img=new Image();
  img.onload=function(){
    var scale=Math.min(1,maxW/img.naturalWidth);
    var c=document.createElement("canvas");c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
    c.getContext("2d").drawImage(img,0,0,c.width,c.height);
    c.toBlob(function(blob){
      if(!blob){$("img-out").innerHTML="Compression failed in this browser.";return;}
      if(imgURL)URL.revokeObjectURL(imgURL);
      imgURL=URL.createObjectURL(blob);
      var saved=Math.max(0,Math.round((1-blob.size/imgFile.size)*100));
      $("img-out").innerHTML="Compressed: <b>"+Math.round(blob.size/1024)+" KB</b> (was "+Math.round(imgFile.size/1024)+" KB, saved "+saved+"%) &middot; "+c.width+"&times;"+c.height+'<br><a href="'+imgURL+'" download="lws-compressed.jpg" style="color:#FFB400;font-weight:800;text-decoration:underline">Download compressed image</a>';
      URL.revokeObjectURL(url);
    },"image/jpeg",q);
  };
  img.onerror=function(){$("img-out").innerHTML="That file could not be read as an image.";};
  img.src=url;
});}

/* QR generator */
var qrBtn=$("qr-gen");
if(qrBtn){var qrMake=function(){var t=$("qr-input").value.trim();if(!t){$("qr-out").innerHTML="Type a link or text first.";return;}try{var qr=LWSQR.drawToCanvas($("qr-canvas"),t,8);$("qr-out").innerHTML="QR ready (version "+qr.version+"). Point your phone camera at it to test, then download.";}catch(e){$("qr-out").innerHTML=esc(e.message);}};
qrBtn.addEventListener("click",qrMake);
$("qr-input").addEventListener("keydown",function(e){if(e.key==="Enter")qrMake();});
var qd=$("qr-download");if(qd)qd.addEventListener("click",function(){var a=document.createElement("a");a.href=$("qr-canvas").toDataURL("image/png");a.download="lws-qr-code.png";a.click();});
if($("qr-input").value)qrMake();}

/* typing speed test */
var tyIn=$("ty-input");
if(tyIn){
  var texts=["Learning a digital skill alongside your degree opens doors to freelancing, remote jobs and your own online business from home.",
  "Consistency beats intensity. Practice a little every day, build small projects, and share your work with the world.",
  "Video editors, designers and web developers are in demand everywhere. Start with the basics and keep improving step by step."];
  var target=texts[0],started=null,timerInt=null;
  var render=function(){var v=tyIn.value;var html="";for(var i=0;i<target.length;i++){var cls=i<v.length?(v[i]===target[i]?"ok":"bad"):(i===v.length?"cur":"");html+='<span class="'+cls+'">'+esc(target[i])+"</span>";}$("ty-text").innerHTML=html;};
  var finish=function(){clearInterval(timerInt);var mins=(Date.now()-started)/60000;var v=tyIn.value;var correct=0;for(var i=0;i<Math.min(v.length,target.length);i++)if(v[i]===target[i])correct++;var wpm=mins>0?Math.round((correct/5)/mins):0;var acc=v.length?Math.round(correct/v.length*100):0;$("ty-out").innerHTML="Speed: <b>"+wpm+" WPM</b> &middot; Accuracy: <b>"+acc+"%</b> &middot; Time: <b>"+Math.round(mins*60)+" sec</b>"+(wpm>=40?" — great speed!":wpm>=25?" — good, keep practicing.":" — practice daily, speed will come.");};
  tyIn.addEventListener("input",function(){if(!started&&tyIn.value.length){started=Date.now();timerInt=setInterval(function(){$("ty-time").textContent=Math.round((Date.now()-started)/1000)+"s";},500);}render();if(tyIn.value.length>=target.length)finish();});
  $("ty-reset").addEventListener("click",function(){target=texts[Math.floor(Math.random()*texts.length)];tyIn.value="";started=null;clearInterval(timerInt);$("ty-time").textContent="0s";$("ty-out").innerHTML="Start typing the text above. Timer starts on your first key.";render();tyIn.focus();});
  render();
}

/* percentage / GPA calculator */
var pctBtn=$("pct-go");
if(pctBtn){pctBtn.addEventListener("click",function(){var got=parseFloat($("pct-got").value),total=parseFloat($("pct-total").value);if(isNaN(got)||isNaN(total)||total<=0){$("pct-out").innerHTML="Enter obtained and total marks.";return;}var p=got/total*100;var grade=p>=90?"A+":p>=80?"A":p>=70?"B":p>=60?"C":p>=50?"D":"F";var gpa=Math.min(4,(p/100*4)).toFixed(2);$("pct-out").innerHTML="Percentage: <b>"+p.toFixed(2)+"%</b> &middot; Grade: <b>"+grade+"</b> &middot; Approx GPA: <b>"+gpa+" / 4.00</b>";});
var gpaBtn=$("gpa-go");
if(gpaBtn)gpaBtn.addEventListener("click",function(){var rows=$("gpa-rows").value.split("\n").map(function(s){return s.trim();}).filter(Boolean);var pts=0,hrs=0,err=false;rows.forEach(function(r){var m=r.split(/[,\s]+/);var g=parseFloat(m[0]),h=parseFloat(m[1]||"3");if(isNaN(g)||isNaN(h)){err=true;return;}pts+=g*h;hrs+=h;});if(err||!hrs){$("gpa-out").innerHTML="One subject per line, like: 3.7 3 (grade point, credit hours).";return;}$("gpa-out").innerHTML="Your GPA: <b>"+(pts/hrs).toFixed(2)+" / 4.00</b> over "+hrs+" credit hours.";});}

/* invoice generator */
var invAdd=$("inv-add");
if(invAdd){
  var rowsEl=$("inv-rows");
  function addRow(name,qty,price){var d=document.createElement("div");d.className="inv-row";d.innerHTML='<input type="text" aria-label="Item / service" value="'+esc(name||"")+'"><input type="number" min="0" step="any" aria-label="Qty" value="'+(qty||1)+'"><input type="number" min="0" step="any" aria-label="Price Rs" value="'+(price||"")+'"><button type="button" class="btn btn-navy btn-sm inv-del">Remove</button>';d.querySelector(".inv-del").addEventListener("click",function(){d.remove();});rowsEl.appendChild(d);}
  addRow("Web Development course",1,8000);addRow("",1,"");
  invAdd.addEventListener("click",function(){addRow("",1,"");});
  $("inv-go").addEventListener("click",function(){
    var from=$("inv-from").value.trim()||"Your Name",to=$("inv-to").value.trim()||"Client Name",no=$("inv-no").value.trim()||"INV-001";
    var date=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
    var total=0,trs="";
    rowsEl.querySelectorAll(".inv-row").forEach(function(r){var ins=r.querySelectorAll("input");var name=ins[0].value.trim();if(!name)return;var qty=parseFloat(ins[1].value)||0,price=parseFloat(ins[2].value)||0;var amt=qty*price;total+=amt;trs+="<tr><td>"+esc(name)+"</td><td>"+qty+"</td><td>Rs "+price.toLocaleString()+"</td><td>Rs "+amt.toLocaleString()+"</td></tr>";});
    if(!trs){$("inv-preview").innerHTML='<div class="tool-out">Add at least one item first.</div>';return;}
    $("inv-preview").innerHTML='<div style="border:2px solid #0A1128;border-radius:16px;padding:26px;margin-top:18px;background:#fff;color:#0B1430"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px"><div><h3 style="font-size:26px">INVOICE</h3><p>'+esc(no)+" &middot; "+date+'</p></div><div style="text-align:right"><b>'+esc(from)+'</b><p>Billed to: '+esc(to)+'</p></div></div><table class="inv-table"><tr><th>Item</th><th>Qty</th><th>Price</th><th>Amount</th></tr>'+trs+'<tr><td colspan="3" style="text-align:right"><b>Total</b></td><td><b>Rs '+total.toLocaleString()+'</b></td></tr></table><p style="margin-top:14px;color:#5B6474;font-size:13.5px">Generated free with LWS Skills Academy tools.</p></div>';
  });
  $("inv-print").addEventListener("click",function(){window.print();});
}

/* ===== skill finder quiz ===== */
var quizEl=$("quiz");
if(quizEl){
  var COURSES={
    web:{name:"Web Development",fee:"Rs 8,000",url:"courses/web-development.html",why:"You like building things and logic. Websites are the highest-demand freelance skill."},
    video:{name:"Video Editing",fee:"Rs 6,000",url:"courses/video-editing.html",why:"You think in visuals and stories. Every brand and YouTuber needs an editor."},
    design:{name:"Graphic Design",fee:"Rs 6,000",url:"courses/graphic-design.html",why:"You have an eye for colour and layout. Design work is everywhere, from posts to logos."},
    vibe:{name:"Vibe Coding",fee:"Rs 8,000",url:"courses/vibe-coding.html",why:"You want to build apps fast with AI tools, even without a coding background."},
    seo:{name:"SEO",fee:"Rs 5,000",url:"courses/seo.html",why:"You like strategy and data. SEO helps businesses get found on Google."},
    ai:{name:"AI Tools & More",fee:"Rs 5,000",url:"courses/ai-tools.html",why:"You want the fastest start. AI tools boost every job and study task."}
  };
  var Q=[
    {q:"What sounds most fun to you?",opts:[["Building a website people can visit",{web:3,vibe:1}],["Cutting a video that gets views",{video:3}],["Designing a logo or Instagram post",{design:3}],["Helping a business rank on Google",{seo:3,ai:1}]]},
    {q:"How do you feel about coding?",opts:[["I want to learn it properly",{web:3}],["Only with AI helping me",{vibe:3,ai:1}],["No coding, please",{video:2,design:2,seo:1}],["I have never tried it",{ai:2,vibe:1,seo:1}]]},
    {q:"Pick a tool you would enjoy using daily:",opts:[["VS Code / a code editor",{web:3,vibe:1}],["Premiere Pro / CapCut",{video:3}],["Photoshop / Canva",{design:3}],["ChatGPT and AI tools",{ai:3,vibe:2}]]},
    {q:"Your main goal right now?",opts:[["Freelancing income",{web:2,video:2,design:1}],["A remote job",{web:2,seo:2}],["Grow my own business / page",{seo:2,design:2,video:1}],["Work faster in studies and daily tasks",{ai:3}]]},
    {q:"How much time can you give daily?",opts:[["30 minutes",{ai:2,seo:1}],["1 hour",{design:2,video:1,seo:1}],["2 hours",{video:2,web:1,vibe:1}],["3+ hours, I am serious",{web:3,vibe:2}]]},
    {q:"What do you have to learn on?",opts:[["A laptop / PC",{web:2,video:2,design:1}],["Only a smartphone",{video:2,design:2,ai:1}],["Both phone and laptop",{vibe:2,seo:1,ai:1}],["Shared family computer",{seo:2,ai:2}]]},
    {q:"Which result would make you proudest?",opts:[["My own live website",{web:3}],["A video with 100k views",{video:3}],["A brand design people recognise",{design:3}],["My app built with AI",{vibe:3}]]},
    {q:"Pick your strongest side:",opts:[["Logic and problem solving",{web:2,seo:2}],["Creativity and visuals",{design:2,video:2}],["Writing and research",{seo:3,ai:1}],["Trying new technology first",{ai:2,vibe:2}]]}
  ];
  var step=0,scores={web:0,video:0,design:0,vibe:0,seo:0,ai:0};
  var qEl=$("quiz-q"),optsEl=$("quiz-opts"),bar=$("quiz-bar-fill"),prog=$("quiz-progress"),resEl=$("quiz-result");
  function renderQ(){
    if(step>=Q.length){renderResult();return;}
    prog.textContent="Question "+(step+1)+" of "+Q.length;
    bar.style.width=(step/Q.length*100)+"%";
    qEl.textContent=Q[step].q;
    optsEl.innerHTML="";
    Q[step].opts.forEach(function(o){
      var b=document.createElement("button");b.type="button";b.className="quiz-opt";b.textContent=o[0];
      b.addEventListener("click",function(){b.classList.add("sel");Object.keys(o[1]).forEach(function(k){scores[k]+=o[1][k];});setTimeout(function(){step++;renderQ();},220);});
      optsEl.appendChild(b);
    });
  }
  function renderResult(){
    bar.style.width="100%";prog.textContent="Your result";
    var ranked=Object.keys(scores).sort(function(a,b){return scores[b]-scores[a];});
    var top=COURSES[ranked[0]],second=COURSES[ranked[1]];
    qEl.textContent="Your best match: "+top.name;
    optsEl.innerHTML='<div class="tool-out" style="margin-top:0">'+esc(top.why)+'<br>Course fee: <b>'+top.fee+'</b> &middot; Live online classes &middot; Certificate<br><br>Also a strong match: <b>'+second.name+"</b> ("+second.fee+')</div>'
      +'<div class="hero-ctas" style="margin-top:22px"><a class="btn btn-gold" href="'+top.url+'">View '+top.name+' Course</a><a class="btn btn-outline" href="free-demo.html">Try Free Demo</a><a class="btn btn-wa" href="https://chat.whatsapp.com/DL4lwOCT4bGCfaIrNIeCOk" target="_blank" rel="noopener">Ask on WhatsApp</a></div>'
      +'<button type="button" class="btn btn-outline btn-sm" id="quiz-restart" style="margin-top:18px">Retake Quiz</button>';
    var r=$("quiz-restart");if(r)r.addEventListener("click",function(){step=0;Object.keys(scores).forEach(function(k){scores[k]=0;});renderQ();});
    if(resEl)resEl.textContent=top.name;
  }
  renderQ();
}
})();

/* CMS images (CEO photo etc.) from backend; empty = keep default */
(function(){try{fetch('https://lws-api-chi.vercel.app/api/cms').then(function(r){return r.json()}).then(function(d){var imgs=d&&d.cms&&d.cms.images;if(!imgs)return;Object.keys(imgs).forEach(function(k){if(!imgs[k])return;var key=k==='founder_img'?'ceo_image':k;document.querySelectorAll('[data-cms-img="'+key+'"]').forEach(function(el){el.src=imgs[k];});});}).catch(function(){});}catch(e){}})();
