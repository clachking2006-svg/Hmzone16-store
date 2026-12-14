/* HM_ZONE 16 — واجهة المتجر */
const cfg=window.HM,sb=supabase.createClient(cfg.url,cfg.key);
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>esc(s).replace(/\*(.+?)\*/g,"<span>$1</span>").replace(/\n/g,"<br>");
const T={
ar:{h1:"ملابس *Streetwear*\nصنعناها في الجزائر",hp:"تصاميم جريئة بجودة عالية، توصيل إلى 58 ولاية",cta:"تسوق الآن",u1:"الدفع عند الاستلام",u2:"توصيل لكل الولايات",u3:"صنع محلي",h2:"أحدث المنتجات",ft:"HM_ZONE 16 — Streetwear صنع في الجزائر",all:"الكل",prod:"منتج",col:"اللون",size:"المقاس",add:"أضف إلى السلة",inS:"متوفر",out:"نفد المخزون",pick:"اختر المقاس",left:"آخر قطع",sold:"نفد",cart:"السلة",empty:"السلة فارغة",order:"أكمل الطلب",name:"الاسم الكامل",ph:"رقم الهاتف",ph2:"رقم هاتف ثانٍ (اختياري)",wil:"الولاية",com:"البلدية",addr:"العنوان الكامل",ig:"حساب انستغرام (اختياري)",note:"ملاحظة للطلب (اختياري)",home:"للمنزل",desk:"للمكتب",sub:"المنتجات",dl:"التوصيل",tot:"المجموع",free:"مجاني",send:"تأكيد الطلب (الدفع عند الاستلام)",sending:"جارٍ الإرسال…",back:"رجوع",pickW:"اختر الولاية",pickC:"اختر البلدية",hasD:"مكتب متوفر",cur:"دج",fd:"توصيل مجاني للمكتب",fh:"توصيل مجاني للمنزل",req:"املأ كل الحقول المطلوبة",badph:"رقم الهاتف غير صحيح",okT:"تم استلام طلبك ✅",okP:"رقم طلبك",okS:"سنتصل بك قريبًا لتأكيد الطلب. الدفع عند الاستلام.",wa:"تواصل عبر واتساب",nodesk:"لا توجد مكاتب توصيل في هذه الولاية حاليًا",err:"تعذّر تحميل المتجر، حاول لاحقًا",none:"لا توجد منتجات في هذا التصنيف",loading:"جارٍ التحميل…",close:"إغلاق",
 m_home:"الرئيسية",m_shop:"المتجر",m_fav:"المفضلة",m_track:"تتبع طلبك",m_contact:"تواصل معنا",srch:"ابحث عن منتجات…",cth:"تسوّق حسب التصنيف",noRes:"لا توجد نتائج",favE:"لم تضف أي منتج إلى المفضلة بعد",favA:"أضيف إلى المفضلة ❤️",favR:"أزيل من المفضلة",details:"التفاصيل",addS:"أضف",added:"أضيف إلى السلة ✅",
 trT:"تتبع طلبك",trN:"رقم الطلب",trP:"رقم الهاتف المستعمل في الطلب",trB:"تتبّع",trNo:"لم نجد طلبًا بهذا الرقم وهذا الهاتف",trErr:"خدمة التتبع غير متاحة حاليًا",trk:"رقم الشحنة",ordOn:"بتاريخ",
 s_new:"تم استلام الطلب",s_confirming:"قيد التأكيد",s_preparing:"قيد التحضير",s_shipped:"تم تأكيد طلبك ✅",s_store_cancelled:"ملغى",s_delivered:"تم التسليم",s_cancelled:"ملغى",s_returned:"مرتجع",
 ctT:"تواصل معنا",ctPh:"اتصل بنا",ctWa:"راسلنا على واتساب",ctIg:"تابعنا على انستغرام",ctS:"نرد عليك في أقرب وقت",pickCs:"ابحث عن البلدية…",badC:"اختر البلدية من القائمة",results:"نتيجة",lpCall:"نتصلو بيك للتأكيد",lpBuild:"اختار تاعك",lpEnds:"العرض ينتهي بعد",lpStudio:"ركّب الـ Pack تاعك",lpChoose:"اختار اللون والمقاس",lpStudioS:"اختار اللون والمقاس لكل قطعة، ولا اسحب الصورة.",lpWhy:"علاش هذا العرض أحسن؟",lpPrice:"السعر",lpBefore:"السعر العادي",lpDeskD:"التوصيل للمكتب",lpHomeD:"التوصيل للمنزل",lpPackP:"سعر الـ Pack",lpPriceNow:"السعر دُرك",lpWin:"تربح",lpDeskFee:"ثمن التوصيل للمكتب",lpTrust:"شري وانت مرتاح",lpQty:"الكمية",lpPick:"اختار",lpEdit:"بدّل اختيار",lpPrev:"السابقة",lpNext:"التالية",lpSee:"شوف الاختيار",lpReady:"اختيارك جاهز",lpReadyN:"قطع جاهزة",lpEnded:"انتهى العرض",lpD:"يوم",lpH:"ساعة",lpM:"دقيقة",lpS:"ثانية",prOnly:"على:",prNone:"الكود يخدم غير على:",rvRoll:"نشوفو حظك…",rvYour:"التخفيض تاعك",rvGo:"كمّل الطلب ←",rvLock:"التخفيض مربوط بهذا الهاتف وبرقمك، ما يتبدّلش",rvKept:"هذا هو التخفيض تاعك، محفوظ من قبل 🔒",rv3:"🔥 جاكبوت! تخفيض خرافي، مبروك!",rv2:"🤩 مبروك! تخفيض قوي",rv1:"🎉 مبروك! ربحت تخفيض",rvSave:"توفّر على طلبك",rvPhone:"هذا الرقم عندو تخفيض محفوظ: -{p}%. شوف المجموع وأعد الضغط على تأكيد",pbSoon:"⏳ البرومو يبدا بعد",pbLive:"🔥 البرومو شغّال! يخلص بعد",pbRnd:"🎲 تخفيض عشوائي من -{a}% حتى -{b}% — حظك يقرر!",pbFix:"🎁 تخفيض -{a}% على طلبك",pb_d:"يوم",pb_h:"ساعة",pb_m:"دقيقة",pb_s:"ثانية",prPh:"كود البرومو (اختياري)",prBtn:"تطبيق",prOk:"تخفيض",prDisc:"التخفيض",prBad:"الكود غير صحيح",slow:"لحظة… تأكد من معلوماتك وأعد الضغط على تأكيد الطلب",netErr:"لا يوجد اتصال بالإنترنت. أعد الضغط على تأكيد الطلب — لن يتكرر طلبك.",swipeH:"اسحب الصورة لتشاهد التالية",zoomH:"اضغط على الصورة لتكبيرها",save:"وفّر",sizeG:"دليل المقاسات",buyNow:"اطلب الآن",trust2:"توصيل 58 ولاية",trust3:"توصيل سريع",descT:"تفاصيل المنتج",orderT:"اطلب الآن — الدفع عند الاستلام",orderS:"املأ معلوماتك وسنتصل بك لتأكيد الطلب",relT:"قد يعجبك أيضًا",again:"طلب آخر"},
fr:{h1:"Streetwear\n*fait en Algérie*",hp:"Des pièces audacieuses, livraison dans 58 wilayas",cta:"Acheter",u1:"Paiement à la livraison",u2:"Livraison partout",u3:"Fabrication locale",h2:"Nouveautés",ft:"HM_ZONE 16 — Streetwear fait en Algérie",all:"Tout",prod:"produits",col:"Couleur",size:"Taille",add:"Ajouter au panier",inS:"En stock",out:"Rupture de stock",pick:"Choisir la taille",left:"Derniers",sold:"Épuisé",cart:"Panier",empty:"Panier vide",order:"Commander",name:"Nom complet",ph:"Téléphone",ph2:"Téléphone 2 (optionnel)",wil:"Wilaya",com:"Commune",addr:"Adresse complète",ig:"Compte Instagram (optionnel)",note:"Note pour la commande (optionnel)",home:"À domicile",desk:"Stop desk",sub:"Articles",dl:"Livraison",tot:"Total",free:"Gratuite",send:"Confirmer (paiement à la livraison)",sending:"Envoi…",back:"Retour",pickW:"Choisir la wilaya",pickC:"Choisir la commune",hasD:"Bureau dispo",cur:"DA",fd:"Livraison gratuite au bureau",fh:"Livraison gratuite à domicile",req:"Remplissez tous les champs obligatoires",badph:"Numéro de téléphone invalide",okT:"Commande reçue ✅",okP:"Numéro de commande",okS:"Nous vous appellerons bientôt pour confirmer. Paiement à la livraison.",wa:"Contacter sur WhatsApp",nodesk:"Aucun bureau de livraison dans cette wilaya pour le moment",err:"Impossible de charger la boutique, réessayez plus tard",none:"Aucun produit dans cette catégorie",loading:"Chargement…",close:"Fermer",
 m_home:"Accueil",m_shop:"Boutique",m_fav:"Favoris",m_track:"Suivre ma commande",m_contact:"Contact",srch:"Rechercher des produits…",cth:"Acheter par catégorie",noRes:"Aucun résultat",favE:"Aucun produit en favori pour l'instant",favA:"Ajouté aux favoris ❤️",favR:"Retiré des favoris",details:"Détails",addS:"Ajouter",added:"Ajouté au panier ✅",
 trT:"Suivre ma commande",trN:"Numéro de commande",trP:"Téléphone utilisé pour la commande",trB:"Suivre",trNo:"Aucune commande trouvée avec ce numéro et ce téléphone",trErr:"Le suivi n'est pas disponible pour le moment",trk:"N° de suivi",ordOn:"le",
 s_new:"Commande reçue",s_confirming:"En confirmation",s_preparing:"En préparation",s_shipped:"Commande confirmée ✅",s_store_cancelled:"Annulée",s_delivered:"Livrée",s_cancelled:"Annulée",s_returned:"Retournée",
 ctT:"Contactez-nous",ctPh:"Appelez-nous",ctWa:"Écrivez-nous sur WhatsApp",ctIg:"Suivez-nous sur Instagram",ctS:"Nous répondons au plus vite",pickCs:"Rechercher la commune…",badC:"Choisissez la commune dans la liste",results:"résultat(s)",lpCall:"Appel de confirmation",lpBuild:"Composer le mien",lpEnds:"L'offre se termine dans",lpStudio:"Composez votre pack",lpChoose:"Couleur et taille",lpStudioS:"Choisissez la couleur et la taille de chaque pièce, ou glissez l'image.",lpWhy:"Pourquoi cette offre ?",lpPrice:"Prix",lpBefore:"Prix normal",lpDeskD:"Livraison au bureau",lpHomeD:"Livraison à domicile",lpPackP:"Prix du pack",lpPriceNow:"Prix actuel",lpWin:"Vous gagnez",lpDeskFee:"les frais de livraison au bureau",lpTrust:"Achetez en toute confiance",lpQty:"Quantité",lpPick:"Choisir",lpEdit:"Modifier",lpPrev:"Précédente",lpNext:"Suivante",lpSee:"Voir ma sélection",lpReady:"Votre sélection est prête",lpReadyN:"pièces prêtes",lpEnded:"Offre terminée",lpD:"jours",lpH:"heures",lpM:"min",lpS:"sec",prOnly:"Sur :",prNone:"Code valable uniquement sur :",rvRoll:"Voyons votre chance…",rvYour:"Votre réduction",rvGo:"Continuer la commande →",rvLock:"Réduction liée à ce téléphone et à votre numéro",rvKept:"C'est votre réduction, déjà enregistrée 🔒",rv3:"🔥 JACKPOT ! Réduction énorme, bravo !",rv2:"🤩 Bravo ! Belle réduction",rv1:"🎉 Bravo ! Vous gagnez une réduction",rvSave:"Vous économisez",rvPhone:"Ce numéro a déjà une réduction : -{p}%. Vérifiez le total et confirmez à nouveau",pbSoon:"⏳ La promo commence dans",pbLive:"🔥 Promo en cours ! Fin dans",pbRnd:"🎲 Réduction aléatoire de -{a}% à -{b}% — tentez votre chance !",pbFix:"🎁 -{a}% sur votre commande",pb_d:"jours",pb_h:"h",pb_m:"min",pb_s:"sec",prPh:"Code promo (facultatif)",prBtn:"Appliquer",prOk:"Réduction",prDisc:"Réduction",prBad:"Code invalide",slow:"Un instant… vérifiez vos infos et appuyez à nouveau sur confirmer",netErr:"Pas de connexion. Réessayez — votre commande ne sera pas dupliquée.",swipeH:"Glissez pour voir la suivante",zoomH:"Touchez l'image pour zoomer",save:"Économisez",sizeG:"Guide des tailles",buyNow:"Commander",trust2:"Livraison 58 wilayas",trust3:"Livraison rapide",descT:"Détails du produit",orderT:"Commander — paiement à la livraison",orderS:"Remplissez vos infos, nous vous appellerons pour confirmer",relT:"Vous aimerez aussi",again:"Nouvelle commande"}};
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
 back:'<svg class="i" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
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
const cnorm=x=>String(x||"").trim().toLowerCase();
const imgs=(p,c)=>{const a=p.product_images.slice().sort((x,y)=>x.position-y.position),k=cnorm(c);if(!k)return a;
 const mine=a.filter(i=>i.color_name&&cnorm(i.color_name)==k),gen=a.filter(i=>!i.color_name),oth=a.filter(i=>i.color_name&&cnorm(i.color_name)!=k);return mine.concat(gen,oth)};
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
  const [c,p,w,s,x,hi,pk]=await Promise.all([
   sb.from("categories").select("*").eq("is_active",true).order("position"),
   sb.from("products").select("*,product_variants(*),product_images(*)").eq("is_active",true).order("created_at",{ascending:false}),
   sb.from("wilayas").select("*").eq("is_active",true).order("code"),
   sb.from("settings").select("*"),
   sb.from("site_content").select("*"),
   sb.from("hero_images").select("*").eq("is_active",true).order("position").order("id"),
   sb.from("product_pack_items").select("*").order("position")]);
  if(c.error||p.error||w.error)throw (c.error||p.error||w.error);
  D.cats=c.data||[];D.prods=p.data||[];D.wil=w.data||[];
  (s.data||[]).forEach(r=>D.set[r.key]=r.value);
  (x.data||[]).forEach(r=>D.txt[r.key]=r);
  D.hero=hi&&!hi.error?(hi.data||[]):[];neoInit();pbLoad();D.packItems=pk&&!pk.error?(pk.data||[]):[];lpPrep();pxInit();
  welcomeSync();
  cart=cart.filter(i=>{const q=prod(i.pid);return q&&q.product_variants.some(v=>v.id==i.v)});save();
  loaded=true;
 }catch(e){console.error(e);$("grid").innerHTML=`<p class="empty">${t("err")}</p>`;return}
 paint();route();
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
 if(cur&&document.body.classList.contains("pvm")){if(LP)lpDraw(false);else pvDraw()}
 if($("cs").classList.contains("on"))draw();
 if(gsMode&&$("gs").classList.contains("on"))openG(gsMode,1);
}
function badges(){const n=cnt();["cn","cn2"].forEach(i=>{const e=$(i);e.textContent=n||"";n?e.removeAttribute("data-z"):e.setAttribute("data-z","")})}
function bump(){["cn","cn2"].forEach(i=>{const e=$(i);e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")})}
function drawNav(){
 const it=[["home",I.home,t("m_home")],["shop",I.shop,t("m_shop")],["fav",I.heart,t("m_fav"),fav.length],["track",I.truck,t("m_track")],["contact",I.chat,t("m_contact")]];
 $("nav").innerHTML=it.map(([k,ic,n,c])=>`<button onclick="navGo('${k}')">${ic}<span>${esc(n)}</span>${c?`<span class="cnt">${c}</span>`:""}</button>`).join("")}
function navGo(k){
 if((k=="home"||k=="shop")&&location.hash.startsWith("#p/")){location.hash="";setTimeout(()=>navGo(k),80);return}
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
 const sold=soldOut(p),old=p.old_price>p.sale_price,fv_=isFav(p.id);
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

/* ---------- stock helpers: products without «المخزون» are unlimited ---------- */
const trk_=p=>!!(p&&p.track_stock);
const inSt=(p,v)=>!!v&&(!trk_(p)||v.stock>0);
const maxQ=(p,v)=>trk_(p)?v.stock:50;
const soldOut=p=>trk_(p)&&stockOf(p)<1;

/* ---------- quick add: adds directly if only one choice, otherwise opens the product ---------- */
function quick(id){const p=prod(id);if(!p)return;if(p.is_pack||p.landing_on){show(id);return}const av=p.product_variants.filter(v=>inSt(p,v));
 if(av.length==1){cur=p;sel={col:av[0].color_name,s:av[0].size,i:0};addV(av[0],false,1);return}
 show(id)}
function addV(v,openCart,n){n=n||1;const p=prod(v.product_id)||cur;
 const k=cart.find(i=>i.v==v.id);if(k){if(k.q+n>maxQ(p,v))return toast(t("out"));k.q+=n}else{if(n>maxQ(p,v))return toast(t("out"));cart.push({v:v.id,pid:p.id,q:n})}
 save();done=null;step=0;badges();bump();px("AddToCart",{content_ids:[String(p.id)],content_name:p.name,value:p.sale_price*n,currency:"DZD"});
 if(openCart){CKM="cart";draw()}else toast(t("added"))}

/* ---------- product page (#p/<id>) ---------- */
let NQ=1,PDONE=null,tiltOn=false;
function show(id){if(!location.hash.startsWith("#p/"))PV_FROM_LIST=true;if(location.hash!="#p/"+id)location.hash="#p/"+id;else route()}
function closePV(){clearInterval(GT);if(history.length>1&&PV_FROM_LIST)history.back();else location.hash=""}
let PV_FROM_LIST=false;
function route(){const m_=location.hash.match(/^#p\/(\d+)/);
 if(m_&&loaded){const p=prod(+m_[1]);if(p){openPV(p);return}}
 if(document.body.classList.contains("pvm")){PV_FROM_LIST=false;LP=null;clearTimeout(lpT);$("pv").classList.remove("lp");document.body.classList.remove("pvm");$("pv").hidden=true;$("pv").innerHTML="";cur=null;if(CKM=="page")CKM="cart";const y=+(sessionStorage.getItem("hm_y")||0);requestAnimationFrame(()=>scrollTo(0,y))}}
function openPV(p){
 if(p.landing_on){openLP(p);return}
 LP=null;$("pv").classList.remove("lp");
 const fresh=!cur||cur.id!=p.id;
 if(fresh){if(!document.body.classList.contains("pvm"))sessionStorage.setItem("hm_y",String(scrollY));
  const fc=colors(p).find(c=>p.product_variants.some(v=>v.color_name==c[0]&&inSt(p,v)))||colors(p)[0]||[null];
  sel={col:fc[0],s:null,i:0};NQ=1;PDONE=null;
  const av=sizes(p).filter(z=>inSt(p,vOf(p,sel.col,z)));if(av.length==1)sel.s=av[0]}
 cur=p;op();CKM="page";$("cs").innerHTML="";$("pv").classList.toggle("lt",D.set.pv_bg=="light");
 document.body.classList.add("pvm");$("pv").hidden=false;pvDraw(fresh);if(fresh)scrollTo(0,0)}
function pvDraw(fresh){
 const p=cur;if(!p)return;const a=imgs(p,sel.col),old=p.old_price>p.sale_price,cn=catName(p.category_id),c=D.cats.find(x=>x.id==p.category_id)||{};
 const v=sel.s?vOf(p,sel.col,sel.s):null,so_=soldOut(p),w=D.wil.find(x=>x.code==ck.w);
 const rel=D.prods.filter(x=>x.id!=p.id&&!soldOut(x)).sort((x,y)=>(y.category_id==p.category_id)-(x.category_id==p.category_id)).slice(0,10);
 const img0=a[sel.i]||a[0];
 $("pv").innerHTML=`<div class="pvbg" style="${img0?`background-image:url('${esc(img0.url)}')`:""}"></div>
 <div class="pvw ${fresh?"in":""}">
  <div class="pvt"><button class="pvb" onclick="closePV()">${I.back} ${t("back")}</button>${cn?`<button class="pvc" onclick="location.hash='';setTimeout(()=>pickCat('${p.category_id}'),60)">${esc(cn)}</button>`:""}</div>
  <div class="pvg">
   ${galH(p,a,old,so_)}
   <div class="pvi">
    <h1 class="r1_">${esc(p.name)}</h1>
    <div class="pvp r2_"><b>${m(p.sale_price)}</b>${old?`<s>${m(p.old_price)}</s><span class="sv">${t("save")} ${m(p.old_price-p.sale_price)}</span>`:""}</div>
    <div class="r3_">${p.free_delivery_home?`<span class="fd">🚚 ${t("fh")}</span> `:""}${p.free_delivery_desk?`<span class="fd">🏢 ${t("fd")}</span>`:""}</div>
    <div class="lbl r3_">${t("col")}: <b>${esc(sel.col||"")}</b></div><div class="orbs r3_">${colors(p).map(x=>`<button class="orb2 ${x[0]==sel.col?"on":""}" title="${esc(x[0])}" style="--c:${esc(x[1])}" onclick="pvCol(this.title)" aria-pressed="${x[0]==sel.col}"><i></i><span>${esc(x[0])}</span></button>`).join("")}</div>
    <div class="lbl r4_" id="szl">${t("size")}${c.size_guide?` <button class="sgb" onclick="openG('size')">📏 ${t("sizeG")}</button>`:""}</div>
    <div class="row r4_">${sizes(p).map(z=>{const q=vOf(p,sel.col,z);return `<button class="sz ${sel.s==z?"on":""}" ${inSt(p,q)?"":"disabled"} onclick="sel.s='${esc(z)}';pvDraw()">${esc(z)}</button>`}).join("")}</div>
    <div class="stk r4_">${v&&trk_(p)?(v.stock>0?`<span class="ok">● ${t("inS")}${v.stock<=v.low_stock_alert?` — <b class="hot">${t("left")} (${v.stock})</b>`:""}</span>`:`<span class="no">● ${t("out")}</span>`):so_?`<span class="no">● ${t("out")}</span>`:`<span class="ok">● ${t("inS")}</span>`}</div>
    <div class="buy r5_"><div class="qt big"><button onclick="pvQ(-1)">−</button><span>${NQ}</span><button onclick="pvQ(1)">+</button></div>
     <button class="btn gh" ${so_?"disabled":""} onclick="pvAdd()">${I.bag}${t("add")}</button></div>
    <button class="btn glow r5_" style="width:100%" ${so_?"disabled":""} onclick="pvBuy()">⚡ ${t("buyNow")} — ${m(p.sale_price*NQ)}</button>
    <div class="trust r6_"><span>💵<b>${t("u1")}</b></span><span>🚚<b>${t("trust2")}</b></span><span>⏱<b>${w&&w.delay?esc(w.delay):t("trust3")}</b></span></div>
    ${p.description?`<div class="desc r6_"><h4>${t("descT")}</h4><p>${esc(p.description)}</p></div>`:""}
   </div>
  </div>
  <section class="po" id="pos"><h2>⚡ ${t("orderT")}</h2><p class="hint">${t("orderS")}</p><div id="po"></div></section>
  ${rel.length?`<section class="rel"><h2>${t("relT")}</h2><div class="rl">${rel.map(x=>`<button class="rc" onclick="show(${x.id})"><div class="ti">${pic(x,null)}</div><b>${esc(x.name)}</b><span class="price">${m(x.sale_price)}</span></button>`).join("")}</div></section>`:""}
 </div>
 <div class="pbar"><div><small>${esc(p.name)}</small><b>${m(p.sale_price*NQ)}</b></div><button class="btn glow" ${so_?"disabled":""} onclick="pvBuy()">⚡ ${t("buyNow")}</button></div>`;
 rck();
 galInit()}
function pvCol(c){const st=gStyle(),w=document.querySelector("#gsw,#gshw"),ev=window.event,b=ev&&ev.target&&ev.target.closest&&ev.target.closest("button");
 if(w&&c!=sel.col&&(st=="studio"||st=="show")&&!matchMedia("(prefers-reduced-motion:reduce)").matches){const a=imgs(cur,c);if(a.length){const r=w.getBoundingClientRect(),br=b?b.getBoundingClientRect():r,v=document.createElement("div");
  v.className="grev"+(st=="show"?" ct":"");v.style.setProperty("--ox",((br.left+br.width/2-r.left)/r.width*100)+"%");v.innerHTML=`<img src="${esc(a[0].url)}" alt="">`;w.appendChild(v);
  if(b){b.parentElement.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x==b))}requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.add("go")));
  clearTimeout(pvCol.t);pvCol.t=setTimeout(()=>pvCol2(c),720);return}}
 pvCol2(c)}
function pvCol2(c){sel.col=c;sel.i=0;const av=sizes(cur).filter(z=>inSt(cur,vOf(cur,c,z)));sel.s=sel.s&&av.includes(sel.s)?sel.s:av.length==1?av[0]:null;pvDraw();const g=document.querySelector(".gal");g&&g.classList.add("sw_")}
function pvQ(d){const v=sel.s?vOf(cur,sel.col,sel.s):null,mx=v?maxQ(cur,v):50;NQ=Math.max(1,Math.min(mx,NQ+d));if(NQ==mx&&d>0)toast(t("out"));pvDraw()}
function pvRe(){if(!LP)pvDraw()}
function pvBuyLP(){if(lpNeed())return;$("pos").scrollIntoView({behavior:"smooth",block:"start"})}
function needSize(){if(sel.s)return false;toast(t("pick"));const e=$("szl");e&&e.scrollIntoView({behavior:"smooth",block:"center"});document.querySelectorAll(".pvi .sz").forEach(b=>{b.classList.remove("shk");void b.offsetWidth;b.classList.add("shk")});return true}
function pvAdd(){if(needSize())return;const v=vOf(cur,sel.col,sel.s);if(!inSt(cur,v))return;addV(v,false,NQ)}
function pvBuy(){if(LP){pvBuyLP();return}if(needSize())return;$("pos").scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>{const e=document.querySelector("#po input");e&&!e.value&&e.focus({preventScroll:true})},600)}
/* ---------- product gallery: style chosen in admin (or per product) ---------- */
/* أشكال العرض: ستوديو (studio) و شوروم (show). أي قيمة قديمة تتحوّل لـ ستوديو */
const GSTY=["studio","show"];
const gStyle=()=>{const s=(cur&&cur.gallery_style)||D.set.pv_style||"studio";return GSTY.includes(s)?s:"studio"};
let GSW=0;const gTap=()=>{if(Date.now()-GSW>350)lbOpen(sel.i)};
const gAuto=()=>D.set.pv_autoplay!=="0"&&!matchMedia("(prefers-reduced-motion:reduce)").matches;
const gSeg=n=>n>1?`<div class="gseg ${gAuto()?"au":""}">${Array.from({length:n},(_,k)=>`<i class="${k<sel.i?"dn":k==sel.i?"on":""}"><b></b></i>`).join("")}</div>`:"";
const gAR=()=>({square:"1/1",tall:"3/4",portrait:"4/5"}[D.set.pv_frame]||"4/5");
const gZoom=()=>D.set.pv_zoom!=="0";
let GT=null,GRAF=0,GPAUSE=0;
function galH(p,a,old,so_){
 const st=gStyle(),n=a.length,ph=`<div class="sd ph">${tee((colors(p).find(x=>x[0]==sel.col)||[0,"#1e90ff"])[1])}</div>`;
 const badges=`${old?`<span class="tag big">-${Math.round((1-p.sale_price/p.old_price)*100)}%</span>`:""}${so_?`<span class="tag gr big">${t("sold")}</span>`:""}<button class="hrt ${isFav(p.id)?"on":""}" onclick="togFav(${p.id},this)" aria-label="favorite">${I.heart}</button>`;
 const im=(x,i)=>`<img src="${esc(x.url)}" alt="${esc(p.name)}" ${i?'loading="lazy"':'fetchpriority="high"'} onclick="lbOpen(${i})" draggable="false">`;
 const nav=n>1?`<button class="gnav pr" onclick="gGo(sel.i-1)" aria-label="prev">${I.down}</button><button class="gnav nx" onclick="gGo(sel.i+1)" aria-label="next">${I.down}</button>`:"";
 const dots=n>1?`<div class="gdots">${a.map((x,i)=>`<i class="${i==sel.i?"on":""}" onclick="gGo(${i})"></i>`).join("")}</div>`:"";
 const thumbs=n>1?`<div class="gth">${a.map((x,i)=>`<button class="${i==sel.i?"on":""}" onclick="gGo(${i})"><img src="${esc(x.url)}" alt="" loading="lazy"></button>`).join("")}</div>`:"";
 const hint=gZoom()&&n?`<p class="ghint">${t("zoomH")}</p>`:"";
 let h;
 if(!n)h=`<div class="tilt">${ph}${badges}</div>`;
 else if(st=="studio")h=`<div class="gsw" id="gsw">${gSeg(n)}${a.map((x,i)=>`<div class="gly ${i==sel.i?"on":""}"><img src="${esc(x.url)}" alt="${esc(p.name)}" ${i?'loading="lazy"':'fetchpriority="high"'} onclick="gTap()" draggable="false"></div>`).join("")}${badges}${n>1?`<div class="gth grail">${a.map((x,i)=>`<button class="${i==sel.i?"on":""}" onclick="gGo(${i})" aria-label="${i+1}"><img src="${esc(x.url)}" alt="" loading="lazy"></button>`).join("")}</div><span class="gcn">${sel.i+1} / ${n}</span>`:""}</div>`;
 else if(st=="show"){const u=esc((a[sel.i]||a[0]).url);h=`<div class="gshw" id="gshw"><span class="gped"></span><div class="grefl"><img src="${u}" alt=""></div><div class="gstg"><div class="git" id="git"><img src="${u}" alt="${esc(p.name)}" fetchpriority="high" onclick="gTap()" draggable="false"></div></div>${badges}${nav}</div>${dots}`}
 else if(st=="slider")h=`<div class="tilt" id="tilt"><div class="sl" id="sl" onscroll="gScroll()">${a.map((x,i)=>`<div class="sd"><div class="px">${im(x,i)}</div></div>`).join("")}</div><i class="shine"></i>${badges}${nav}</div>${dots}${thumbs}`;
 else if(st=="coverflow")h=`<div class="cvw">${badges}<div class="sl cf_" id="sl" onscroll="gScroll()">${a.map((x,i)=>`<div class="sd"><div class="cfi">${im(x,i)}<i class="rf"></i></div></div>`).join("")}</div>${nav}</div>${dots}`;
 else if(st=="grid")h=`<div class="gg">${badges}${a.map((x,i)=>`<div class="gi" style="--d:${i*90}ms">${im(x,i)}</div>`).join("")}</div>`;
 else if(st=="stories")h=`<div class="gsv">${badges}${a.map((x,i)=>`<div class="gi" style="--d:${i*60}ms">${im(x,i)}</div>`).join("")}</div>`;
 else if(st=="stack")h=`<div class="stw"><div class="stk_" id="stk">${a.map((x,i)=>`<div class="sc_" data-i="${i}">${im(x,i)}</div>`).join("")}</div>${badges}${nav}</div>${dots}<p class="ghint">${t("swipeH")}</p>`;
 else h=`<div class="flw">${badges}<div class="flo" id="flo"><img src="${esc(a[sel.i]?a[sel.i].url:a[0].url)}" alt="${esc(p.name)}" onclick="lbOpen(sel.i)" draggable="false"></div><i class="fsh"></i>${nav}</div>${thumbs}`;
 return `<div class="gal g-${st}" style="--ar:${gAR()}">${h}${st=="stack"?"":hint}</div>`}
function galInit(){
 clearInterval(GT);cancelAnimationFrame(GRAF);const st=gStyle(),a=cur?imgs(cur,sel.col):[];
 if(st=="slider"||st=="coverflow"){const s=$("sl");if(!s)return;if(sel.i)gCenter(s,sel.i,"auto");gFx();
  s.addEventListener("pointerdown",()=>GPAUSE=Date.now(),{passive:true});s.addEventListener("touchstart",()=>GPAUSE=Date.now(),{passive:true})}
 if(st=="studio"||st=="show")gSwipe($(st=="studio"?"gsw":"gshw"));
 if(st=="grid"||st=="stories"){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.15});document.querySelectorAll(".gal .gi").forEach(g=>o.observe(g))}
 if(st=="stack")stkInit();
 if(st=="slider")tiltInit();
 if(D.set.pv_autoplay!=="0"&&a.length>1&&["slider","coverflow","stack","float","studio","show"].includes(st)&&!matchMedia("(prefers-reduced-motion:reduce)").matches)
  GT=setInterval(()=>{if(!document.body.classList.contains("pvm")||document.hidden||Date.now()-GPAUSE<7000||!$("lb").hidden)return;gGo((sel.i+1)%a.length,1)},4200)}
function gSet(i){const a=imgs(cur,sel.col);if(!a.length)return;i=(i+a.length)%a.length;sel.i=i;
 document.querySelectorAll(".gal .gdots i").forEach((d,k)=>d.classList.toggle("on",k==i));document.querySelectorAll(".gal .gth button").forEach((d,k)=>d.classList.toggle("on",k==i));
 const bg=document.querySelector(".pvbg");if(bg&&a[i])bg.style.backgroundImage=`url('${a[i].url}')`}
function gGo(i,auto){if(!auto)GPAUSE=Date.now();const st=gStyle(),a=imgs(cur,sel.col);if(!a.length)return;i=(i+a.length)%a.length;
 if(st=="slider"||st=="coverflow"){const s=$("sl");if(s)gCenter(s,i,"smooth");return}
 if(st=="stack"){stkGo(i>sel.i||(i==0&&sel.i==a.length-1)?1:-1,i);return}
 if(st=="studio"){if(i==sel.i)return;document.querySelectorAll("#gsw .gly").forEach((e,k)=>e.classList.toggle("on",k==i));gSet(i);const sg=document.querySelector("#gsw .gseg");if(sg)sg.outerHTML=gSeg(a.length);const c=document.querySelector("#gsw .gcn");if(c)c.textContent=(i+1)+" / "+a.length;return}
 if(st=="show"){if(i==sel.i)return;const it=$("git");if(!it)return;const d=(i>sel.i?1:-1)*(document.dir=="rtl"?-1:1),im=it.querySelector("img"),rf=document.querySelector("#gshw .grefl img");gSet(i);
  it.style.transform=`rotateY(${d*90}deg) translateZ(-60px)`;it.classList.add("out");
  setTimeout(()=>{im.src=a[i].url;if(rf)rf.src=a[i].url;it.style.transition="none";it.style.transform=`rotateY(${-d*90}deg) translateZ(-60px)`;void it.offsetWidth;it.style.transition="";it.classList.remove("out");it.style.transform="none"},380);return}
 if(st=="float"){const f=$("flo");if(!f)return;const im=f.querySelector("img");f.classList.remove("swap");void f.offsetWidth;f.classList.add("swap");setTimeout(()=>{im.src=a[i].url},260);gSet(i);return}
 const g=document.querySelectorAll(".gal .gi")[i];g&&g.scrollIntoView({behavior:"smooth",block:"center"});gSet(i)}
/* سحب الصورة بالصبع (ستوديو و شوروم) */
function gSwipe(w){if(!w)return;let x0=null,y0=0;w.onpointerdown=e=>{x0=e.clientX;y0=e.clientY;GPAUSE=Date.now()};
 w.onpointerup=w.onpointercancel=e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)<45||Math.abs(dy)>Math.abs(dx))return;GSW=Date.now();
  const n=imgs(cur,sel.col).length,st=dx<0?1:-1;gGo((sel.i+(document.dir=="rtl"?-st:st)+n)%n)}}
/* center slide i (works in Arabic right-to-left and French left-to-right) */
function gCenter(s,i,b){const c=s.querySelectorAll(".sd")[i];if(!c)return;const r=s.getBoundingClientRect(),q=c.getBoundingClientRect();s.scrollBy({left:(q.left+q.width/2)-(r.left+r.width/2),behavior:b})}
function gScroll(){if(GRAF)return;GRAF=requestAnimationFrame(()=>{GRAF=0;gFx()})}
/* parallax (slider) and 3D coverflow: each picture moves according to its distance from the center */
function gFx(){const s=$("sl");if(!s)return;const r=s.getBoundingClientRect(),cx=r.left+r.width/2,cf=gStyle()=="coverflow";let best=0,bd=1e9;
 [...s.querySelectorAll(".sd")].forEach((c,k)=>{const b=c.getBoundingClientRect(),d=(b.left+b.width/2-cx)/b.width,ad=Math.abs(d);if(ad<bd){bd=ad;best=k}
  if(cf){const e=c.firstElementChild,cl=Math.max(-1.6,Math.min(1.6,d));e.style.transform=`perspective(900px) translateZ(${-Math.min(1,ad)*120}px) rotateY(${cl*-32}deg) scale(${1-Math.min(1,ad)*.12})`;e.style.opacity=String(1-Math.min(1,ad)*.45);c.style.zIndex=String(100-Math.round(ad*10))}
  else{const im=c.querySelector("img");if(im)im.style.transform=`translateX(${(-d*22).toFixed(2)}%) scale(${1.12-Math.min(1,ad)*.06})`}});
 if(best!=sel.i)gSet(best)}
/* stacked cards: drag the top card away, the next one comes up */
function stkLayout(){const cs=[...document.querySelectorAll("#stk .sc_")],n=cs.length;cs.forEach(c=>{const k=((+c.dataset.i-sel.i)%n+n)%n;c.style.zIndex=String(n-k);c.style.opacity=k>3?"0":"1";
 c.style.transform=k==0?"none":`translate(${(k*(document.dir=="rtl"?-1:1)*14)}px,${k*10}px) rotate(${(k%2?1:-1)*k*3.5}deg) scale(${1-k*.05})`;c.classList.toggle("top",k==0)})}
function stkGo(dir,to){const n=imgs(cur,sel.col).length;if(n<2)return;const top=document.querySelector("#stk .sc_.top");if(top){top.classList.add("fly");top.style.transform=`translateX(${dir*(document.dir=="rtl"?-1:1)*-130}%) rotate(${dir*-18}deg)`;top.style.opacity="0"}
 setTimeout(()=>{if(top)top.classList.remove("fly");gSet(to!=null?to:sel.i+dir);stkLayout()},320)}
function stkInit(){stkLayout();const w=$("stk");if(!w)return;let x0=null,dx=0,el=null,t0=0;
 w.onpointerdown=e=>{el=w.querySelector(".sc_.top");if(!el)return;x0=e.clientX;dx=0;t0=Date.now();GPAUSE=t0;el.classList.add("drag");w.setPointerCapture(e.pointerId)};
 w.onpointermove=e=>{if(x0==null||!el)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`};
 w.onpointerup=w.onpointercancel=e=>{if(x0==null||!el)return;el.classList.remove("drag");const fast=Math.abs(dx)>40&&Date.now()-t0<250;
  if(Math.abs(dx)>90||fast){const dir=(dx<0?1:-1)*(document.dir=="rtl"?-1:1);stkGo(dir)}else{el.style.transform="none";if(Math.abs(dx)<6)lbOpen(sel.i)}x0=null;el=null}}
/* 3D tilt: mouse on computers, phone movement on Android */
function tiltSet(x,y){const g=$("tilt");if(!g)return;g.style.setProperty("--rx",(-y*7).toFixed(2)+"deg");g.style.setProperty("--ry",(x*9).toFixed(2)+"deg");g.style.setProperty("--sx",(50+x*40)+"%");g.style.setProperty("--sy",(50+y*40)+"%")}
function tiltInit(){const g=$("tilt");if(!g||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 g.onmousemove=e=>{const r=g.getBoundingClientRect();tiltSet((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5)};g.onmouseleave=()=>tiltSet(0,0);
 if(!tiltOn&&"DeviceOrientationEvent"in window&&typeof DeviceOrientationEvent.requestPermission!="function"){tiltOn=true;let b0=null;
  addEventListener("deviceorientation",e=>{if(!document.body.classList.contains("pvm")||e.gamma==null)return;if(b0==null)b0=e.beta;tiltSet(Math.max(-1,Math.min(1,e.gamma/30))*.5,Math.max(-1,Math.min(1,(e.beta-b0)/30))*.5)},{passive:true})}}
/* lightbox with zoom */
let LB=0,LZ=false;
function lbOpen(i){if(!gZoom())return;GPAUSE=Date.now();LB=i;LZ=false;lbDraw();$("lb").hidden=false;requestAnimationFrame(()=>$("lb").classList.add("on"));document.documentElement.style.overflow="hidden"}
function lbClose(){$("lb").classList.remove("on");document.documentElement.style.overflow="";setTimeout(()=>{$("lb").hidden=true},250)}
function lbDraw(){const a=imgs(cur,sel.col),x=a[LB];if(!x)return;$("lb").innerHTML=`<button class="x lbx" onclick="lbClose()">${I.x}</button><div class="lbi ${LZ?"z":""}" onclick="lbZoom(event)"><img src="${esc(x.url)}" alt=""></div>${a.length>1?`<button class="gnav pr" onclick="LB=(LB-1+${a.length})%${a.length};LZ=false;lbDraw()">${I.down}</button><button class="gnav nx" onclick="LB=(LB+1)%${a.length};LZ=false;lbDraw()">${I.down}</button><div class="lbn">${LB+1} / ${a.length}</div>`:""}`}
function lbZoom(e){const d=e.currentTarget,im=d.querySelector("img"),r=im.getBoundingClientRect();LZ=!LZ;d.classList.toggle("z",LZ);im.style.transformOrigin=LZ?`${((e.clientX-r.left)/r.width*100).toFixed(1)}% ${((e.clientY-r.top)/r.height*100).toFixed(1)}%`:"50% 50%"}

/* ================= Landing pages (صفحة هبوط) — controlled from admin ================= */
let LP=null,CKT=0;
const lpData=p=>{const d=p&&p.landing&&typeof p.landing=="object"?p.landing:{};return d};
const lpLines=v=>Array.isArray(v)?v:String(v||"").split("\n").map(x=>x.trim()).filter(Boolean);
/* صورة الواجهة: إذا حطيتها في الإدارة تظهر هي الأولى في المتجر. صور القطع تبقى في _all */
function lpPrep(){D.prods.forEach(p=>{if(!p.landing_on||p._all)return;p._all=p.product_images;const cv=lpData(p).cover;
 if(cv)p.product_images=[{url:cv,position:-1,color_name:null}];else{const a=p._all.filter(i=>!(i.part>0));p.product_images=a.length?a:p._all}})}
function lpPieces(p){
 if(p.is_pack&&(D.packItems||[]).some(x=>x.pack_id==p.id))return (D.packItems||[]).filter(x=>x.pack_id==p.id).sort((a,b)=>a.position-b.position).map(x=>prod(x.product_id)).filter(Boolean);
 const P=Array.isArray(lpData(p).pieces)?lpData(p).pieces:[],all=p._all||p.product_images,ks=[...new Set(p.product_variants.map(v=>v.part||0))].sort((a,b)=>a-b);
 if(ks.length<2)return[Object.assign({},p,{product_images:all,name:(P[0]&&P[0].name)||p.name})];
 return ks.map(k=>({id:p.id,part:k,name:(P[k]&&P[k].name)||p.name,sale_price:(P[k]&&+P[k].price)||0,track_stock:p.track_stock,product_variants:p.product_variants.filter(v=>(v.part||0)==k),product_images:all.filter(i=>(i.part||0)==k)}))}
const lpMulti=()=>LP&&LP.pcs.length>1;
const lpCols=q=>colors(q);
const lpImg=(q,c)=>{const e=q.product_images.filter(i=>c&&i.color_name==c).sort((x,y)=>x.position-y.position);if(e.length)return e[0].url;const a=imgs(q,c);return a.length?a[0].url:""};
function lpFirstColor(q){const cs=lpCols(q);const i=cs.findIndex(c=>q.product_variants.some(v=>v.color_name==c[0]&&inSt(q,v)));return i<0?0:i}
function openLP(p){
 const fresh=!LP||LP.p.id!=p.id;
 if(fresh){const pcs=lpPieces(p);LP={p,pcs,st:pcs.map(q=>{const c=lpFirstColor(q),cn=(lpCols(q)[c]||[])[0],av=sizes(q).filter(z=>inSt(q,vOf(q,cn,z)));return{c,s:av.length==1?av[0]:null}}),cur:0,done:false,q:1};PDONE=null;
  if(!document.body.classList.contains("pvm"))sessionStorage.setItem("hm_y",String(scrollY))}
 cur=p;op();CKM="page";$("cs").innerHTML="";document.body.classList.add("pvm");$("pv").hidden=false;$("pv").classList.add("lp");$("pv").classList.remove("lt");
 lpDraw(fresh);if(fresh){scrollTo(0,0);px("ViewContent",{content_name:p.name,content_ids:[String(p.id)],value:p.sale_price,currency:"DZD"})}}
const lpSrc=i=>{const q=LP.pcs[i],c=lpCols(q)[LP.st[i].c];return lpImg(q,c?c[0]:null)};
const lpCN=i=>{const c=lpCols(LP.pcs[i])[LP.st[i].c];return c?c[0]:""};
function lpEnded(){const e=lpData(LP.p).end;return e&&new Date(e).getTime()<=Date.now()}
function lpDraw(fresh){
 const p=LP.p,d=lpData(LP.p),n=LP.pcs.length,sum=LP.pcs.reduce((a,q)=>a+q.sale_price,0),pack=LP.pcs.length>1,old=pack?Math.max(sum,p.old_price||0):(p.old_price>p.sale_price?p.old_price:0);
 const chips=lpLines(d.chips);if(!chips.length){if(old>p.sale_price)chips.push(t("save")+" "+m(old-p.sale_price));if(p.free_delivery_desk)chips.push("🏢 "+t("fd"));if(p.free_delivery_home)chips.push("🏠 "+t("fh"));chips.push("💵 "+t("u1"))}
 const trust=lpLines(d.trust).map(x=>x.split("|").map(y=>y.trim()));const TR=trust.length?trust:[[t("u1"),""],[t("trust2"),p.free_delivery_desk?t("fd"):""],[t("lpCall"),""]];
 const ic=['<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>','<path d="M1 5h13v11H1zM14 9h4l4 4v3h-8"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>','<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>','<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>','<path d="M12 2l3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 9l6-1z"/>'];
 const ord=[1,0,2].filter(i=>i<n);const cls=n==1?["b"]:n==2?["a","c"]:["a","b","c"];
 $("pv").innerHTML=`<div class="lpw">
 <section class="l-hero"><button class="pvb l-back" onclick="closePV()">${I.back} ${t("back")}</button><button class="l-rep" onclick="lpReplay()" aria-label="replay">↺</button>
  <div><div class="l-stage" id="lst">${(n<=3?LP.pcs.map((q,i)=>i):[0,1,2]).map((i,k)=>`<div class="l-g ${cls[k]||"c"}" data-i="${i}"><img src="${esc(lpSrc(i))}" alt=""></div>`).join("")}</div>
  <div class="l-ht"><h1>${esc(d.title||p.name)}</h1>${d.sub?`<p class="l-sub">${esc(d.sub)}</p>`:""}
   <div class="l-price"><b id="lcnt" class="nn">0</b><small>${t("cur")}</small>${old>p.sale_price?`<s class="nn">${Number(old).toLocaleString("fr-FR")}</s>`:""}</div>
   <div class="l-chips">${chips.map((c,i)=>`<span class="l-chip ${i==0&&old>p.sale_price&&!lpLines(d.chips).length?"y":""}">${esc(c)}</span>`).join("")}</div>
   <a class="l-cta" href="javascript:void 0" onclick="$('lstd').scrollIntoView({behavior:'smooth'})">${esc(d.cta||t("lpBuild"))} ↓</a></div></div></section>
 ${d.end?`<div class="l-cd" id="lcd"><span id="lcdt">⏳ ${t("lpEnds")}</span><span class="l-u" id="lcdu"></span></div>`:""}
 <section class="l-studio" id="lstd"><div class="l-wrap"><h2>${pack?t("lpStudio"):t("lpChoose")}</h2><p class="mute_">${t("lpStudioS")}</p></div>
  ${n>1?`<div class="l-tabs" id="ltabs"></div>`:""}<div class="l-lane" id="llane"></div><div class="l-ctl" id="lctl"></div></section>
 <section class="l-band"><div class="l-wrap l-pr"><div><h2>${pack?t("lpWhy"):t("lpPrice")}</h2><div class="l-tbl">
  ${pack?LP.pcs.map(q=>`<div class="l-row"><span>${esc(q.name)}</span><s>${m(q.sale_price)}</s></div>`).join(""):old>p.sale_price?`<div class="l-row"><span>${t("lpBefore")}</span><s>${m(old)}</s></div>`:""}
  ${p.free_delivery_desk||p.free_delivery_home?`<div class="l-row"><span>${p.free_delivery_desk?t("lpDeskD"):t("lpHomeD")}</span><b style="color:#22c55e">${t("free")}</b></div>`:""}
  <div class="l-row t"><span>${pack?t("lpPackP"):t("lpPriceNow")}</span><b>${m(p.sale_price)}</b></div></div></div>
  ${old>p.sale_price?`<div class="l-save"><span class="mute_">${t("lpWin")}</span><b><span id="lsv" class="nn">0</span> ${t("cur")}</b>${p.free_delivery_desk?`<span class="mute_">+ ${t("lpDeskFee")}</span>`:""}</div>`:""}</div></section>
 <section class="l-band l-dark"><div class="l-wrap"><h2>${t("lpTrust")}</h2><div class="l-tr">${TR.map((x,i)=>`<div class="l-ti"><svg viewBox="0 0 24 24">${ic[i%ic.length]}</svg><b>${esc(x[0])}</b>${x[1]?`<span>${esc(x[1])}</span>`:""}</div>`).join("")}</div></div></section>
 ${p.description?`<section class="l-band"><div class="l-wrap"><div class="desc"><h4>${t("descT")}</h4><p>${esc(p.description)}</p></div></div></section>`:""}
 <section class="l-band" id="pos"><div class="po" style="margin-top:0"><h2>⚡ ${t("orderT")}</h2><div class="l-sum" id="lsum"></div>
  ${!pack?`<div class="l-q"><span>${t("lpQty")}</span><div class="qt big"><button onclick="lpQ(-1)">−</button><span id="lq">${LP.q}</span><button onclick="lpQ(1)">+</button></div></div>`:""}
  <div id="po"></div></div></section>
 </div>
 <div class="pbar"><span class="l-bt" id="lbt"></span><div><small id="lbs"></small><b id="lbp">${m(p.sale_price*LP.q)}</b></div><button class="btn glow" onclick="pvBuy()">⚡ ${t("buyNow")}</button></div>`;
 if(LP.done)lpAssemble(true);else lpShow(LP.cur,0);lpSync();rck();lpCD();
 const sv=$("lsv");if(sv){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){lpCount(sv,old-p.sale_price,1100,0);o.disconnect()}},{threshold:.4});o.observe(sv)}
 lpCount($("lcnt"),p.sale_price,1400,fresh?2000:0);
 const io2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io2.unobserve(x.target)}}),{threshold:.2});document.querySelectorAll(".l-ti").forEach((el,k)=>{el.style.transitionDelay=k*110+"ms";io2.observe(el)})}
function lpCount(el,to,ms,delay){if(!el)return;setTimeout(()=>{const t0=performance.now();const f=tt=>{const k=Math.min(1,(tt-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e).toLocaleString("fr-FR");if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},delay)}
function lpReplay(){const st=$("lst"),c=st.innerHTML;st.innerHTML="";requestAnimationFrame(()=>{st.innerHTML=c});document.querySelectorAll(".l-ht>*").forEach(e=>{e.style.animation="none";void e.offsetWidth;e.style.animation=""});$("lcnt").textContent="0";lpCount($("lcnt"),LP.p.sale_price,1400,2000)}
function lpTabs(){const e=$("ltabs");if(!e)return;e.innerHTML=LP.pcs.map((q,i)=>`<button class="l-tab ${i==LP.cur&&!LP.done?"on":""} ${LP.st[i].s?"dn_":""}" onclick="lpTab(${i})"><span class="l-ti_"><img src="${esc(lpSrc(i))}" alt=""></span>${esc(q.name)}<small>${LP.st[i].s?esc(lpCN(i))+" · "+esc(LP.st[i].s):t("lpPick")}</small></button>`).join("")}
function lpPiece(i,cls){const s=LP.st[i];return`<div class="l-pc ${cls||""}"><span class="l-ped"></span><div class="l-lay"><img src="${esc(lpSrc(i))}" alt="${esc(LP.pcs[i].name)}" id="lpimg">${s.s?`<span class="l-stamp">✓ ${esc(s.s)}</span>`:""}</div></div>`}
function lpCtl(){const e=$("lctl");if(LP.done){e.innerHTML=`<button class="btn glow" onclick="pvBuy()">⚡ ${t("buyNow")} — ${m(LP.p.sale_price*LP.q)}</button><div class="l-nav"><button onclick="lpEdit()">✏️ ${t("lpEdit")}</button></div>`;return}
 const i=LP.cur,q=LP.pcs[i],s=LP.st[i],cn=lpCN(i),n=LP.pcs.length;
 e.innerHTML=`<h3>${esc(q.name)}${lpMulti()&&q.sale_price?` <s>${m(q.sale_price)}</s>`:""}</h3>
 <div class="l-cols">${lpCols(q).map((c,j)=>`<button class="orb_ ${j==s.c?"on":""}" style="--c:${esc(c[1])}" onclick="lpCol(${j},this)"><i></i>${esc(c[0])}</button>`).join("")}</div>
 <div class="l-szs" id="lszs">${sizes(q).map(z=>`<button class="sz ${s.s==z?"on":""}" ${inSt(q,vOf(q,cn,z))?"":"disabled"} onclick="lpSz('${esc(z)}')">${esc(z)}</button>`).join("")}</div>
 ${n>1?`<div class="l-nav">${i>0?`<button onclick="lpShow(${i-1},-1)">→ ${t("lpPrev")}</button>`:""}${i<n-1?`<button onclick="lpShow(${i+1},1)">${t("lpNext")} ←</button>`:LP.st.every(x=>x.s)?`<button onclick="lpAssemble()">${t("lpSee")} ✓</button>`:""}</div>`:""}`}
function lpGlow(){const c=(lpCols(LP.pcs[LP.cur])[LP.st[LP.cur].c]||[0,"#14161c"])[1],st=$("lstd");if(st)st.style.setProperty("--glow",LP.done?"#123a73":"color-mix(in srgb,"+c+" 35%,#123a73)")}
function lpShow(i,dir){const lane=$("llane");if(!lane)return;const old=lane.firstElementChild,back=dir<0;
 if(old&&dir){old.classList.add("out");if(back)old.classList.add("bk");setTimeout(()=>old.remove(),560)}else lane.innerHTML="";
 LP.cur=i;lane.insertAdjacentHTML("beforeend",lpPiece(i,dir?"inn"+(back?" bk":""):""));lpTabs();lpCtl();lpGlow()}
function lpTab(i){if(LP.done){LP.done=false;$("llane").innerHTML="";lpShow(i,0);return}if(i!=LP.cur)lpShow(i,i>LP.cur?1:-1)}
function lpEdit(){LP.done=false;$("llane").innerHTML="";lpShow(0,0)}
function lpAssemble(quiet){LP.done=true;const lane=$("llane");if(!lane)return;const old=lane.firstElementChild;if(old&&!quiet){old.classList.add("out");setTimeout(()=>old.remove(),560)}else lane.innerHTML="";
 const n=LP.pcs.length,cls=n==1?["b"]:n==2?["a","c"]:["a","b","c"];
 setTimeout(()=>{if(!LP||!lane.isConnected)return;lane.insertAdjacentHTML("beforeend",`<div class="l-done"><div class="l-ready">${t("lpReady")} ✓<small>${LP.pcs.map((q,i)=>esc(q.name)+" "+esc(lpCN(i))+" "+esc(LP.st[i].s)).join(" · ")}</small></div><span class="l-ped" style="width:min(90vw,520px)"></span>
  ${LP.pcs.slice(0,3).map((q,i)=>`<div class="l-g ${cls[i]}" style="width:${n==1?50:36}%"><img src="${esc(lpSrc(i))}" alt=""></div>`).join("")}</div>`);if(!quiet)lpBurst()},quiet?0:380);
 lpTabs();lpCtl();lpGlow();if(!quiet)px("AddToCart",{content_name:LP.p.name,content_ids:[String(LP.p.id)],value:LP.p.sale_price*LP.q,currency:"DZD"})}
function lpCol(j,b){const i=LP.cur,s=LP.st[i];if(j==s.c)return;const lay=document.querySelector("#llane .l-pc:last-child .l-lay");s.c=j;
 const q=LP.pcs[i],cn=lpCN(i);if(s.s&&!inSt(q,vOf(q,cn,s.s)))s.s=null;
 if(lay){const r=b.getBoundingClientRect(),lr=lay.getBoundingClientRect(),nx=new Image();nx.src=lpSrc(i);nx.className="nx";nx.alt="";lay.style.setProperty("--ox",((r.left+r.width/2-lr.left)/lr.width*100)+"%");lay.appendChild(nx);
  requestAnimationFrame(()=>requestAnimationFrame(()=>nx.classList.add("go")));setTimeout(()=>{const pi=$("lpimg");if(pi)pi.src=nx.src;nx.remove()},780)}
 lpCtl();lpTabs();lpGlow();lpSync()}
function lpSz(z){const i=LP.cur;LP.st[i].s=z;const lay=document.querySelector("#llane .l-pc:last-child .l-lay");if(lay){const o=lay.querySelector(".l-stamp");o&&o.remove();lay.insertAdjacentHTML("beforeend",`<span class="l-stamp">✓ ${esc(z)}</span>`)}
 lpCtl();lpTabs();lpSync();setTimeout(()=>{if(!LP||LP.done)return;const nx=LP.st.findIndex(x=>!x.s);if(nx<0)lpAssemble();else if(nx!=LP.cur)lpShow(nx,nx>LP.cur?1:-1)},650)}
function lpQ(d){LP.q=Math.max(1,Math.min(20,LP.q+d));const e=$("lq");if(e)e.textContent=LP.q;lpSync();rck()}
function lpSync(){if(!LP)return;const n=LP.st.filter(x=>x.s).length;
 const sm=$("lsum");if(sm)sm.innerHTML=LP.pcs.map((q,i)=>LP.st[i].s?`<span>${esc(q.name)} ${esc(lpCN(i))} ${esc(LP.st[i].s)}</span>`:`<span class="miss">${esc(q.name)}: ${t("pick")}</span>`).join("");
 const bt=$("lbt");if(bt)bt.innerHTML=LP.pcs.slice(0,3).map((q,i)=>`<img src="${esc(lpSrc(i))}" alt="">`).join("");
 const bs=$("lbs");if(bs)bs.textContent=n==LP.pcs.length?LP.pcs.map((q,i)=>lpCN(i)+" "+LP.st[i].s).join(" · "):`${n} / ${LP.pcs.length} ${t("lpReadyN")}`;
 const bp=$("lbp");if(bp)bp.textContent=m(LP.p.sale_price*LP.q);
 document.querySelectorAll("#lst .l-g").forEach(el=>{const im=el.querySelector("img"),s=lpSrc(+el.dataset.i);if(s&&!im.src.endsWith(s)){im.style.opacity=0;setTimeout(()=>{im.src=s;im.style.opacity=1},200)}})}
function lpNeed(){const i=LP.st.findIndex(x=>!x.s);if(i<0)return false;toast(t("pick"));$("lstd").scrollIntoView({behavior:"smooth"});if(LP.done){LP.done=false;$("llane").innerHTML=""}lpShow(i,0);
 setTimeout(()=>document.querySelectorAll("#lszs .sz").forEach(b=>{b.classList.remove("shk");void b.offsetWidth;b.classList.add("shk")}),500);return true}
function lpItems(){if(LP.st.some(x=>!x.s))return[];const vs=LP.pcs.map((q,i)=>vOf(q,lpCN(i),LP.st[i].s));if(vs.some(v=>!v))return[];
 if(LP.p.is_pack&&LP.pcs[0]&&LP.pcs[0].id!=LP.p.id)return[{pack:LP.p.id,vs:vs.map(v=>v.id),q:LP.q}];
 return vs.length>1?[{lp:LP.p.id,vs:vs.map(v=>v.id),q:LP.q}]:[{v:vs[0].id,pid:LP.p.id,q:LP.q}]}
let lpT=null;function lpCD(){clearTimeout(lpT);const d=LP&&lpData(LP.p);if(!d||!d.end||!$("lcd"))return;const ms=new Date(d.end).getTime()-Date.now();
 if(!(ms>0)){$("lcd").classList.add("end");$("lcdt").textContent=t("lpEnded");$("lcdu").innerHTML="";document.querySelectorAll("#pv .pbar .btn,#lctl .btn,#sb").forEach(b=>b.disabled=true);return}
 const u=[[Math.floor(ms/864e5),t("lpD")],[Math.floor(ms/36e5)%24,t("lpH")],[Math.floor(ms/6e4)%60,t("lpM")],[Math.floor(ms/1e3)%60,t("lpS")]],el=$("lcdu");
 if(!el.children.length)el.innerHTML=u.map(x=>`<span><b></b><small>${x[1]}</small></span>`).join("");
 [...el.querySelectorAll("b")].forEach((b,k)=>{const v=String(u[k][0]).padStart(2,"0");if(b.textContent!=v){b.textContent=v;b.classList.remove("tk");void b.offsetWidth;b.classList.add("tk")}});lpT=setTimeout(lpCD,1000)}
function lpBurst(){let cf=$("lcf");if(!cf){cf=document.createElement("div");cf.id="lcf";cf.className="l-cf";document.body.appendChild(cf)}const cols=["#1e90ff","#6cc0ff","#ffffff","#ffd24d","#22c55e"];
 cf.innerHTML=Array.from({length:40},(_,i)=>{const a=Math.random()*Math.PI*2,r=140+Math.random()*240;return`<i style="background:${cols[i%5]};--tx:${Math.cos(a)*r}px;--ty:${Math.sin(a)*r-80}px;--tr:${Math.random()*720}deg;animation-delay:${Math.random()*.15}s"></i>`}).join("");setTimeout(()=>cf.innerHTML="",1800)}
/* swipe between pieces */
document.addEventListener("pointerdown",e=>{const l=e.target.closest&&e.target.closest("#llane");if(!l||!LP||LP.done)return;const x0=e.clientX;const up=ev=>{document.removeEventListener("pointerup",up);const dx=ev.clientX-x0;if(Math.abs(dx)<50)return;const st=(dx<0?-1:1)*(document.dir=="rtl"?1:-1),n=LP.cur+st;if(n>=0&&n<LP.pcs.length)lpShow(n,st)};document.addEventListener("pointerup",up)});

/* ---------- Facebook / TikTok Pixel (IDs from admin) ---------- */
function pxInit(){const fb=String(D.set.fb_pixel||"").replace(/\D/g,""),tt=String(D.set.tt_pixel||"").replace(/[^A-Za-z0-9]/g,"");
 if(fb&&!window.fbq){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",fb);fbq("track","PageView")}
 if(tt&&!window.ttq){!function(w,d,t){w.TiktokAnalyticsObject=t;var q=w[t]=w[t]||[];q.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];q.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<q.methods.length;i++)q.setAndDefer(q,q.methods[i]);q.instance=function(t){for(var e=q._i[t]||[],n=0;n<q.methods.length;n++)q.setAndDefer(e,q.methods[n]);return e};q.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";q._i=q._i||{};q._i[e]=[];q._i[e]._u=i;q._t=q._t||{};q._t[e]=+new Date;q._o=q._o||{};q._o[e]=n||{};var o=d.createElement("script");o.type="text/javascript";o.async=!0;o.src=i+"?sdkid="+e+"&lib="+t;var a=d.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};q.load(tt);q.page()}(window,document,"ttq")}}
function px(ev,d){try{if(window.fbq)fbq("track",ev,d);if(window.ttq){const k={ViewContent:"ViewContent",AddToCart:"AddToCart",InitiateCheckout:"InitiateCheckout",Purchase:"CompletePayment"}[ev];if(k)ttq.track(k,d)}}catch(e){}}

/* ---------- generic sheet: search / favorites / tracking / contact ---------- */
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ًͯ-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي");
function hay(p){const c=D.cats.find(x=>x.id==p.category_id)||{};return norm([p.name,p.description,c.name_ar,c.name_fr,c.slug,colors(p).map(x=>x[0]).join(" "),sizes(p).join(" ")].join(" "))}
function searchRes(q){const w=norm(q).split(/\s+/).filter(Boolean);if(!w.length)return[];return D.prods.filter(p=>{const h=hay(p);return w.every(x=>h.includes(x))}).sort((a,b)=>(norm(b.name).includes(norm(q))?1:0)-(norm(a.name).includes(norm(q))?1:0))}
const resH=p=>`<button class="res" onclick="show(${p.id})"><div class="ti">${pic(p,null)}</div><div><b>${esc(p.name)}</b><small>${esc(catName(p.category_id))}</small><span class="price">${m(p.sale_price)}</span></div>${soldOut(p)?`<span class="no">${t("sold")}</span>`:""}</button>`;
function srch(){const q=$("gq").value,r=searchRes(q);$("gr").innerHTML=q.trim()?(r.length?`<p class="hint" style="margin:4px 0">${r.length} ${t("results")}</p>`+r.slice(0,40).map(resH).join(""):`<p class="empty">${t("noRes")}</p>`):""}
function openG(k,keep){
 gsMode=k;let h=`<button class="x" onclick="op()" aria-label="${t("close")}">${I.x}</button>`;
 if(k=="search"){const q=keep&&$("gq")?$("gq").value:(openG.q||"");
  h+=`<h3 class="tt">${t("srch").replace("…","")}</h3><div class="srow"><input id="gq" type="search" autocomplete="off" placeholder="${t("srch")}" value="${esc(q)}" oninput="srch()"></div><div id="gr"></div>`;
  $("gs").innerHTML=h;op("gs");gsMode=k;srch();if(!keep)setTimeout(()=>$("gq").focus(),350);return}
 if(k=="size"){const c=(cur&&D.cats.find(x=>x.id==cur.category_id))||{},ls=String(c.size_guide||"").split("\n").map(x=>x.trim()).filter(Boolean),tb=ls.filter(x=>x.includes("|")).map(x=>x.split("|").map(y=>y.trim()));
  h+=`<h3 class="tt">📏 ${t("sizeG")}</h3>${tb.length?`<div style="overflow-x:auto"><table class="sgt">${tb.map((r,i)=>`<tr>${r.map(x=>i?`<td>${esc(x)}</td>`:`<th>${esc(x)}</th>`).join("")}</tr>`).join("")}</table></div>`:""}${ls.filter(x=>!x.includes("|")).map(x=>`<p class="hint" style="margin:8px 0">${esc(x)}</p>`).join("")}`}
 if(k=="fav"){const l=fav.map(prod).filter(Boolean);
  h+=`<h3 class="tt">${t("m_fav")} ❤️</h3>`+(l.length?l.map(resH).join(""):`<p class="empty">${t("favE")}</p>`)}
 if(k=="track"){
  h+=`<h3 class="tt">${t("trT")}</h3><input id="tn" inputmode="numeric" placeholder="${t("trN")}" value="${esc(trk.n)}" oninput="trk.n=this.value"><input id="tp" inputmode="tel" dir="ltr" placeholder="${t("trP")}" value="${esc(trk.p)}" oninput="trk.p=this.value"><button class="btn" style="width:100%" ${trk.busy?"disabled":""} onclick="track()">${I.truck}${t("trB")}</button><div id="tr">${trkH()}</div>`}
 if(k=="contact"){const wa=waNum(),ig=(D.set.instagram||"").replace(/^@/,""),ph=phNum();
  h+=`<h3 class="tt">${t("ctT")}</h3><p class="hint" style="margin:0 0 6px">${t("ctS")}</p><div class="cl"><a href="tel:${esc(ph)}">${I.phone}<div>${t("ctPh")}<span dir="ltr">${esc(ph)}</span></div></a><a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${I.wa}<div>${t("ctWa")}<span dir="ltr">${esc(ph)}</span></div></a>${ig?`<a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">${I.ig}<div>${t("ctIg")}<span dir="ltr">@${esc(ig)}</span></div></a>`:""}</div>`}
 $("gs").innerHTML=h;op("gs");gsMode=k}
const FLOW=["new","confirming","shipped","delivered"];
function trkH(){
 if(!trk.r)return"";if(trk.r=="err")return`<p class="empty">${t("trErr")}</p>`;if(!trk.r.length)return`<p class="empty">${t("trNo")}</p>`;
 return trk.r.map(o=>{const bad=["cancelled","returned","store_cancelled"].includes(o.status),ix=o.status=="preparing"?1:FLOW.indexOf(o.status);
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

/* ---------- cart & checkout (same form for the cart and the product page) ---------- */
let CKM="cart",ORDREF=null,ORDKEY=null;
const line=i=>{const p=prod(i.pid),v=p&&p.product_variants.find(x=>x.id==i.v);return p&&v?{p,v}:null};
function qty(x,d){const i=cart[x],l=line(i);if(!l)return;const n=i.q+d;if(n<1)cart.splice(x,1);else if(n<=maxQ(l.p,l.v))i.q=n;else toast(t("out"));save();badges();draw()}
/* items being ordered: the cart, or the product open on its page */
function ckItems(){if(CKM=="page"&&LP)return lpItems();if(CKM=="page"){const v=cur&&sel.s?vOf(cur,sel.col,sel.s):null;return v?[{v:v.id,pid:cur.id,q:NQ}]:[]}return cart}
function ckSub(){if(CKM=="page"&&LP)return LP.p.sale_price*LP.q;if(CKM=="page")return cur?cur.sale_price*NQ:0;return cart.reduce((a,i)=>{const l=line(i);return a+(l?l.p.sale_price*i.q:0)},0)}
const dlv=()=>{const w=D.wil.find(x=>x.code==ck.w);if(!w)return null;const ps=CKM=="page"?(cur?[cur]:[]):cart.map(i=>{const l=line(i);return l&&l.p}).filter(Boolean);const f=ps.some(p=>ck.t=="desk"?p.free_delivery_desk:p.free_delivery_home);return f?0:ck.t=="desk"?w.desk_price:w.home_price};
const inp=(k,ph,ex="")=>`<input value="${esc(fv[k])}" placeholder="${ph}" oninput="fv.${k}=this.value" ${ex}>`;
const wHasDesk=w=>w&&w.has_desk!==false;
function rck(){if(CKM=="page"){const e=$("po");if(e)e.innerHTML=PDONE?doneH(PDONE,true):ckForm()}else draw()}
async function setW(c){ck.w=c;fv.commune="";fv.cq="";cOpen=false;if(c&&!COM[c]){const r=await sb.from("communes").select("*").eq("wilaya_code",c).order("name_fr");COM[c]=r.data||[]}const w=D.wil.find(x=>x.code==c);if(w&&!wHasDesk(w)&&ck.t=="desk")ck.t="home";if(CKM=="page"){if(LP)rck();else pvDraw()}else draw()}
/* communes available for the current delivery type (same rule as the database) */
function comOpts(){const cm=COM[ck.w]||[];if(ck.t!="desk")return cm;const d=cm.filter(c=>c.has_desk);return d.length?d:cm}
const cNm=c=>L=="ar"?c.name_ar:c.name_fr;
let cOpen=false;
function comList(){const q=norm(fv.cq),o=comOpts().filter(c=>!q||norm(c.name_ar+" "+c.name_fr).includes(q));
 return o.length?o.map(c=>{const n=cNm(c);return`<li class="${fv.commune==n?"on":""}" data-n="${esc(n)}" onclick="pickC(this.dataset.n)"><span>${esc(n)}</span>${c.has_desk?`<small>🏢 ${t("hasD")}</small>`:""}</li>`}).join(""):`<li style="color:var(--mute)">${t("noRes")}</li>`}
function pickC(n){fv.commune=n;fv.cq="";cOpen=false;rck()}
function openC(){cOpen=true;rck();setTimeout(()=>{const e=$("cq");if(e){e.focus();e.scrollIntoView({block:"center",behavior:"smooth"})}},50)}
/* ---------- كود البرومو ---------- */
let PRM=null;
/* المنتجات اللي في الطلب ضرك، و«قاعدة» التخفيض = سعر المنتجات اللي يخدم عليها الكود برك */
function ckPids(){if(CKM=="page")return LP?[LP.p.id]:cur?[cur.id]:[];return [...new Set(cart.map(i=>{const l=line(i);return l?l.p.id:null}).filter(Boolean))]}
const prOn=id=>!PRM||!PRM.products||!PRM.products.length||PRM.products.includes(+id);
function prBase(){if(!PRM)return 0;if(!PRM.products||!PRM.products.length)return ckSub();
 if(CKM=="page"){const id=LP?LP.p.id:cur?cur.id:null;return id&&prOn(id)?ckSub():0}
 return cart.reduce((a,i)=>{const l=line(i);return a+(l&&prOn(l.p.id)?l.p.sale_price*i.q:0)},0)}
const prD=()=>PRM?Math.round(prBase()*PRM.pct/100):0;
/* جهاز الزبون: رقم عشوائي يتحفظ في الهاتف (القرعة تتربط بيه وبرقم الهاتف في الخادم) */
const DEV=(()=>{let d="";try{d=localStorage.getItem("hm_dev")||""}catch(e){}if(!/^[A-Za-z0-9-]{16,64}$/.test(d)){d=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():Array.from({length:32},()=>"abcdef0123456789"[Math.random()*16|0]).join("");try{localStorage.setItem("hm_dev",d)}catch(e){}}return d})();
async function prApply(){const c=String(fv.promo||"").trim().toUpperCase();if(!c)return toast(t("prPh"));const b=$("prb");if(b){b.disabled=true;b.textContent="…"}
 let data=null;
 try{let r=await sb.rpc("draw_promo",{p_code:c,p_device:DEV,p_products:ckPids()});
  if(r.error&&/PGRST202|Could not find the function/i.test((r.error.code||"")+" "+(r.error.message||"")))r=await sb.rpc("check_promo",{p_code:c});
  if(r.error)throw r.error;data=r.data}
 catch(e){toast("❌ "+t("prBad"));rck();if(CKM=="page")pvRe();return}
 if(data&&data.ok){PRM={code:data.code,pct:data.percent,rnd:!!data.random,products:Array.isArray(data.products)&&data.products.length?data.products.map(Number):null,names:data.names||null};fv.promo="";px("AddPaymentInfo",{});rck();if(CKM=="page")pvRe();prReveal(data)}
 else{toast("❌ "+((data&&data.msg)||t("prBad"))+(data&&Array.isArray(data.names)&&data.names.length?" — "+t("prOnly")+" "+data.names.join("، "):""));rck();if(CKM=="page")pvRe()}}
/* ---------- كشف التخفيض بشكل سينمائي ---------- */
function prReveal(d){const pct=+d.percent,fresh=!!d.new,rnd=!!d.random,tier=pct>=20?3:pct>=10?2:1,sv=Math.round(prBase()*pct/100);
 const old=$("rvl");if(old)old.remove();
 const el=document.createElement("div");el.className="rvl t"+tier;el.id="rvl";el.setAttribute("role","dialog");el.setAttribute("aria-modal","true");
 el.innerHTML=`<div class="rv-bg"></div><div class="rv-rays"></div><canvas id="rvc"></canvas><div class="rv-flash"></div>
 <div class="rv-in"><div class="rv-chip">🎟️ <b dir="ltr">${esc(d.code)}</b></div>
 <div class="rv-t" id="rvt">${rnd&&fresh?t("rvRoll"):t("rvYour")}</div>
 <div class="rv-num" dir="ltr"><span class="rv-m">-</span><span id="rvn">${rnd&&fresh?(d.min||2):pct}</span><span class="rv-p">%</span><i class="rv-ring"></i></div>
 <div class="rv-msg" id="rvm"></div><div class="rv-sv" id="rvs"></div>
 <button class="rv-go" id="rvg" type="button">${t("rvGo")}</button>
 ${rnd?`<p class="rv-lock">🔒 ${t("rvLock")}</p>`:""}</div>`;
 document.body.appendChild(el);document.body.style.overflow="hidden";requestAnimationFrame(()=>el.classList.add("on"));
 const close=()=>{el.classList.add("out");setTimeout(()=>{el.remove();document.body.style.overflow="";const n=document.querySelector('#po [autocomplete="name"],.sheet [autocomplete="name"]');if(n&&!n.value){n.focus({preventScroll:false})}},350)};
 $("rvg").onclick=close;
 const land=()=>{$("rvn").textContent=pct;el.classList.add("hit");
  $("rvm").textContent=rnd&&!fresh?t("rvKept"):tier==3?t("rv3"):tier==2?t("rv2"):t("rv1");
  if(sv>0)$("rvs").innerHTML=t("rvSave")+` <b dir="ltr">${m(sv)}</b>`;
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)rvConfetti($("rvc"),tier);if(navigator.vibrate)try{navigator.vibrate(tier==3?[60,40,120]:60)}catch(e){}};
 if(!(rnd&&fresh)||matchMedia("(prefers-reduced-motion:reduce)").matches){setTimeout(land,rnd?450:250);return}
 /* عجلة الأرقام: تدور بسرعة وتتباطأ حتى تحبس على النسبة */
 const lo=d.min||2,hi=d.max||30,steps=26;let k=0;
 const tick=()=>{k++;const n=$("rvn");if(!n)return;if(k>=steps){land();return}
  let v;do{v=lo+Math.floor(Math.random()*(hi-lo+1))}while(v==+n.textContent&&hi>lo);n.textContent=v;n.parentElement.classList.remove("bp");void n.offsetWidth;n.parentElement.classList.add("bp");
  setTimeout(tick,40+Math.pow(k/steps,3)*380)};setTimeout(tick,500)}
function rvConfetti(c,tier){if(!c)return;const W=c.width=innerWidth,H=c.height=innerHeight,x=c.getContext("2d");
 const C=tier==3?["#ffd54a","#ffb300","#fff3b0","#ff8f00","#ffffff"]:tier==2?["#b388ff","#7c4dff","#e1bee7","#5fb4ff","#ffffff"]:["#5fb4ff","#1e90ff","#bde3ff","#ffffff","#7cc4ff"];
 const P=Array.from({length:tier==3?220:150},()=>{const a=Math.random()*Math.PI*2,v=6+Math.random()*(tier==3?14:10);return{x:W/2,y:H*.42,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:3+Math.random()*5,c:C[Math.random()*C.length|0],s:Math.random()*6.28,w:.1+Math.random()*.3,l:0}});
 const t0=performance.now();const f=now=>{const el=now-t0;x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.32;p.vx*=.985;p.x+=p.vx;p.y+=p.vy;p.s+=p.w;x.save();x.translate(p.x,p.y);x.rotate(p.s);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-el/3200);x.fillRect(-p.r,-p.r/2,p.r*2,p.r);x.restore()});if(el<3300&&document.body.contains(c))requestAnimationFrame(f)};requestAnimationFrame(f)}
/* ---------- عدّاد البرومو في الواجهة ---------- */
let PB=null,PBT=null;
async function pbLoad(){try{const{data,error}=await sb.rpc("promo_banner",{});if(error||!Array.isArray(data)||!data.length){PB=null;pbDraw();return}
 const now=Date.now(),live=data.filter(p=>new Date(p.starts_at)<=now&&new Date(p.ends_at)>now),up=data.filter(p=>new Date(p.starts_at)>now);PB=live[0]||up[0]||null;pbDraw()}catch(e){}}
function pbDraw(){const el=$("pbn");if(!el)return;clearInterval(PBT);if(!PB){el.hidden=true;return}
 const st=new Date(PB.starts_at).getTime(),en=new Date(PB.ends_at).getTime(),live=Date.now()>=st;
 const iso=x=>"\u2066"+x+"\u2069",off=PB.mode=="random"?t("pbRnd").replace("-{a}%",iso("-"+PB.min+"%")).replace("-{b}%",iso("-"+PB.max+"%")):t("pbFix").replace("-{a}%",iso("-"+PB.percent+"%"));
 el.hidden=false;el.className="pbn "+(live?"live":"soon");
 el.innerHTML=`<div class="pb-h">${live?t("pbLive"):t("pbSoon")}</div><div class="pb-c" dir="ltr">${["d","h","m","s"].map(k=>`<div class="pb-u"><b id="pb_${k}">00</b><small>${t("pb_"+k)}</small></div>`).join('<i class="pb-sep">:</i>')}</div><div class="pb-o">${esc(off)}</div>${Array.isArray(PB.names)&&PB.names.length?`<div class="pb-n">${t("prOnly")} ${esc(PB.names.join("، "))}</div>`:""}${PB.title?`<div class="pb-x">${esc(PB.title)}</div>`:""}`;
 const tick=()=>{let ms=(live?en:st)-Date.now();if(ms<=0){clearInterval(PBT);setTimeout(pbLoad,1200);return}const z=n=>String(n).padStart(2,"0"),s_=Math.floor(ms/1e3);
  const v={d:Math.floor(s_/86400),h:Math.floor(s_%86400/3600),m:Math.floor(s_%3600/60),s:s_%60};for(const k in v){const b=$("pb_"+k);if(b&&b.textContent!=z(v[k])){b.textContent=z(v[k]);b.classList.remove("fl");void b.offsetWidth;b.classList.add("fl")}}
  const du=$("pb_d");if(du)du.parentElement.style.display=v.d?"":"none",du.parentElement.nextElementSibling&&(du.parentElement.nextElementSibling.style.display=v.d?"":"none")};
 tick();PBT=setInterval(tick,1000)}
function prRm(){PRM=null;rck();if(CKM=="page")pvRe()}
function ckForm(){
 if(!CKT)CKT=Date.now();
 const w=D.wil.find(x=>x.code==ck.w),cm=COM[ck.w]||[],d=dlv(),sub=ckSub(),pg=CKM=="page";
 return `<input class="hpx" tabindex="-1" aria-hidden="true" autocomplete="off" name="hm_site_url" value="${esc(fv.hp||"")}" oninput="fv.hp=this.value">${inp("name",t("name"),'autocomplete="name"')}${inp("ph",t("ph"),'inputmode="tel" autocomplete="tel" dir="ltr"')}${inp("ph2",t("ph2"),'inputmode="tel" dir="ltr"')}
  <select aria-label="${t("wil")}" onchange="setW(this.value)"><option value="">${t("pickW")}</option>${D.wil.map(x=>`<option value="${x.code}" ${ck.w==x.code?"selected":""}>${String(x.code).padStart(2,"0")} - ${esc(L=="ar"?x.name_ar:x.name_fr)}</option>`).join("")}</select>
  <div class="tg"><button class="${ck.t=="home"?"on":""}" onclick="ck.t='home';rck();${pg?"pvRe()":""}">🏠 ${t("home")}</button><button class="${ck.t=="desk"?"on":""}" ${w&&!wHasDesk(w)?"disabled":""} onclick="ck.t='desk';if(!comOpts().some(c=>cNm(c)==fv.commune))fv.commune='';rck();${pg?"pvRe()":""}">🏢 ${t("desk")}</button></div>
  ${w&&!wHasDesk(w)?`<p class="hint">${t("nodesk")}</p>`:""}
  ${ck.w&&cm.length?`<div class="cbx">${cOpen?`<input id="cq" type="search" autocomplete="off" placeholder="${t("pickCs")}" value="${esc(fv.cq)}" oninput="fv.cq=this.value;$('cl').innerHTML=comList()"><ul id="cl">${comList()}</ul>`:`<button class="sel ${fv.commune?"":"ph"}" onclick="openC()"><span>${esc(fv.commune||t("pickC"))}</span>${I.down}</button>`}</div>`:ck.w?inp("commune",t("com")):""}
  ${inp("addr",t("addr"),'autocomplete="street-address"')}${inp("ig",t("ig"),'dir="ltr" autocapitalize="none"')}<textarea placeholder="${t("note")}" oninput="fv.note=this.value">${esc(fv.note)}</textarea>
  ${PRM?`<div class="prm on"><span>🎟️ <b dir="ltr">${esc(PRM.code)}</b> · ${t("prOk")} <b dir="ltr">-${PRM.pct}%</b>${PRM.names&&PRM.names.length?`<small class="prn">${prBase()>0?t("prOnly"):"⚠️ "+t("prNone")} ${esc(PRM.names.join("، "))}</small>`:""}</span><button type="button" onclick="prRm()" aria-label="✕">✕</button></div>`:`<div class="prm"><input id="prc" placeholder="${t("prPh")}" value="${esc(fv.promo||"")}" oninput="fv.promo=this.value.toUpperCase().replace(/[^A-Z0-9_-]/g,'');this.value=fv.promo" autocapitalize="characters" autocomplete="off" dir="ltr" maxlength="20" onkeydown="if(event.key=='Enter')prApply()"><button type="button" id="prb" onclick="prApply()">${t("prBtn")}</button></div>`}
  ${pg&&cur?`<div class="sum"><span>${esc(cur.name)}${sel.s?` · ${esc(sel.col)} · ${esc(sel.s)}`:""} ×${NQ}</span><span>${m(sub)}</span></div>`:`<div class="sum"><span>${t("sub")}</span><span>${m(sub)}</span></div>`}
  ${PRM?`<div class="sum dc"><span>${t("prDisc")} (${esc(PRM.code)})</span><span>-${m(prD(sub))}</span></div>`:""}<div class="sum"><span>${t("dl")}</span><span>${d===null?"—":d===0?t("free"):m(d)}</span></div><div class="sum t"><span>${t("tot")}</span><span>${m(sub-prD(sub)+(d||0))}</span></div>
  <button class="btn ${pg?"glow":""}" id="sb" style="width:100%;margin-top:14px" onclick="send()">${t("send")}</button>${pg?"":`<button style="width:100%;margin-top:8px;color:var(--mute)" onclick="step=0;draw()">${t("back")}</button>`}`}
function doneH(n,pg){return `<div class="dn"><svg class="ck_" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><div class="dt">${t("okT")}</div><p>${t("okP")}: <b>#${esc(n)}</b></p><p class="hint" style="margin:0">${t("okS")}</p><a class="btn" style="margin-top:16px" href="https://wa.me/${waNum()}" target="_blank" rel="noopener">${I.wa}${t("wa")}</a><br><button class="btn gh" style="margin-top:10px" onclick="trk.n='${esc(n)}';openG('track')">${I.truck}${t("m_track")}</button>${pg?`<br><button class="btn gh" style="margin-top:10px" onclick="PDONE=null;rck()">${t("again")}</button>`:""}<div class="cf">${Array.from({length:18},(_,i)=>`<i style="--i:${i}"></i>`).join("")}</div></div>`}
function draw(){
 if(CKM=="page"&&document.body.classList.contains("pvm")){CKM="cart"}
 let h=`<button class="x" onclick="op()" aria-label="${t("close")}">${I.x}</button><h3 class="tt">${t("cart")}</h3>`;
 if(done){$("cs").innerHTML=h+doneH(done,false);op("cs");return}
 const rows=cart.map((i,x)=>({i,x,l:line(i)})).filter(r=>r.l);
 if(!rows.length)h+=`<p class="empty">${t("empty")}</p><button class="btn" style="width:100%" onclick="navGo('shop')">${t("cta")}</button>`;
 else{
  h+=rows.map(({i,x,l})=>`<div class="ci"><div class="ti" onclick="show(${l.p.id})">${pic(l.p,l.v.color_name)}</div><div><b>${esc(l.p.name)}</b><br><small style="color:var(--mute)">${esc(l.v.color_name)} · ${esc(l.v.size)}</small><div class="qt"><button onclick="qty(${x},-1)">−</button><span>${i.q}</span><button onclick="qty(${x},1)">+</button></div></div><b>${m(l.p.sale_price*i.q)}</b></div>`).join("");
  if(step==0)h+=`<div class="sum t"><span>${t("sub")}</span><span>${m(ckSub())}</span></div><button class="btn" style="width:100%;margin-top:14px" onclick="step=1;draw()">${t("order")}</button>`;
  else h+=`<div style="height:12px"></div>`+ckForm()}
 const sc=$("cs").scrollTop;$("cs").innerHTML=h;$("cs").scrollTop=sc;op("cs")}
async function send(){
 if(busy)return;
 if(CKM=="page"&&(LP?lpNeed():needSize()))return;
 const items=ckItems();if(!items.length)return toast(t("empty"));
 const ph=(fv.ph||"").replace(/[\s.-]/g,"");
 if(!(fv.name||"").trim()||!ck.w||!(fv.commune||"").trim()||!(fv.addr||"").trim()||!ph)return toast(t("req"));
 if((COM[ck.w]||[]).length&&!comOpts().some(c=>cNm(c)==fv.commune))return toast(t("badC"));
 if(!/^(0|\+?213)?[567]\d{8}$/.test(ph))return toast(t("badph"));
 /* حماية من البوتات: خانة مخفية لا يراها الإنسان + استمارة تعمّرت في أقل من ثانيتين */
 if(fv.hp||Date.now()-(CKT||0)<2000){CKT=Date.now();return toast(t("slow"))}
 busy=true;const b=$("sb");b.disabled=true;b.textContent=t("sending");
 const key=JSON.stringify(items)+"|"+ph+"|"+ck.w+"|"+ck.t+"|"+(PRM?PRM.code:"");if(key!=ORDKEY){ORDKEY=key;ORDREF="hm-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10)}
 const args={p_ref:ORDREF,p_name:fv.name,p_phone:ph,p_wilaya:+ck.w,p_commune:fv.commune,p_address:fv.addr,p_delivery_type:ck.t,p_items:items.map(i=>i.lp?{lp_id:i.lp,variants:i.vs,qty:i.q}:i.pack?{pack_id:i.pack,variants:i.vs,qty:i.q}:{variant_id:i.v,qty:i.q}),p_phone2:fv.ph2||null,p_instagram:fv.ig||null,p_note:fv.note||null};
 if(PRM){args.p_promo=PRM.code;args.p_device=DEV;
  /* الكود العشوائي: نتأكد بالرقم (إذا هذا الرقم سحب من قبل، يرجع نفس التخفيض الأول) */
  if(PRM.products&&prBase()<=0){busy=false;toast("❌ "+t("prNone")+" "+(PRM.names||[]).join("، "));rck();if(CKM=="page")pvRe();return}
  if(PRM.rnd){const r=await sb.rpc("draw_promo",{p_code:PRM.code,p_device:DEV,p_phone:ph,p_products:ckPids()});const dd=r.data;
   if(!r.error&&dd&&!dd.ok){busy=false;PRM=null;toast("❌ "+dd.msg);rck();if(CKM=="page")pvRe();return}
   if(!r.error&&dd&&dd.ok&&+dd.percent!==PRM.pct){busy=false;PRM.pct=+dd.percent;rck();if(CKM=="page")pvRe();toast("🔒 "+t("rvPhone").replace("-{p}%","\u2066-"+dd.percent+"%\u2069"));return}}}
 let {data,error}=await sb.rpc("place_order",args);
 /* if the database was not updated yet (old place_order without p_ref), send the order the old way */
 if(error&&/PGRST202|p_ref|Could not find the function/i.test((error.code||"")+" "+(error.message||""))){delete args.p_ref;delete args.p_device;({data,error}=await sb.rpc("place_order",args))}
 busy=false;
 if(error){const net=/Failed to fetch|NetworkError|Load failed|network/i.test(error.message||"");toast(net?t("netErr"):(error.message||t("err")));b.disabled=false;b.textContent=t("send");if(/البرومو/.test(error.message||"")){PRM=null;busy=false;rck()}return}
 ORDREF=null;ORDKEY=null;CKT=0;PRM=null;
 trk.p=ph;
 px("Purchase",{value:ckSub(),currency:"DZD",content_ids:items.map(i=>String(i.lp||i.pack||i.pid||i.v))});
 if(CKM=="page"){PDONE=data;NQ=1;if(LP){LP.q=1}rck();$("pos").scrollIntoView({behavior:"smooth",block:"start"});load();return}
 done=data;cart=[];save();step=0;paint();draw()}


/* ---------- لافتة النيون في الواجهة (بلاصة المنتجات الطائرة) ---------- */
let NZT=[];
function neoInit(){const el=$("neo");if(!el||el.dataset.ok)return;el.dataset.ok=1;
 const F=f=>`<text class="nz-t w" x="195" y="100" text-anchor="middle" font-size="88" stroke-width="3.2">HM</text><text class="nz-t b" x="180" y="176" text-anchor="middle" font-size="70" stroke-width="3">ZONE</text><text class="nz-t b" x="318" y="176" text-anchor="middle" font-size="38" stroke-width="2.6">16</text>`;
 const S=st=>`<svg class="nz-ns" viewBox="0 0 390 330" preserveAspectRatio="xMidYMid meet" ${st||""} aria-hidden="true">${F()}</svg>`;
 const rnd=Math.random;
 el.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
 <filter id="nzgw" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2" result="a"/><feGaussianBlur stdDeviation="7" result="b"/><feGaussianBlur stdDeviation="16" result="c"/><feFlood flood-color="#4aa8ff"/><feComposite in2="c" operator="in" result="cc"/><feMerge><feMergeNode in="cc"/><feMergeNode in="cc"/><feMergeNode in="b"/><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="nzgb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2" result="a"/><feGaussianBlur stdDeviation="8" result="b"/><feGaussianBlur stdDeviation="18" result="c"/><feFlood flood-color="#1e90ff"/><feComposite in2="c" operator="in" result="cc"/><feFlood flood-color="#3aa0ff"/><feComposite in2="b" operator="in" result="bb"/><feMerge><feMergeNode in="cc"/><feMergeNode in="cc"/><feMergeNode in="bb"/><feMergeNode in="a"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>
 <div class="nz-sky"></div><div class="nz-sp" id="nzsp"></div><div class="nz-p" id="nzmain">${S()}</div>
 <div class="nz-eq" id="nzeq">${Array.from({length:17},(_,i)=>`<i style="--h:${8+Math.round(Math.abs(Math.sin(i*1.7))*22)}px;animation-delay:${-(i*.13)}s"></i>`).join("")}</div>
 <div class="nz-wet"><div class="nz-p" id="nzwet">${S('style="position:absolute;left:0;top:-118px;width:100%;height:330px"')}</div></div>
 <div class="nz-rain">${Array.from({length:34},()=>`<i style="left:${(rnd()*110).toFixed(1)}%;animation-duration:${(.5+rnd()*.5).toFixed(2)}s;animation-delay:${(-rnd()).toFixed(2)}s;opacity:${(.3+rnd()*.6).toFixed(2)}"></i>`).join("")}</div>`;
 const T=[...$("nzmain").querySelectorAll(".nz-t")],W=[...$("nzwet").querySelectorAll(".nz-t")],later=(f,ms)=>NZT.push(setTimeout(f,ms));
 const set=(i,on,off)=>{[T[i],W[i]].forEach(t=>{t.classList.toggle("on",on);t.classList.toggle("off",!!off)})};
 const flick=(i,done)=>{const q=[60,70,40,120,50,200,60];let k=0,on=false;const f=()=>{on=!on;set(i,on);if(k<q.length)later(f,q[k++]);else{set(i,true);done&&done()}};f()};
 const run=()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches){T.forEach((_,i)=>set(i,true));$("nzsp").classList.add("on");$("nzeq").classList.add("on");return}
  T.forEach((_,i)=>later(()=>flick(i,()=>$("nzsp").classList.add("on")),300+i*600));later(()=>$("nzeq").classList.add("on"),2100);
  const fault=()=>later(()=>{if(!document.hidden){set(2,true,1);later(()=>{set(2,true);later(()=>{set(2,true,1);later(()=>set(2,true),90)},70)},110)}fault()},2600+rnd()*3000);later(fault,3600)};
 /* نبدا كي تبان الواجهة */
 const go=()=>{const wl=$("wl");if(wl&&!wl.hidden){setTimeout(go,300);return}if(el.dataset.run)return;el.dataset.run=1;(document.fonts&&document.fonts.load?document.fonts.load('40px "Sedgwick Ave Display"',"HMZONE16").catch(()=>0):Promise.resolve()).then(()=>setTimeout(run,150))};
 if("IntersectionObserver"in window){const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){go();o.disconnect()}},{threshold:.25});o.observe(el)}else go()}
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
$("home").onclick=e=>{e.preventDefault();navGo("home")};
$("lg").onclick=()=>{L=L=="ar"?"fr":"ar";localStorage.setItem("hm_lang",L);paint()};
document.querySelectorAll("#bn button").forEach(b=>b.onclick=()=>navGo(b.dataset.n));
addEventListener("keydown",e=>{if(e.key=="Escape"){if($("lb")&&!$("lb").hidden)lbClose();else op()}});
addEventListener("hashchange",route);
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
