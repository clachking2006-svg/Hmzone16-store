const cfg=window.HM,sb=supabase.createClient(cfg.url,cfg.key);
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>esc(s).replace(/\*(.+?)\*/g,"<span>$1</span>").replace(/\n/g,"<br>");
const T={
ar:{h1:"ملابس *Streetwear*\nصنعناها في الجزائر",hp:"تصاميم جريئة بجودة عالية، توصيل إلى 58 ولاية",cta:"تسوق الآن",u1:"الدفع عند الاستلام",u2:"توصيل لكل الولايات",u3:"صنع محلي",h2:"أحدث المنتجات",ft:"HM_ZONE 16 — Streetwear صنع في الجزائر",all:"الكل",prod:"منتج",col:"اللون",size:"المقاس",add:"أضف إلى السلة",inS:"متوفر",out:"نفد المخزون",pick:"اختر المقاس",left:"آخر قطع",sold:"نفد",cart:"السلة",empty:"السلة فارغة",order:"أكمل الطلب",name:"الاسم الكامل",ph:"رقم الهاتف",ph2:"رقم هاتف ثانٍ (اختياري)",wil:"الولاية",com:"البلدية",addr:"العنوان الكامل",ig:"حساب انستغرام (اختياري)",note:"ملاحظة للطلب (اختياري)",home:"للمنزل",desk:"للمكتب",sub:"المنتجات",dl:"التوصيل",tot:"المجموع",free:"مجاني",send:"تأكيد الطلب (الدفع عند الاستلام)",sending:"جارٍ الإرسال…",back:"رجوع",pickW:"اختر الولاية",pickC:"اختر البلدية",hasD:"مكتب متوفر",cur:"دج",fd:"توصيل مجاني للمكتب",fh:"توصيل مجاني للمنزل",req:"املأ كل الحقول المطلوبة",badph:"رقم الهاتف غير صحيح",okT:"تم استلام طلبك ✅",okP:"رقم طلبك",okS:"سنتصل بك قريبًا لتأكيد الطلب. الدفع عند الاستلام.",wa:"تواصل عبر واتساب",nodesk:"لا توجد مكاتب توصيل في هذه الولاية حاليًا",err:"تعذّر تحميل المتجر، حاول لاحقًا",none:"لا توجد منتجات في هذا التصنيف",loading:"جارٍ التحميل…",close:"إغلاق"},
fr:{h1:"Streetwear\n*fait en Algérie*",hp:"Des pièces audacieuses, livraison dans 58 wilayas",cta:"Acheter",u1:"Paiement à la livraison",u2:"Livraison partout",u3:"Fabrication locale",h2:"Nouveautés",ft:"HM_ZONE 16 — Streetwear fait en Algérie",all:"Tout",prod:"produits",col:"Couleur",size:"Taille",add:"Ajouter au panier",inS:"En stock",out:"Rupture de stock",pick:"Choisir la taille",left:"Derniers",sold:"Épuisé",cart:"Panier",empty:"Panier vide",order:"Commander",name:"Nom complet",ph:"Téléphone",ph2:"Téléphone 2 (optionnel)",wil:"Wilaya",com:"Commune",addr:"Adresse complète",ig:"Compte Instagram (optionnel)",note:"Note pour la commande (optionnel)",home:"À domicile",desk:"Stop desk",sub:"Articles",dl:"Livraison",tot:"Total",free:"Gratuite",send:"Confirmer (paiement à la livraison)",sending:"Envoi…",back:"Retour",pickW:"Choisir la wilaya",pickC:"Choisir la commune",hasD:"Bureau dispo",cur:"DA",fd:"Livraison gratuite au bureau",fh:"Livraison gratuite à domicile",req:"Remplissez tous les champs obligatoires",badph:"Numéro de téléphone invalide",okT:"Commande reçue ✅",okP:"Numéro de commande",okS:"Nous vous appellerons bientôt pour confirmer. Paiement à la livraison.",wa:"Contacter sur WhatsApp",nodesk:"Aucun bureau de livraison dans cette wilaya pour le moment",err:"Impossible de charger la boutique, réessayez plus tard",none:"Aucun produit dans cette catégorie",loading:"Chargement…",close:"Fermer"}};
let L=localStorage.getItem("hm_lang")||"ar",cat="all",D={cats:[],prods:[],wil:[],set:{},txt:{}},cart=[],cur=null,sel={col:null,s:null,i:0},step=0,ck={w:"",t:"home"},fv={},COM={},busy=false,done=null,tileLang=null;
try{cart=JSON.parse(localStorage.getItem("hm_cart")||"[]")}catch(e){cart=[]}
const tx=k=>(D.txt[k]&&D.txt[k][L])||T[L][k]||"";
const t=k=>T[L][k];
const m=n=>Number(n||0).toLocaleString(L=="ar"?"ar-DZ":"fr-FR")+" "+t("cur");
const toast=s=>{const e=$("ts");e.textContent=s;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),2800)};
const tee=f=>`<svg viewBox="0 0 120 110"><path d="M30 18 8 34l12 17 10-6v57h60V45l10 6 12-17-22-16c-6 10-16 15-30 15S36 28 30 18Z" fill="${f}" stroke="rgba(0,0,0,.18)" stroke-width="2"/></svg>`;
const KC={all:"#1e90ff",sweat:"#1e90ff",fast:"#0a5bd8",alfa:"#14161c"};
const ico=(k,f)=>{const s='stroke="rgba(0,0,0,.22)" stroke-width="2"',h="M42 12c4 9 10 13 18 13s14-4 18-13l22 13 10 27-15 6-5-9v51H30V49l-5 9-15-6 10-27Z";
if(k=="sweat")return `<svg viewBox="0 0 120 110"><path d="${h}" fill="${f}" ${s}/><path d="M46 12c2 14 8 20 14 20s12-6 14-20M42 82h36" fill="none" ${s}/></svg>`;
if(k=="alfa")return `<svg viewBox="0 0 120 110"><path d="${h}" fill="${f}" ${s}/><path d="M60 26v70" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 3" fill="none"/></svg>`;
if(k=="all")return `<svg viewBox="0 0 120 110"><path d="M30 18 8 34l12 17 10-6v57h60V45l10 6 12-17-22-16c-6 10-16 15-30 15S36 28 30 18Z" fill="${f}" ${s}/><text x="60" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Tajawal,sans-serif">HM</text></svg>`;
return tee(f)};
const SO=["XXS","XS","S","M","L","XL","XXL","3XL","4XL"],so=x=>SO.indexOf(x)<0?99:SO.indexOf(x);
const colors=p=>{const m=new Map();p.product_variants.forEach(v=>{if(!m.has(v.color_name))m.set(v.color_name,v.color_hex)});return[...m]};
const sizes=p=>[...new Set(p.product_variants.map(v=>v.size))].sort((a,b)=>so(a)-so(b)||a.localeCompare(b));
const imgs=(p,c)=>{const a=p.product_images.slice().sort((x,y)=>x.position-y.position),f=a.filter(i=>!i.color_name||i.color_name==c);return f.length?f:a};
const vOf=(p,c,s)=>p.product_variants.find(v=>v.color_name==c&&v.size==s);
const stockOf=p=>p.product_variants.reduce((a,v)=>a+v.stock,0);
const prod=id=>D.prods.find(p=>p.id==id);
const pic=(p,c)=>{const a=imgs(p,c);return a.length?`<img src="${esc(a[0].url)}" alt="${esc(p.name)}" loading="lazy">`:tee((colors(p)[0]||[0,"#1e90ff"])[1])};
function op(id){["ps","cs"].forEach(x=>$(x).classList.toggle("on",x==id));$("ov").classList.toggle("on",!!id)}
const save=()=>localStorage.setItem("hm_cart",JSON.stringify(cart));
const cnt=()=>cart.reduce((a,b)=>a+b.q,0);

async function load(){
 try{
  const [c,p,w,s,x]=await Promise.all([
   sb.from("categories").select("*").eq("is_active",true).order("position"),
   sb.from("products").select("*,product_variants(*),product_images(*)").eq("is_active",true).order("created_at",{ascending:false}),
   sb.from("wilayas").select("*").eq("is_active",true).order("code"),
   sb.from("settings").select("*"),
   sb.from("site_content").select("*")]);
  if(c.error||p.error||w.error)throw (c.error||p.error||w.error);
  D.cats=c.data||[];D.prods=p.data||[];D.wil=w.data||[];
  (s.data||[]).forEach(r=>D.set[r.key]=r.value);
  (x.data||[]).forEach(r=>D.txt[r.key]=r);
  cart=cart.filter(i=>{const q=prod(i.pid);return q&&q.product_variants.some(v=>v.id==i.v)});save();
 }catch(e){console.error(e);$("grid").innerHTML=`<p style="grid-column:1/-1;text-align:center;color:var(--mute);padding:30px">${t("err")}</p>`;return}
 paint();
}
function paint(){
 document.documentElement.lang=L;document.documentElement.dir=L=="ar"?"rtl":"ltr";
 $("lg").textContent=L=="ar"?"FR":"عربي";
 const logo=D.set.logo_url||"logo.png";$("lo1").src=logo;$("lo2").src=logo;$("sn").textContent=D.set.store_name||"HM_ZONE 16";
 $("h1").innerHTML=fmt(tx("h1"));$("hp").textContent=tx("hp");$("cta").textContent=tx("cta");
 $("usp").innerHTML=`<i>${esc(tx("u1"))}</i><i>${esc(tx("u2"))}</i><i>${esc(tx("u3"))}</i>`;
 $("h2").textContent=tx("h2");$("ft").textContent=tx("ft");
 const wa=(D.set.whatsapp||"").replace(/\D/g,""),ig=(D.set.instagram||"").replace(/^@/,"");
 $("wa").style.display=wa?"":"none";$("wa").href="https://wa.me/"+wa;$("ig").style.display=ig?"":"none";$("ig").href="https://instagram.com/"+ig;
 const tiles=[{id:"all",n:t("all"),img:null,slug:"all",c:D.prods.length}].concat(D.cats.map(c=>({id:String(c.id),n:L=="ar"?c.name_ar:c.name_fr,img:c.image_url,slug:c.slug,c:D.prods.filter(p=>p.category_id==c.id).length})));
 if(tileLang!=L+D.cats.length){tileLang=L+D.cats.length;
  $("cats").innerHTML=tiles.map((k,i)=>`<button class="ctile" data-k="${k.id}" style="animation-delay:${i*90}ms" onclick="pickCat('${k.id}')"><div class="im" style="animation-delay:${i*400}ms">${k.img?`<img src="${esc(k.img)}" alt="" loading="lazy">`:ico(k.slug,KC[k.slug]||"#1e90ff")}</div><b>${esc(k.n)}</b><small>${k.c} ${t("prod")}</small></button>`).join("")}
 document.querySelectorAll(".ctile").forEach(e=>e.classList.toggle("on",e.dataset.k==cat));
 const list=D.prods.filter(p=>cat=="all"||String(p.category_id)==cat);
 $("grid").innerHTML=list.length?list.map(p=>{const sold=stockOf(p)<1,old=p.old_price>p.sale_price;return `<div class="card" onclick="show(${p.id})"><div class="pic">${sold?`<span class="tag" style="background:#555">${t("sold")}</span>`:old?`<span class="tag">-${Math.round((1-p.sale_price/p.old_price)*100)}%</span>`:""}${pic(p,null)}</div><div class="info"><h3>${esc(p.name)}</h3><div class="price">${m(p.sale_price)}${old?`<s>${m(p.old_price)}</s>`:""}</div><div class="dots">${colors(p).map(c=>`<span class="dot" style="background:${esc(c[1])}"></span>`).join("")}</div></div></div>`}).join(""):`<p style="grid-column:1/-1;text-align:center;color:var(--mute);padding:30px">${t("none")}</p>`;
 io();$("cn").textContent=cnt();
 if(cur&&$("ps").classList.contains("on"))show(cur.id,1);
 if($("cs").classList.contains("on"))draw();
}
function io(){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.1});document.querySelectorAll(".card").forEach((c,i)=>{c.style.transitionDelay=Math.min(i,8)*70+"ms";o.observe(c)})}
function pickCat(k){cat=k;paint();$("h2").scrollIntoView({behavior:"smooth"})}
function show(id,keep){
 const p=prod(id);if(!p)return;
 if(!keep||!cur||cur.id!=id){sel={col:(colors(p)[0]||[null])[0],s:null,i:0}}
 cur=p;const v=sel.s?vOf(p,sel.col,sel.s):null,a=imgs(p,sel.col),main=a[sel.i]||a[0];
 const fdm=p.free_delivery_desk?`<span class="fd">${t("fd")}</span>`:"",fhm=p.free_delivery_home?`<span class="fd">${t("fh")}</span>`:"";
 const old=p.old_price>p.sale_price;
 $("ps").innerHTML=`<button class="x" onclick="op()">✕</button>
 <div class="pic big">${main?`<img src="${esc(main.url)}" alt="${esc(p.name)}">`:tee((colors(p).find(c=>c[0]==sel.col)||[0,"#1e90ff"])[1])}</div>
 ${a.length>1?`<div class="row" style="margin-bottom:10px">${a.map((x,i)=>`<button class="th ${i==sel.i?"on":""}" onclick="sel.i=${i};show(${id},1)"><img src="${esc(x.url)}" alt="" loading="lazy"></button>`).join("")}</div>`:""}
 <h3 style="font-size:20px">${esc(p.name)}</h3>
 <div class="price" style="font-size:20px">${m(p.sale_price)}${old?`<s>${m(p.old_price)}</s>`:""}</div>${fdm} ${fhm}
 ${p.description?`<p style="color:var(--mute);margin-top:10px;white-space:pre-line;font-size:14px">${esc(p.description)}</p>`:""}
 <div class="lbl">${t("col")}: ${esc(sel.col||"")}</div><div class="row">${colors(p).map(c=>`<button class="sw ${c[0]==sel.col?"on":""}" title="${esc(c[0])}" style="background:${esc(c[1])}" onclick="sel.col=this.title;sel.s=null;sel.i=0;show(${id},1)"></button>`).join("")}</div>
 <div class="lbl">${t("size")}</div><div class="row">${sizes(p).map(z=>{const q=vOf(p,sel.col,z);return `<button class="sz ${sel.s==z?"on":""}" ${q&&q.stock>0?"":"disabled"} onclick="sel.s='${esc(z)}';show(${id},1)">${esc(z)}</button>`}).join("")}</div>
 <div style="margin:12px 0;min-height:22px">${!v?"":v.stock>0?`<span class="ok">● ${t("inS")}${v.stock<=v.low_stock_alert?` — ${t("left")} (${v.stock})`:""}</span>`:`<span class="no">● ${t("out")}</span>`}</div>
 <button class="btn" style="width:100%" onclick="add()">${sel.s?t("add"):t("pick")}</button>`;
 op("ps")}
function add(){
 if(!sel.s)return toast(t("pick"));const v=vOf(cur,sel.col,sel.s);if(!v||v.stock<1)return;
 const k=cart.find(i=>i.v==v.id);if(k){if(k.q>=v.stock)return toast(t("out"));k.q++}else cart.push({v:v.id,pid:cur.id,q:1});
 save();done=null;step=0;paint();draw();op("cs")}
const line=i=>{const p=prod(i.pid),v=p&&p.product_variants.find(x=>x.id==i.v);return p&&v?{p,v}:null};
function qty(x,d){const i=cart[x],l=line(i);if(!l)return;const n=i.q+d;if(n<1)cart.splice(x,1);else if(n<=l.v.stock)i.q=n;else toast(t("out"));save();paint();draw()}
const dlv=()=>{const w=D.wil.find(x=>x.code==ck.w);if(!w)return null;const f=cart.some(i=>{const l=line(i);return l&&(ck.t=="desk"?l.p.free_delivery_desk:l.p.free_delivery_home)});return f?0:ck.t=="desk"?w.desk_price:w.home_price};
const inp=(k,ph,ex="")=>`<input value="${esc(fv[k])}" placeholder="${ph}" oninput="fv.${k}=this.value" ${ex}>`;
async function setW(c){ck.w=c;fv.commune="";if(c&&!COM[c]){const r=await sb.from("communes").select("*").eq("wilaya_code",c).order("name_fr");COM[c]=r.data||[]}const w=D.wil.find(x=>x.code==c);if(w&&!w.has_desk&&ck.t=="desk")ck.t="home";draw()}
function draw(){
 let h=`<button class="x" onclick="op()">✕</button><h3 style="font-size:20px;margin-bottom:8px">${t("cart")}</h3>`;
 if(done){$("cs").innerHTML=h+`<div style="text-align:center;padding:24px 0"><div style="font-size:22px;font-weight:800">${t("okT")}</div><p style="margin:10px 0;color:var(--mute)">${t("okP")}: <b style="color:var(--ink)">#${done}</b></p><p style="color:var(--mute);font-size:14px">${t("okS")}</p><a class="btn" style="display:inline-block;margin-top:16px;text-decoration:none" href="https://wa.me/${(D.set.whatsapp||"").replace(/\D/g,"")}" target="_blank" rel="noopener">${t("wa")}</a></div>`;op("cs");return}
 const rows=cart.map((i,x)=>({i,x,l:line(i)})).filter(r=>r.l);
 if(!rows.length)h+=`<p style="color:var(--mute);padding:20px 0">${t("empty")}</p>`;
 else{
  const sub=rows.reduce((a,r)=>a+r.l.p.sale_price*r.i.q,0);
  h+=rows.map(({i,x,l})=>`<div class="ci"><div class="ti">${pic(l.p,l.v.color_name)}</div><div><b>${esc(l.p.name)}</b><br><small style="color:var(--mute)">${esc(l.v.color_name)} · ${esc(l.v.size)}</small><div class="qt"><button onclick="qty(${x},-1)">−</button><span>${i.q}</span><button onclick="qty(${x},1)">+</button></div></div><b>${m(l.p.sale_price*i.q)}</b></div>`).join("");
  if(step==0)h+=`<div class="sum t"><span>${t("sub")}</span><span>${m(sub)}</span></div><button class="btn" style="width:100%;margin-top:14px" onclick="step=1;draw()">${t("order")}</button>`;
  else{
   const w=D.wil.find(x=>x.code==ck.w),cm=COM[ck.w]||[],d=dlv(),noDeskAny=w&&ck.t=="desk"&&cm.length&&!cm.some(c=>c.has_desk);
   const opts=cm.filter(c=>ck.t=="home"||c.has_desk);
   h+=`<div style="height:12px"></div>${inp("name",t("name"),'autocomplete="name"')}${inp("ph",t("ph"),'inputmode="tel" autocomplete="tel"')}${inp("ph2",t("ph2"),'inputmode="tel"')}
   <select onchange="setW(this.value)"><option value="">${t("pickW")}</option>${D.wil.map(x=>`<option value="${x.code}" ${ck.w==x.code?"selected":""}>${x.code} - ${esc(L=="ar"?x.name_ar:x.name_fr)}</option>`).join("")}</select>
   <div class="tg"><button class="${ck.t=="home"?"on":""}" onclick="ck.t='home';draw()">🏠 ${t("home")}</button><button class="${ck.t=="desk"?"on":""}" ${w&&!w.has_desk?"disabled":""} onclick="ck.t='desk';fv.commune='';draw()">🏢 ${t("desk")}</button></div>
   ${w&&!w.has_desk?`<p style="font-size:12px;color:var(--mute);margin:-4px 0 8px">${t("nodesk")}</p>`:""}
   ${cm.length?`<select onchange="fv.commune=this.value"><option value="">${t("pickC")}</option>${opts.map(c=>{const n=L=="ar"?c.name_ar:c.name_fr;return `<option value="${esc(n)}" ${fv.commune==n?"selected":""}>${esc(n)}${ck.t=="home"&&c.has_desk?" — 🏢 "+t("hasD"):""}</option>`}).join("")}</select>${noDeskAny?`<p style="font-size:12px;color:var(--mute);margin:-4px 0 8px">${t("nodesk")}</p>`:""}`:inp("commune",t("com"))}
   ${inp("addr",t("addr"))}${inp("ig",t("ig"),'dir="ltr" autocapitalize="none"')}<textarea placeholder="${t("note")}" oninput="fv.note=this.value">${esc(fv.note)}</textarea>
   <div class="sum"><span>${t("sub")}</span><span>${m(sub)}</span></div><div class="sum"><span>${t("dl")}</span><span>${d===null?"—":d===0?t("free"):m(d)}</span></div><div class="sum t"><span>${t("tot")}</span><span>${m(sub+(d||0))}</span></div>
   <button class="btn" id="sb" style="width:100%;margin-top:14px" onclick="send()">${t("send")}</button><button style="width:100%;margin-top:8px;color:var(--mute)" onclick="step=0;draw()">${t("back")}</button>`}}
 $("cs").innerHTML=h;op("cs")}
async function send(){
 if(busy)return;const ph=(fv.ph||"").replace(/[\s.-]/g,"");
 if(!(fv.name||"").trim()||!ck.w||!(fv.commune||"").trim()||!(fv.addr||"").trim()||!ph)return toast(t("req"));
 if(!/^(0|\+?213)?[567]\d{8}$/.test(ph))return toast(t("badph"));
 busy=true;const b=$("sb");b.disabled=true;b.textContent=t("sending");
 const {data,error}=await sb.rpc("place_order",{p_name:fv.name,p_phone:ph,p_wilaya:+ck.w,p_commune:fv.commune,p_address:fv.addr,p_delivery_type:ck.t,p_items:cart.map(i=>({variant_id:i.v,qty:i.q})),p_phone2:fv.ph2||null,p_instagram:fv.ig||null,p_note:fv.note||null});
 busy=false;
 if(error){toast(error.message||t("err"));b.disabled=false;b.textContent=t("send");await load();return}
 done=data;cart=[];save();step=0;paint();draw()}
$("ov").onclick=()=>op();$("cb").onclick=()=>{done=null;step=0;draw()};$("cta").onclick=()=>$("h2").scrollIntoView({behavior:"smooth"});
$("lg").onclick=()=>{L=L=="ar"?"fr":"ar";localStorage.setItem("hm_lang",L);paint()};
$("h2").textContent=t("loading");
(function(){const c=$("bg"),x=c.getContext("2d");let W,H,D,raf,last=-100;const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,dots=[];
function rs(){D=Math.min(devicePixelRatio||1,1.5);W=c.width=innerWidth*D;H=c.height=innerHeight*D;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px"}
rs();addEventListener("resize",rs);
for(let i=0;i<46;i++)dots.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*3.2,s:.012+Math.random()*.05,a:Math.random()*6.28,o:.15+Math.random()*.45});
const orbs=[[.2,.2,.55,0],[.85,.45,.5,2],[.3,.9,.6,4]];
function fr(t){raf=requestAnimationFrame(fr);if(t-last<33)return;last=t;
x.clearRect(0,0,W,H);
orbs.forEach(o=>{const px=(o[0]+Math.sin(t/9000+o[3])*.12)*W,py=(o[1]+Math.cos(t/11000+o[3])*.1)*H,r=o[2]*Math.max(W,H)*.6;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,"rgba(30,144,255,.20)");g.addColorStop(1,"rgba(30,144,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H)});
dots.forEach(d=>{d.y-=d.s/60;d.x+=Math.sin(t/3000+d.a)*.0004;if(d.y<-.02){d.y=1.02;d.x=Math.random()}const px=d.x*W,py=d.y*H,r=d.r*D,g=x.createRadialGradient(px,py,0,px,py,r*3);g.addColorStop(0,`rgba(60,160,255,${d.o})`);g.addColorStop(1,"rgba(60,160,255,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,r*3,0,6.283);x.fill()})}
if(rm){fr(0);cancelAnimationFrame(raf)}else raf=requestAnimationFrame(fr);
document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&!rm)raf=requestAnimationFrame(fr)})})();
load();
