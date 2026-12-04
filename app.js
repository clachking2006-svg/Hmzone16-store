/* HM_ZONE 16 — واجهة المتجر */
const cfg=window.HM,sb=supabase.createClient(cfg.url,cfg.key);
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>esc(s).replace(/\*(.+?)\*/g,"<span>$1</span>").replace(/\n/g,"<br>");
const T={
ar:{h1:"ملابس *Streetwear*\nصنعناها في الجزائر",hp:"تصاميم جريئة بجودة عالية، توصيل إلى 58 ولاية",cta:"تسوق الآن",u1:"الدفع عند الاستلام",u2:"توصيل لكل الولايات",u3:"صنع محلي",h2:"أحدث المنتجات",ft:"HM_ZONE 16 — Streetwear صنع في الجزائر",all:"الكل",prod:"منتج",col:"اللون",size:"المقاس",add:"أضف إلى السلة",inS:"متوفر",out:"نفد المخزون",pick:"اختر المقاس",left:"آخر قطع",sold:"نفد",cart:"السلة",empty:"السلة فارغة",order:"أكمل الطلب",name:"الاسم الكامل",ph:"رقم الهاتف",ph2:"رقم هاتف ثانٍ (اختياري)",wil:"الولاية",com:"البلدية",addr:"العنوان الكامل",ig:"حساب انستغرام (اختياري)",note:"ملاحظة للطلب (اختياري)",home:"للمنزل",desk:"للمكتب",sub:"المنتجات",dl:"التوصيل",tot:"المجموع",free:"مجاني",send:"تأكيد الطلب (الدفع عند الاستلام)",sending:"جارٍ الإرسال…",back:"رجوع",pickW:"اختر الولاية",pickC:"اختر البلدية",hasD:"مكتب متوفر",cur:"دج",fd:"توصيل مجاني للمكتب",fh:"توصيل مجاني للمنزل",req:"املأ كل الحقول المطلوبة",badph:"رقم الهاتف غير صحيح",okT:"تم استلام طلبك ✅",okP:"رقم طلبك",okS:"سنتصل بك قريبًا لتأكيد الطلب. الدفع عند الاستلام.",wa:"تواصل عبر واتساب",nodesk:"لا توجد مكاتب توصيل في هذه الولاية حاليًا",err:"تعذّر تحميل المتجر، حاول لاحقًا",none:"لا توجد منتجات في هذا التصنيف",loading:"جارٍ التحميل…",close:"إغلاق",
 m_home:"الرئيسية",m_shop:"المتجر",m_fav:"المفضلة",m_track:"تتبع طلبك",m_contact:"تواصل معنا",srch:"ابحث عن منتجات…",cth:"تسوّق حسب التصنيف",noRes:"لا توجد نتائج",favE:"لم تضف أي منتج إلى المفضلة بعد",favA:"أضيف إلى المفضلة ❤️",favR:"أزيل من المفضلة",details:"التفاصيل",addS:"أضف",added:"أضيف إلى السلة ✅",
 trT:"تتبع طلبك",trN:"رقم الطلب",trP:"رقم الهاتف المستعمل في الطلب",trB:"تتبّع",trNo:"لم نجد طلبًا بهذا الرقم وهذا الهاتف",trErr:"خدمة التتبع غير متاحة حاليًا",trk:"رقم الشحنة",ordOn:"بتاريخ",
 s_new:"تم استلام الطلب",s_confirming:"قيد التأكيد",s_preparing:"قيد التحضير",s_shipped:"تم الشحن",s_delivered:"تم التسليم",s_cancelled:"ملغى",s_returned:"مرتجع",
 ctT:"تواصل معنا",ctPh:"اتصل بنا",ctWa:"راسلنا على واتساب",ctIg:"تابعنا على انستغرام",ctS:"نرد عليك في أقرب وقت",pickCs:"ابحث عن البلدية…",badC:"اختر البلدية من القائمة",results:"نتيجة"},
fr:{h1:"Streetwear\n*fait en Algérie*",hp:"Des pièces audacieuses, livraison dans 58 wilayas",cta:"Acheter",u1:"Paiement à la livraison",u2:"Livraison partout",u3:"Fabrication locale",h2:"Nouveautés",ft:"HM_ZONE 16 — Streetwear fait en Algérie",all:"Tout",prod:"produits",col:"Couleur",size:"Taille",add:"Ajouter au panier",inS:"En stock",out:"Rupture de stock",pick:"Choisir la taille",left:"Derniers",sold:"Épuisé",cart:"Panier",empty:"Panier vide",order:"Commander",name:"Nom complet",ph:"Téléphone",ph2:"Téléphone 2 (optionnel)",wil:"Wilaya",com:"Commune",addr:"Adresse complète",ig:"Compte Instagram (optionnel)",note:"Note pour la commande (optionnel)",home:"À domicile",desk:"Stop desk",sub:"Articles",dl:"Livraison",tot:"Total",free:"Gratuite",send:"Confirmer (paiement à la livraison)",sending:"Envoi…",back:"Retour",pickW:"Choisir la wilaya",pickC:"Choisir la commune",hasD:"Bureau dispo",cur:"DA",fd:"Livraison gratuite au bureau",fh:"Livraison gratuite à domicile",req:"Remplissez tous les champs obligatoires",badph:"Numéro de téléphone invalide",okT:"Commande reçue ✅",okP:"Numéro de commande",okS:"Nous vous appellerons bientôt pour confirmer. Paiement à la livraison.",wa:"Contacter sur WhatsApp",nodesk:"Aucun bureau de livraison dans cette wilaya pour le moment",err:"Impossible de charger la boutique, réessayez plus tard",none:"Aucun produit dans cette catégorie",loading:"Chargement…",close:"Fermer",
 m_home:"Accueil",m_shop:"Boutique",m_fav:"Favoris",m_track:"Suivre ma commande",m_contact:"Contact",srch:"Rechercher des produits…",cth:"Acheter par catégorie",noRes:"Aucun résultat",favE:"Aucun produit en favori pour l'instant",favA:"Ajouté aux favoris ❤️",favR:"Retiré des favoris",details:"Détails",addS:"Ajouter",added:"Ajouté au panier ✅",
 trT:"Suivre ma commande",trN:"Numéro de commande",trP:"Téléphone utilisé pour la commande",trB:"Suivre",trNo:"Aucune commande trouvée avec ce numéro et ce téléphone",trErr:"Le suivi n'est pas disponible pour le moment",trk:"N° de suivi",ordOn:"le",
 s_new:"Commande reçue",s_confirming:"En confirmation",s_preparing:"En préparation",s_shipped:"Expédiée",s_delivered:"Livrée",s_cancelled:"Annulée",s_returned:"Retournée",
 ctT:"Contactez-nous",ctPh:"Appelez-nous",ctWa:"Écrivez-nous sur WhatsApp",ctIg:"Suivez-nous sur Instagram",ctS:"Nous répondons au plus vite",pickCs:"Rechercher la commune…",badC:"Choisissez la commune dans la liste",results:"résultat(s)"}};
let L=localStorage.getItem("hm_lang")||"ar",cat="all",D={cats:[],prods:[],wil:[],set:{},txt:{},hero:[]},cart=[],fav=[],cur=null,sel={col:null,s:null,i:0},step=0,ck={w:"",t:"home"},fv={},COM={},busy=false,done=null,tileLang=null,loaded=false,gsMode=null,trk={n:"",p:"",r:null,busy:false};
try{cart=JSON.parse(localStorage.getItem("hm_cart")||"[]")}catch(e){cart=[]}
try{fav=JSON.parse(localStorage.getItem("hm_fav")||"[]")}catch(e){fav=[]}
const tx=k=>(D.txt[k]&&D.txt[k][L])||T[L][k]||"";
const t=k=>T[L][k];
const m=n=>Number(n||0).toLocaleString(L=="ar"?"ar-DZ":"fr-FR")+" "+t("cur");
let tT;const toast=s=>{const e=$("ts");e.textContent=s;e.classList.add("on");clearTimeout(tT);tT=setTimeout(()=>e.classList.remove("on"),2600)};

/* ---------- icons ---------- */
const I={
 x:'<svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 heart:'<svg class="i" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5C19 15.6 12 20 12 20Z"/></svg>',
 bag:'<svg class="i" viewBox="0 0 24 24"><path d="M6 7h12l1 14H5L6 7Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>',
 eye:'<svg class="i" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
 home:'<svg class="i" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/></svg>',
 shop:'<svg class="i" viewBox="0 0 24 24"><path d="M3 9h18l-1.5-5h-15Z"/><path d="M4 9v11h16V9M9 20v-6h6v6"/></svg>',
 truck:'<svg class="i" viewBox="0 0 24 24"><path d="M1 5h13v11H1zM14 9h4l4 4v3h-8"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
 chat:'<svg class="i" viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5.5A8 8 0 1 1 21 12Z"/></svg>',
 phone:'<svg class="i" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
 wa:'<svg class="i" viewBox="0 0 24 24"><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.2Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2-1.5 1Z"/></svg>',
 ig:'<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
 search:'<svg class="i" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 down:'<svg class="i" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>'};
const tee=f=>`<svg viewBox="0 0 120 110"><path d="M30 18 8 34l12 17 10-6v57h60V45l10 6 12-17-22-16c-6 10-16 15-30 15S36 28 30 18Z" fill="${f}" stroke="rgba(0,0,0,.18)" stroke-width="2"/></svg>`;
const KC={all:"#1e90ff",sweat:"#1e90ff",fast:"#0a5bd8",alfa:"#14161c"};
const ico=(k,f)=>{const s='stroke="rgba(0,0,0,.22)" stroke-width="2"',h="M42 12c4 9 10 13 18 13s14-4 18-13l22 13 10 27-15 6-5-9v51H30V49l-5 9-15-6 10-27Z";
if(k=="sweat")return `<svg viewBox="0 0 120 110"><path d="${h}" fill="${f}" ${s}/><path d="M46 12c2 14 8 20 14 20s12-6 14-20M42 82h36" fill="none" ${s}/></svg>`;
if(k=="alfa")return `<svg viewBox="0 0 120 110"><path d="${h}" fill="${f}" ${s}/><path d="M60 26v70" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 3" fill="none"/></svg>`;
if(k=="all")return `<svg viewBox="0 0 120 110"><path d="M30 18 8 34l12 17 10-6v57h60V45l10 6 12-17-22-16c-6 10-16 15-30 15S36 28 30 18Z" fill="${f}" ${s}/><text x="60" y="72" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" font-family="Tajawal,sans-serif">HM</text></svg>`;
return tee(f)};

/* ---------- product helpers ---------- */
const SO=["XXS","XS","S","M","L","XL","XXL","3XL","4XL"],so=x=>SO.indexOf(x)<0?99:SO.indexOf(x);
const colors=p=>{const m=new Map();p.product_variants.forEach(v=>{if(!m.has(v.color_name))m.set(v.color_name,v.color_hex)});return[...m]};
const sizes=p=>[...new Set(p.product_variants.map(v=>v.size))].sort((a,b)=>so(a)-so(b)||a.localeCompare(b));
const imgs=(p,c)=>{const a=p.product_images.slice().sort((x,y)=>x.position-y.position),f=a.filter(i=>!i.color_name||i.color_name==c);return f.length?f:a};
const vOf=(p,c,s)=>p.product_variants.find(v=>v.color_name==c&&v.size==s);
const stockOf=p=>p.product_variants.reduce((a,v)=>a+v.stock,0);
const prod=id=>D.prods.find(p=>p.id==id);
const catName=id=>{const c=D.cats.find(x=>x.id==id);return c?(L=="ar"?c.name_ar:c.name_fr):""};
const pic=(p,c)=>{const a=imgs(p,c);return a.length?`<img src="${esc(a[0].url)}" alt="${esc(p.name)}" loading="lazy" decoding="async">`:tee((colors(p)[0]||[0,"#1e90ff"])[1])};
const save=()=>localStorage.setItem("hm_cart",JSON.stringify(cart));
const saveFav=()=>localStorage.setItem("hm_fav",JSON.stringify(fav));
const cnt=()=>cart.reduce((a,b)=>a+b.q,0);
const waNum=()=>(D.set.whatsapp||"213674763048").replace(/\D/g,"");
const phNum=()=>{const w=waNum();return w.startsWith("213")?"0"+w.slice(3):w};
const isFav=id=>fav.includes(+id);

/* ---------- overlays ---------- */
const PANELS=["ps","cs","gs","dr"];
function op(id){PANELS.forEach(x=>$(x).classList.toggle("on",x==id));$("ov").classList.toggle("on",!!id);document.body.style.overflow=id?"hidden":"";$("dr").setAttribute("aria-hidden",id=="dr"?"false":"true");if(id!="gs")gsMode=null}

/* ---------- load ---------- */
async function load(){
 try{
  const [c,p,w,s,x,hi]=await Promise.all([
   sb.from("categories").select("*").eq("is_active",true).order("position"),
   sb.from("products").select("*,product_variants(*),product_images(*)").eq("is_active",true).order("created_at",{ascending:false}),
   sb.from("wilayas").select("*").eq("is_active",true).order("code"),
   sb.from("settings").select("*"),
   sb.from("site_content").select("*"),
   sb.from("hero_images").select("*").eq("is_active",true).order("position").order("id")]);
  if(c.error||p.error||w.error)throw (c.error||p.error||w.error);
  D.cats=c.data||[];D.prods=p.data||[];D.wil=w.data||[];
  (s.data||[]).forEach(r=>D.set[r.key]=r.value);
  (x.data||[]).forEach(r=>D.txt[r.key]=r);
  D.hero=hi&&!hi.error?(hi.data||[]):[];
  welcomeSync();
  cart=cart.filter(i=>{const q=prod(i.pid);return q&&q.product_variants.some(v=>v.id==i.v)});save();
  loaded=true;
 }catch(e){console.error(e);$("grid").innerHTML=`<p class="empty">${t("err")}</p>`;return}
 paint();
}

/* ---------- main paint ---------- */
function paint(){
 document.documentElement.lang=L;document.documentElement.dir=L=="ar"?"rtl":"ltr";
 $("lg").textContent=L=="ar"?"FR":"عربي";
 const logo=D.set.logo_url||"logo.png";["lo1","lo2","lo3"].forEach(i=>$(i).src=logo);$("sn").textContent=D.set.store_name||"HM_ZONE 16";
 $("h1").innerHTML=fmt(tx("h1"));$("hp").textContent=tx("hp");$("cta").textContent=tx("cta");
 const u=[tx("u1"),tx("u2"),tx("u3")].filter(Boolean);
 $("usp").innerHTML=u.map(x=>`<i>${esc(x)}</i>`).join("");
 const an=[D.set.store_name||"HM_ZONE 16"].concat(u).map(x=>`<span>${esc(x)}</span>`).join("");$("annt").innerHTML=an+an+an+an;
 $("h2").textContent=tx("h2");$("ft").textContent=tx("ft");$("cth").textContent=t("cth");
 $("bn1").textContent=t("m_home");$("bn2").textContent=t("m_shop");$("bn3").textContent=t("cart");
 const wa=waNum(),ig=(D.set.instagram||"").replace(/^@/,""),ph=phNum();
 $("wa").href=$("bnwa").href="https://wa.me/"+wa;$("ig").style.display=ig?"":"none";$("ig").href="https://instagram.com/"+ig;
 $("phb").href=$("ph").href="tel:"+ph;$("ph").textContent=ph;
 $("dsi").placeholder=t("srch");
 drawNav();
 $("soc").innerHTML=`<a href="tel:${esc(ph)}" aria-label="phone">${I.phone}</a><a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>${ig?`<a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>`:""}`;
 drawFeat();
 const tiles=[{id:"all",n:t("all"),img:D.set.all_cat_image||null,slug:"all",c:D.prods.length}].concat(D.cats.map(c=>({id:String(c.id),n:L=="ar"?c.name_ar:c.name_fr,img:c.image_url,slug:c.slug,c:D.prods.filter(p=>p.category_id==c.id).length})));
 if(tileLang!=L+D.cats.length+"|"+D.prods.length+"|"+(D.set.all_cat_image||"")){tileLang=L+D.cats.length+"|"+D.prods.length+"|"+(D.set.all_cat_image||"");
  $("cats").innerHTML=tiles.map(k=>`<button class="ctile" data-k="${k.id}" onclick="pickCat('${k.id}')"><div class="im">${k.img?`<img src="${esc(k.img)}" alt="" loading="lazy">`:ico(k.slug,KC[k.slug]||"#1e90ff")}</div><b>${esc(k.n)}</b><small>${k.c} ${t("prod")}</small></button>`).join("")}
 document.querySelectorAll(".ctile").forEach(e=>e.classList.toggle("on",e.dataset.k==cat));
 const list=D.prods.filter(p=>cat=="all"||String(p.category_id)==cat);
 $("pc").textContent=list.length+" "+t("prod");
 $("grid").innerHTML=list.length?list.map(cardH).join(""):`<p class="empty">${t("none")}</p>`;
 io();badges();
 if(cur&&$("ps").classList.contains("on"))show(cur.id,1);
 if($("cs").classList.contains("on"))draw();
 if(gsMode&&$("gs").classList.contains("on"))openG(gsMode,1);
}
function badges(){const n=cnt();["cn","cn2"].forEach(i=>{const e=$(i);e.textContent=n||"";n?e.removeAttribute("data-z"):e.setAttribute("data-z","")})}
function bump(){["cn","cn2"].forEach(i=>{const e=$(i);e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")})}
function drawNav(){
 const it=[["home",I.home,t("m_home")],["shop",I.shop,t("m_shop")],["fav",I.heart,t("m_fav"),fav.length],["track",I.truck,t("m_track")],["contact",I.chat,t("m_contact")]];
 $("nav").innerHTML=it.map(([k,ic,n,c])=>`<button onclick="navGo('${k}')">${ic}<span>${esc(n)}</span>${c?`<span class="cnt">${c}</span>`:""}</button>`).join("")}
function navGo(k){
 if(k=="home"){op();scrollTo({top:0,behavior:"smooth"});return}
 if(k=="shop"){op();cat="all";paint();setTimeout(()=>$("shop").scrollIntoView({behavior:"smooth"}),60);return}
 if(k=="cart"){done=null;step=0;draw();return}
 openG(k)}

/* hero: floating transparent images chosen in admin («الواجهة»); otherwise featured products */
function drawFeat(){
 if(D.hero.length){const h=D.hero.slice(0,6);$("feat").className="feat fl2 n"+h.length;
  $("feat").innerHTML=h.map((x,i)=>{const p=x.product_id&&prod(x.product_id);return`<div class="hi" style="animation-delay:${.15+i*.12}s,${i*.8}s;animation-duration:.9s,${5.5+i%3}s" ${p?`onclick="show(${p.id})" role="button"`:""}><img src="${esc(x.image_url)}" alt="${p?esc(p.name):""}" ${i<3?'fetchpriority="high"':'loading="lazy"'}>${p?`<span class="hl">${esc(p.name)} · ${m(p.sale_price)}</span>`:""}</div>`}).join("");return}
 $("feat").className="feat";
 let f=D.prods.filter(p=>p.is_featured).sort((a,b)=>(a.featured_position||0)-(b.featured_position||0));
 if(!f.length)f=D.prods.filter(p=>p.product_images.length);
 f=f.filter(p=>p.product_images.length).slice(0,6);
 if(f.length>3&&f.length<6)f=f.slice(0,3);
 $("feat").innerHTML=f.map((p,i)=>`<div class="fi" style="animation-delay:${.15+i*.12}s,${i*.7}s" onclick="show(${p.id})"><img src="${esc(imgs(p,null)[0].url)}" alt="${esc(p.name)}" ${i<3?'fetchpriority="high"':'loading="lazy"'}><div class="fl"><b>${esc(p.name)}</b><span>${m(p.sale_price)}</span></div></div>`).join("")}

function cardH(p){
 const sold=stockOf(p)<1,old=p.old_price>p.sale_price,fv_=isFav(p.id);
 return `<div class="card ${sold?"so":""}"><div class="pic" onclick="show(${p.id})">${sold?`<span class="tag gr">${t("sold")}</span>`:old?`<span class="tag">-${Math.round((1-p.sale_price/p.old_price)*100)}%</span>`:""}${pic(p,null)}</div>
 <button class="hrt ${fv_?"on":""}" aria-label="favorite" onclick="togFav(${p.id},this)">${I.heart}</button>
 <div class="info"><h3 onclick="show(${p.id})">${esc(p.name)}</h3><div class="price">${m(p.sale_price)}${old?`<s>${m(p.old_price)}</s>`:""}</div>
 <span class="st ${sold?"no":"ok"}">● ${sold?t("out"):t("inS")}</span>
 <div class="dots">${colors(p).slice(0,6).map(c=>`<span class="dot" style="background:${esc(c[1])}"></span>`).join("")}</div>
 <div class="ca"><button class="ad" ${sold?"disabled":""} onclick="quick(${p.id})">${I.bag}${t("addS")}</button><button class="ey" aria-label="${t("details")}" onclick="show(${p.id})">${I.eye}</button></div></div></div>`}
function io(){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.08});document.querySelectorAll(".card:not(.in),.rv:not(.in)").forEach((c,i)=>{if(c.classList.contains("card"))c.style.transitionDelay=Math.min(i%8,7)*60+"ms";o.observe(c)})}
function pickCat(k){cat=k;paint();$("shop").scrollIntoView({behavior:"smooth"})}

/* ---------- favorites ---------- */
function togFav(id,btn){id=+id;const i=fav.indexOf(id);if(i<0){fav.push(id);toast(t("favA"))}else{fav.splice(i,1);toast(t("favR"))}saveFav();
 document.querySelectorAll(`.hrt[onclick^="togFav(${id},"]`).forEach(b=>b.classList.toggle("on",isFav(id)));drawNav();
 if(gsMode=="fav")openG("fav",1)}

/* ---------- quick add: adds directly if only one choice, otherwise opens the product ---------- */
function quick(id){const p=prod(id);if(!p)return;const av=p.product_variants.filter(v=>v.stock>0);
 if(av.length==1){cur=p;sel={col:av[0].color_name,s:av[0].size,i:0};addV(av[0],false);return}
 show(id)}

/* ---------- product sheet ---------- */
function show(id,keep){
 const p=prod(id);if(!p)return;
 if(!keep||!cur||cur.id!=id){const fc=colors(p).find(c=>p.product_variants.some(v=>v.color_name==c[0]&&v.stock>0))||colors(p)[0]||[null];sel={col:fc[0],s:null,i:0}}
 cur=p;const v=sel.s?vOf(p,sel.col,sel.s):null,a=imgs(p,sel.col),main=a[sel.i]||a[0];
 const fdm=p.free_delivery_desk?`<span class="fd">${t("fd")}</span>`:"",fhm=p.free_delivery_home?`<span class="fd">${t("fh")}</span>`:"";
 const old=p.old_price>p.sale_price,cn=catName(p.category_id);
 $("ps").innerHTML=`<button class="x" onclick="op()" aria-label="${t("close")}">${I.x}</button>
 <div class="pic big" style="aspect-ratio:1/1.1">${main?`<img src="${esc(main.url)}" alt="${esc(p.name)}">`:tee((colors(p).find(c=>c[0]==sel.col)||[0,"#1e90ff"])[1])}${old?`<span class="tag">-${Math.round((1-p.sale_price/p.old_price)*100)}%</span>`:""}</div>
 ${a.length>1?`<div class="row" style="margin-bottom:10px">${a.map((x,i)=>`<button class="th ${i==sel.i?"on":""}" onclick="sel.i=${i};show(${id},1)"><img src="${esc(x.url)}" alt="" loading="lazy"></button>`).join("")}</div>`:""}
 <div style="display:flex;justify-content:space-between;gap:10px;align-items:start"><div>${cn?`<small style="color:var(--mute)">${esc(cn)}</small>`:""}<h3 style="font-size:20px;font-weight:900;line-height:1.3">${esc(p.name)}</h3></div><button class="hrt ${isFav(p.id)?"on":""}" style="position:static;flex:none;background:var(--soft)" onclick="togFav(${p.id},this)">${I.heart}</button></div>
 <div class="price" style="font-size:21px">${m(p.sale_price)}${old?`<s>${m(p.old_price)}</s>`:""}</div>${fdm} ${fhm}
 ${p.description?`<p style="color:var(--mute);margin-top:10px;white-space:pre-line;font-size:14px">${esc(p.description)}</p>`:""}
 <div class="lbl">${t("col")}: ${esc(sel.col||"")}</div><div class="row">${colors(p).map(c=>`<button class="sw ${c[0]==sel.col?"on":""}" title="${esc(c[0])}" style="background:${esc(c[1])}" onclick="sel.col=this.title;sel.s=null;sel.i=0;show(${id},1)"></button>`).join("")}</div>
 <div class="lbl">${t("size")}</div><div class="row">${sizes(p).map(z=>{const q=vOf(p,sel.col,z);return `<button class="sz ${sel.s==z?"on":""}" ${q&&q.stock>0?"":"disabled"} onclick="sel.s='${esc(z)}';show(${id},1)">${esc(z)}</button>`}).join("")}</div>
 <div style="margin:12px 0;min-height:22px">${!v?(stockOf(p)<1?`<span class="no">● ${t("out")}</span>`:""):v.stock>0?`<span class="ok">● ${t("inS")}${v.stock<=v.low_stock_alert?` — ${t("left")} (${v.stock})`:""}</span>`:`<span class="no">● ${t("out")}</span>`}</div>
 <button class="btn" style="width:100%" ${stockOf(p)<1?"disabled":""} onclick="add()">${I.bag}${sel.s?t("add"):t("pick")}</button>`;
 op("ps")}
function add(){if(!sel.s)return toast(t("pick"));const v=vOf(cur,sel.col,sel.s);if(!v||v.stock<1)return;addV(v,true)}
function addV(v,openCart){
 const k=cart.find(i=>i.v==v.id);if(k){if(k.q>=v.stock)return toast(t("out"));k.q++}else cart.push({v:v.id,pid:cur.id,q:1});
 save();done=null;step=0;paint();bump();
 if(openCart)draw();else toast(t("added"))}

/* ---------- generic sheet: search / favorites / tracking / contact ---------- */
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
function hay(p){const c=D.cats.find(x=>x.id==p.category_id)||{};return norm([p.name,p.description,c.name_ar,c.name_fr,c.slug,colors(p).map(x=>x[0]).join(" "),sizes(p).join(" ")].join(" "))}
function searchRes(q){const w=norm(q).split(/\s+/).filter(Boolean);if(!w.length)return[];return D.prods.filter(p=>{const h=hay(p);return w.every(x=>h.includes(x))}).sort((a,b)=>(norm(b.name).includes(norm(q))?1:0)-(norm(a.name).includes(norm(q))?1:0))}
const resH=p=>`<button class="res" onclick="show(${p.id})"><div class="ti">${pic(p,null)}</div><div><b>${esc(p.name)}</b><small>${esc(catName(p.category_id))}</small><span class="price">${m(p.sale_price)}</span></div>${stockOf(p)<1?`<span class="no">${t("sold")}</span>`:""}</button>`;
function srch(){const q=$("gq").value,r=searchRes(q);$("gr").innerHTML=q.trim()?(r.length?`<p class="hint" style="margin:4px 0">${r.length} ${t("results")}</p>`+r.slice(0,40).map(resH).join(""):`<p class="empty">${t("noRes")}</p>`):""}
function openG(k,keep){
 gsMode=k;let h=`<button class="x" onclick="op()" aria-label="${t("close")}">${I.x}</button>`;
 if(k=="search"){const q=keep&&$("gq")?$("gq").value:(openG.q||"");
  h+=`<h3 class="tt">${t("srch").replace("…","")}</h3><div class="srow"><input id="gq" type="search" autocomplete="off" placeholder="${t("srch")}" value="${esc(q)}" oninput="srch()"></div><div id="gr"></div>`;
  $("gs").innerHTML=h;op("gs");gsMode=k;srch();if(!keep)setTimeout(()=>$("gq").focus(),350);return}
 if(k=="fav"){const l=fav.map(prod).filter(Boolean);
  h+=`<h3 class="tt">${t("m_fav")} ❤️</h3>`+(l.length?l.map(resH).join(""):`<p class="empty">${t("favE")}</p>`)}
 if(k=="track"){
  h+=`<h3 class="tt">${t("trT")}</h3><input id="tn" inputmode="numeric" placeholder="${t("trN")}" value="${esc(trk.n)}" oninput="trk.n=this.value"><input id="tp" inputmode="tel" dir="ltr" placeholder="${t("trP")}" value="${esc(trk.p)}" oninput="trk.p=this.value"><button class="btn" style="width:100%" ${trk.busy?"disabled":""} onclick="track()">${I.truck}${t("trB")}</button><div id="tr">${trkH()}</div>`}
 if(k=="contact"){const wa=waNum(),ig=(D.set.instagram||"").replace(/^@/,""),ph=phNum();
  h+=`<h3 class="tt">${t("ctT")}</h3><p class="hint" style="margin:0 0 6px">${t("ctS")}</p><div class="cl"><a href="tel:${esc(ph)}">${I.phone}<div>${t("ctPh")}<span dir="ltr">${esc(ph)}</span></div></a><a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${I.wa}<div>${t("ctWa")}<span dir="ltr">${esc(ph)}</span></div></a>${ig?`<a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">${I.ig}<div>${t("ctIg")}<span dir="ltr">@${esc(ig)}</span></div></a>`:""}</div>`}
 $("gs").innerHTML=h;op("gs");gsMode=k}
const FLOW=["new","confirming","preparing","shipped","delivered"];
function trkH(){
 if(!trk.r)return"";if(trk.r=="err")return`<p class="empty">${t("trErr")}</p>`;if(!trk.r.length)return`<p class="empty">${t("trNo")}</p>`;
 return trk.r.map(o=>{const bad=["cancelled","returned"].includes(o.status),ix=FLOW.indexOf(o.status);
  return `<div class="box"><div class="sum"><b>#${esc(o.number)}</b><span>${t("ordOn")} ${new Date(o.created_at).toLocaleDateString(L=="ar"?"ar-DZ":"fr-FR")}</span></div>
  <div class="hint" style="margin:2px 0 0">${esc(L=="ar"?o.wilaya_ar:o.wilaya_fr)} — ${esc(o.commune)} · ${o.delivery_type=="desk"?t("desk"):t("home")}</div>
  <div style="font-size:13px;margin-top:6px">${(o.items||[]).map(i=>esc(i.name)+" · "+esc(i.color)+" · "+esc(i.size)+" ×"+i.qty).join("<br>")}</div>
  <div class="sum t"><span>${t("tot")}</span><span>${m(o.total)}</span></div>
  ${o.tracking_number?`<div class="sum"><span>${t("trk")}</span><b dir="ltr">${esc(o.tracking_number)}</b></div>`:""}</div>
  ${bad?`<p class="no" style="font-size:16px;text-align:center;padding:8px">● ${t("s_"+o.status)}</p>`:`<ul class="tl">${FLOW.map((s,i)=>`<li class="${i<=ix?"dn":""} ${i==ix?"cu":""}"><i></i>${t("s_"+s)}</li>`).join("")}</ul>`}`}).join("")}
async function track(){
 const n=parseInt(String(trk.n).replace(/\D/g,""),10),p=String(trk.p).replace(/\D/g,"");
 if(!n||p.length<9)return toast(t("req"));
 trk.busy=true;openG("track",1);
 const{data,error}=await sb.rpc("track_order",{p_number:n,p_phone:p});
 trk.busy=false;trk.r=error?"err":(data||[]);if(error)console.error(error);openG("track",1)}

/* ---------- cart & checkout ---------- */
const line=i=>{const p=prod(i.pid),v=p&&p.product_variants.find(x=>x.id==i.v);return p&&v?{p,v}:null};
function qty(x,d){const i=cart[x],l=line(i);if(!l)return;const n=i.q+d;if(n<1)cart.splice(x,1);else if(n<=l.v.stock)i.q=n;else toast(t("out"));save();paint();draw()}
const dlv=()=>{const w=D.wil.find(x=>x.code==ck.w);if(!w)return null;const f=cart.some(i=>{const l=line(i);return l&&(ck.t=="desk"?l.p.free_delivery_desk:l.p.free_delivery_home)});return f?0:ck.t=="desk"?w.desk_price:w.home_price};
const inp=(k,ph,ex="")=>`<input value="${esc(fv[k])}" placeholder="${ph}" oninput="fv.${k}=this.value" ${ex}>`;
const wHasDesk=w=>w&&w.has_desk!==false;
async function setW(c){ck.w=c;fv.commune="";fv.cq="";cOpen=false;if(c&&!COM[c]){const r=await sb.from("communes").select("*").eq("wilaya_code",c).order("name_fr");COM[c]=r.data||[]}const w=D.wil.find(x=>x.code==c);if(w&&!wHasDesk(w)&&ck.t=="desk")ck.t="home";draw()}
/* communes available for the current delivery type (same rule as the database) */
function comOpts(){const cm=COM[ck.w]||[];if(ck.t!="desk")return cm;const d=cm.filter(c=>c.has_desk);return d.length?d:cm}
const cNm=c=>L=="ar"?c.name_ar:c.name_fr;
let cOpen=false;
function comList(){const q=norm(fv.cq),o=comOpts().filter(c=>!q||norm(c.name_ar+" "+c.name_fr).includes(q));
 return o.length?o.map(c=>{const n=cNm(c);return`<li class="${fv.commune==n?"on":""}" data-n="${esc(n)}" onclick="pickC(this.dataset.n)"><span>${esc(n)}</span>${c.has_desk?`<small>🏢 ${t("hasD")}</small>`:""}</li>`}).join(""):`<li style="color:var(--mute)">${t("noRes")}</li>`}
function pickC(n){fv.commune=n;fv.cq="";cOpen=false;draw()}
function openC(){cOpen=true;draw();setTimeout(()=>{const e=$("cq");if(e){e.focus();e.scrollIntoView({block:"center",behavior:"smooth"})}},50)}
function draw(){
 let h=`<button class="x" onclick="op()" aria-label="${t("close")}">${I.x}</button><h3 class="tt">${t("cart")}</h3>`;
 if(done){$("cs").innerHTML=h+`<div style="text-align:center;padding:24px 0"><div style="font-size:22px;font-weight:900">${t("okT")}</div><p style="margin:10px 0;color:var(--mute)">${t("okP")}: <b style="color:var(--ink);font-size:20px">#${esc(done)}</b></p><p style="color:var(--mute);font-size:14px">${t("okS")}</p><a class="btn" style="margin-top:16px" href="https://wa.me/${waNum()}" target="_blank" rel="noopener">${I.wa}${t("wa")}</a><br><button class="btn gh" style="margin-top:10px" onclick="trk.n='${esc(done)}';openG('track')">${I.truck}${t("m_track")}</button></div>`;op("cs");return}
 const rows=cart.map((i,x)=>({i,x,l:line(i)})).filter(r=>r.l);
 if(!rows.length)h+=`<p class="empty">${t("empty")}</p><button class="btn" style="width:100%" onclick="navGo('shop')">${t("cta")}</button>`;
 else{
  const sub=rows.reduce((a,r)=>a+r.l.p.sale_price*r.i.q,0);
  h+=rows.map(({i,x,l})=>`<div class="ci"><div class="ti">${pic(l.p,l.v.color_name)}</div><div><b>${esc(l.p.name)}</b><br><small style="color:var(--mute)">${esc(l.v.color_name)} · ${esc(l.v.size)}</small><div class="qt"><button onclick="qty(${x},-1)">−</button><span>${i.q}</span><button onclick="qty(${x},1)">+</button></div></div><b>${m(l.p.sale_price*i.q)}</b></div>`).join("");
  if(step==0)h+=`<div class="sum t"><span>${t("sub")}</span><span>${m(sub)}</span></div><button class="btn" style="width:100%;margin-top:14px" onclick="step=1;draw()">${t("order")}</button>`;
  else{
   const w=D.wil.find(x=>x.code==ck.w),cm=COM[ck.w]||[],d=dlv();
   h+=`<div style="height:12px"></div>${inp("name",t("name"),'autocomplete="name"')}${inp("ph",t("ph"),'inputmode="tel" autocomplete="tel" dir="ltr"')}${inp("ph2",t("ph2"),'inputmode="tel" dir="ltr"')}
   <select aria-label="${t("wil")}" onchange="setW(this.value)"><option value="">${t("pickW")}</option>${D.wil.map(x=>`<option value="${x.code}" ${ck.w==x.code?"selected":""}>${String(x.code).padStart(2,"0")} - ${esc(L=="ar"?x.name_ar:x.name_fr)}</option>`).join("")}</select>
   <div class="tg"><button class="${ck.t=="home"?"on":""}" onclick="ck.t='home';draw()">🏠 ${t("home")}</button><button class="${ck.t=="desk"?"on":""}" ${w&&!wHasDesk(w)?"disabled":""} onclick="ck.t='desk';if(!comOpts().some(c=>cNm(c)==fv.commune))fv.commune='';draw()">🏢 ${t("desk")}</button></div>
   ${w&&!wHasDesk(w)?`<p class="hint">${t("nodesk")}</p>`:""}
   ${ck.w&&cm.length?`<div class="cbx">${cOpen?`<input id="cq" type="search" autocomplete="off" placeholder="${t("pickCs")}" value="${esc(fv.cq)}" oninput="fv.cq=this.value;$('cl').innerHTML=comList()"><ul id="cl">${comList()}</ul>`:`<button class="sel ${fv.commune?"":"ph"}" onclick="openC()"><span>${esc(fv.commune||t("pickC"))}</span>${I.down}</button>`}</div>`:ck.w?inp("commune",t("com")):""}
   ${inp("addr",t("addr"),'autocomplete="street-address"')}${inp("ig",t("ig"),'dir="ltr" autocapitalize="none"')}<textarea placeholder="${t("note")}" oninput="fv.note=this.value">${esc(fv.note)}</textarea>
   <div class="sum"><span>${t("sub")}</span><span>${m(sub)}</span></div><div class="sum"><span>${t("dl")}</span><span>${d===null?"—":d===0?t("free"):m(d)}</span></div><div class="sum t"><span>${t("tot")}</span><span>${m(sub+(d||0))}</span></div>
   <button class="btn" id="sb" style="width:100%;margin-top:14px" onclick="send()">${t("send")}</button><button style="width:100%;margin-top:8px;color:var(--mute)" onclick="step=0;draw()">${t("back")}</button>`}}
 const sc=$("cs").scrollTop;$("cs").innerHTML=h;$("cs").scrollTop=sc;op("cs")}
async function send(){
 if(busy)return;const ph=(fv.ph||"").replace(/[\s.-]/g,"");
 if(!(fv.name||"").trim()||!ck.w||!(fv.commune||"").trim()||!(fv.addr||"").trim()||!ph)return toast(t("req"));
 if((COM[ck.w]||[]).length&&!comOpts().some(c=>cNm(c)==fv.commune))return toast(t("badC"));
 if(!/^(0|\+?213)?[567]\d{8}$/.test(ph))return toast(t("badph"));
 busy=true;const b=$("sb");b.disabled=true;b.textContent=t("sending");
 const {data,error}=await sb.rpc("place_order",{p_name:fv.name,p_phone:ph,p_wilaya:+ck.w,p_commune:fv.commune,p_address:fv.addr,p_delivery_type:ck.t,p_items:cart.map(i=>({variant_id:i.v,qty:i.q})),p_phone2:fv.ph2||null,p_instagram:fv.ig||null,p_note:fv.note||null});
 busy=false;
 if(error){toast(error.message||t("err"));b.disabled=false;b.textContent=t("send");await load();return}
 trk.p=ph;done=data;cart=[];save();step=0;paint();draw()}

/* ---------- welcome screen: remember the admin settings for the next visit ---------- */
function welcomeSync(){const s=D.set,c={on:s.welcome_on??"1",text:s.welcome_text??"",sub:s.welcome_sub??"",secs:s.welcome_secs??"3"};
 try{localStorage.setItem("hm_wl",JSON.stringify(c))}catch(e){}
 const w=$("wl");if(!w||w.hidden)return;if(c.on==="0"){window.hmWlHide&&hmWlHide();return}
 if(c.text)$("wlt").innerHTML=hmSaw(c.text);$("wls").textContent=c.sub;if(D.set.logo_url)$("wlo").src=D.set.logo_url}

/* ---------- events ---------- */
$("ov").onclick=()=>op();
$("cb").onclick=()=>navGo("cart");
$("mb").onclick=()=>op("dr");$("drx").onclick=()=>op();
$("srb").onclick=()=>{openG.q="";openG("search")};
$("dsf").onsubmit=e=>{e.preventDefault();openG.q=$("dsi").value;$("dsi").value="";openG("search")};
$("cta").onclick=()=>$("shop").scrollIntoView({behavior:"smooth"});
$("home").onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"})};
$("lg").onclick=()=>{L=L=="ar"?"fr":"ar";localStorage.setItem("hm_lang",L);paint()};
document.querySelectorAll("#bn button").forEach(b=>b.onclick=()=>navGo(b.dataset.n));
addEventListener("keydown",e=>{if(e.key=="Escape")op()});
(function(){let tk=0;const hd=$("hd"),bn=document.querySelectorAll("#bn button");
 addEventListener("scroll",()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;hd.classList.toggle("sc",scrollY>10);
  const s=$("shop").getBoundingClientRect().top<innerHeight*.5;bn[0].classList.toggle("on",!s);bn[1].classList.toggle("on",s)})},{passive:true})})();
$("h2").textContent=t("loading");badges();

/* ---------- animated background (light) ---------- */
(function(){const c=$("bg"),x=c.getContext("2d");let W,H,D,raf,last=-100;const rm=matchMedia("(prefers-reduced-motion:reduce)").matches,dots=[];
function rs(){D=Math.min(devicePixelRatio||1,1.5);W=c.width=innerWidth*D;H=c.height=innerHeight*D;c.style.width=innerWidth+"px";c.style.height=innerHeight+"px"}
rs();addEventListener("resize",rs);
for(let i=0;i<30;i++)dots.push({x:Math.random(),y:Math.random(),r:.6+Math.random()*3,s:.012+Math.random()*.05,a:Math.random()*6.28,o:.12+Math.random()*.35});
const orbs=[[.2,.2,.55,0],[.85,.45,.5,2],[.3,.9,.6,4]];
function fr(t){raf=requestAnimationFrame(fr);if(t-last<40)return;last=t;
x.clearRect(0,0,W,H);
orbs.forEach(o=>{const px=(o[0]+Math.sin(t/9000+o[3])*.12)*W,py=(o[1]+Math.cos(t/11000+o[3])*.1)*H,r=o[2]*Math.max(W,H)*.6;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,"rgba(30,144,255,.14)");g.addColorStop(1,"rgba(30,144,255,0)");x.fillStyle=g;x.fillRect(0,0,W,H)});
dots.forEach(d=>{d.y-=d.s/60;d.x+=Math.sin(t/3000+d.a)*.0004;if(d.y<-.02){d.y=1.02;d.x=Math.random()}const px=d.x*W,py=d.y*H,r=d.r*D,g=x.createRadialGradient(px,py,0,px,py,r*3);g.addColorStop(0,`rgba(60,160,255,${d.o})`);g.addColorStop(1,"rgba(60,160,255,0)");x.fillStyle=g;x.beginPath();x.arc(px,py,r*3,0,6.283);x.fill()})}
if(rm){fr(0);cancelAnimationFrame(raf)}else raf=requestAnimationFrame(fr);
document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden&&!rm)raf=requestAnimationFrame(fr)})})();
load();
