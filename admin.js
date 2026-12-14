const cfg=window.HM,sb=supabase.createClient(cfg.url,cfg.key);
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// الرقم يُعزل باتجاه LTR حتى لا ينقلب داخل النص العربي (3 000 وليس 000 3)
const DA=n=>"\u2066"+Math.round(Number(n||0)).toLocaleString("fr-FR").replace(/[\u202f\u00a0]/g," ")+"\u2069 دج";
const toast=s=>{const e=$("ts");e.textContent=s;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),3000)};
const ST={new:"جديد",confirming:"لم يرد على الاتصال 1",preparing:"لم يرد على الاتصال 2",shipped:"مؤكدة",delivered:"تم التسليم",cancelled:"ملغى",store_cancelled:"ملغاة من المتجر",returned:"روتور"};
const FINAL=["cancelled","returned","store_cancelled"];
const EXC={ads:"إعلانات",production:"إنتاج",printing:"طباعة",other:"أخرى"};
const SO=["XXS","XS","S","M","L","XL","XXL","3XL","4XL"],so=x=>SO.indexOf(x)<0?99:SO.indexOf(x);
let WIL=[],WM={},CATS=[],TAB="dash",P={mo:null,a:null,b:null},R={};
const ym=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
const ds=d=>ym(d)+"-"+String(d.getDate()).padStart(2,"0");
function setMonth(v){const[y,m]=v.split("-").map(Number);P.mo=v;P.a=new Date(y,m-1,1);P.b=new Date(y,m,1)}
function setRange(f,t){if(!f||!t)return;P.mo=null;P.a=new Date(f+"T00:00:00");P.b=new Date(new Date(t+"T00:00:00").getTime()+864e5)}
function prevRange(){if(P.mo){const[y,m]=P.mo.split("-").map(Number);return[new Date(y,m-2,1),new Date(y,m-1,1)]}const d=P.b-P.a;return[new Date(P.a-d),P.a]}
setMonth(ym(new Date()));
async function all(q){let out=[],f=0;for(;;){const{data,error}=await q().range(f,f+999);if(error)throw error;out=out.concat(data||[]);if(!data||data.length<1000)break;f+=1000}return out}
const main=h=>$("main").innerHTML=h;
const loading=()=>main('<p class="mu" style="padding:30px;text-align:center">جارٍ التحميل…</p>');
function openM(h){$("md").innerHTML=`<button class="x" onclick="closeM()">✕</button>`+h;$("md").classList.add("on");$("ov").classList.add("on")}
function closeM(){$("md").classList.remove("on","cmode");$("ov").classList.remove("on");if(typeof CM!="undefined"&&CM){CM=null;badges();if(TAB=="orders"){ORD=[];R.orders()}else if(TAB=="today")go("today")}}
const guard=f=>async(...a)=>{try{return await f(...a)}catch(e){console.error(e);const b=$("svp");if(b)b.disabled=false;
 let m=e&&e.message||"حدث خطأ";if(/JWT|jwt expired|401/i.test(m))m="انتهت الجلسة، أعد تحميل الصفحة وسجّل الدخول";else if(/Failed to fetch|NetworkError/i.test(m))m="لا يوجد اتصال بالإنترنت، أعد المحاولة";toast(m)}};
const ok=r=>{if(r&&r.error)throw r.error;return r};
function csv(name,rows){const t=rows.map(r=>r.map(c=>{c=String(c??"");if(/^[=+\-@\t\r]/.test(c)&&isNaN(+c))c="'"+c;return /[;"\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(";")).join("\r\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+t],{type:"text/csv;charset=utf-8"}));a.download=name;a.click()}

/* ---------- Auth ---------- */
async function boot(){const{data}=await sb.auth.getSession();data.session?enter():showLogin();
 try{sb.auth.onAuthStateChange(ev=>{if(ev=="SIGNED_OUT"&&!$("app").hidden)showLogin("انتهت الجلسة، سجّل الدخول مرة أخرى")})}catch(e){}}
function showLogin(msg){$("app").hidden=true;$("login").hidden=false;$("lerr").textContent=msg||""}
async function doLogin(){
 $("lerr").textContent="";const{error}=await sb.auth.signInWithPassword({email:$("em").value.trim(),password:$("pw").value});
 if(error)return $("lerr").textContent="البريد أو كلمة السر غير صحيحة";enter()}
async function enter(){
 const{data:gu,error:ge}=await sb.auth.getUser(),u=gu&&gu.user;
 if(ge||!u){await sb.auth.signOut().catch(()=>{});return showLogin("انتهت الجلسة، سجّل الدخول مرة أخرى")}
 const r=await sb.from("admins").select("user_id").eq("user_id",u.id);
 if(r.error){await sb.auth.signOut();return showLogin("خطأ في قاعدة البيانات: "+r.error.message)}
 if(!r.data||!r.data.length){await sb.auth.signOut();return showLogin("هذا الحساب ليس حساب إدارة")}
 await baseData();$("login").hidden=true;$("app").hidden=false;buildTabs();go("today");badges();setTimeout(autoShip,4000)}
async function logout(){await sb.auth.signOut();showLogin()}
async function baseData(){
 const[w,c]=await Promise.all([sb.from("wilayas").select("*").order("code"),sb.from("categories").select("*").order("position")]);
 WIL=w.data||[];WM={};WIL.forEach(x=>WM[x.code]=x);CATS=c.data||[]}
const TABS=[["today","🏠 اليوم"],["promo","🎟️ البرومو"],["dash","📊 المالية"],["orders","📦 الطلبات"],["products","👕 المنتجات"],["hero","🖼️ الواجهة"],["stock","🏷️ المخزون"],["expenses","💸 المصاريف"],["delivery","🚚 التوصيل"],["cats","🗂️ التصنيفات"],["content","✏️ النصوص"],["reports","📑 التقارير"]];
const NGRP=[["البيع",["today","orders","promo"]],["السلعة",["products","stock","hero"]],["المال",["dash","expenses","reports"]],["الإعدادات",["delivery","cats","content"]]];
const TL=k=>(TABS.find(t=>t[0]==k)||[k,k])[1];let NBADGE={};
function buildTabs(){const nb=k=>NBADGE[k]?`<em>${NBADGE[k]}</em>`:"";
 $("tabs").innerHTML=NGRP.map(g=>`<div class="ngr">${g[0]}</div>`+g[1].map(k=>`<button data-t="${k}" onclick="go('${k}')">${TL(k)}${nb(k)}</button>`).join("")).join("");
 let b=$("bnav");if(!b){b=document.createElement("nav");b.id="bnav";$("app").appendChild(b)}
 const ic=k=>TL(k).split(" ")[0],nm=k=>TL(k).split(" ").slice(1).join(" ");
 b.innerHTML=`<button data-t="today" onclick="go('today')"><i>🏠</i>اليوم</button><button data-t="orders" onclick="go('orders')"><i>📦</i>الطلبات${nb("orders")}</button><button class="pl" onclick="plusM()"><i>＋</i>جديد</button><button data-t="products" onclick="go('products')"><i>👕</i>المنتجات${nb("products")}</button><button data-t="more" onclick="moreM()"><i>☰</i>المزيد</button>`;
 document.querySelectorAll("#tabs button,#bnav button").forEach(x=>x.classList.toggle("on",x.dataset.t==TAB||(x.dataset.t=="more"&&TAB&&!["today","orders","products"].includes(TAB))))}
function moreM(){openM(`<h3>كل الأقسام</h3>${NGRP.map(g=>`<div class="ngr">${g[0]}</div><div class="mgr">${g[1].map(k=>`<button class="${TAB==k?"on":""}" onclick="closeM();go('${k}')"><i>${TL(k).split(" ")[0]}</i>${TL(k).split(" ").slice(1).join(" ")}${NBADGE[k]?`<em>${NBADGE[k]}</em>`:""}</button>`).join("")}</div>`).join("")}`)}
function plusM(){openM(`<h3>واش تحب تدير؟</h3><div class="mgr">
 <button onclick="closeM();callMode()"><i>📞</i>وضع الاتصال<small>تأكيد الطلبات واحد بواحد</small></button>
 <button onclick="closeM();goOrders('all',1)"><i>🚚</i>الشحن الجماعي<small>ابعث المؤكدة مرة وحدة</small></button>
 <button onclick="closeM();go('products').then(()=>prodM())"><i>👕</i>منتج جديد</button>
 <button onclick="closeM();go('expenses')"><i>💸</i>مصروف جديد</button></div>`)}
async function badges(){try{const[a,b]=await Promise.all([sb.from("orders").select("id",{count:"exact",head:true}).eq("status","new"),lowStock()]);NBADGE={orders:a.count||0,products:(b||[]).length||0,stock:(b||[]).length||0};buildTabs()}catch(e){}}
async function goOrders(f,bulk){OF.s=f||"all";OF.bulk=false;OF.view="list";await go("orders");if(bulk)bulkTog()}
async function go(t){TAB=t;document.querySelectorAll("#tabs button,#bnav button").forEach(b=>b.classList.toggle("on",b.dataset.t==t||(b.dataset.t=="more"&&!["today","orders","products"].includes(t))));scrollTo(0,0);loading();try{await R[t]()}catch(e){console.error(e);main(`<p class="no" style="padding:20px">تعذّر التحميل: ${esc(e.message)}</p>`)}}
const pbar=()=>`<div class="pb"><label>الشهر <input type="month" value="${P.mo||""}" onchange="this.value&&setMonth(this.value);go(TAB)"></label><label>من <input type="date" id="pf" value="${ds(P.a)}"></label><label>إلى <input type="date" id="pt" value="${ds(new Date(P.b-864e5))}"></label><button class="bt s" onclick="setRange($('pf').value,$('pt').value);go(TAB)">تطبيق</button></div>`;

/* ---------- Finance ---------- */
function calc(oc,od,ex,wm){
 const sum=(a,k)=>a.reduce((x,o)=>x+(o[k]||0),0),cnt=s=>oc.filter(o=>o.status==s).length;
 const sales=sum(od,"total"),cogs=sum(od,"products_cost"),dl=sum(od,"delivery_cost"),dcol=sum(od,"delivery_price");
 const retLoss=oc.filter(o=>o.status=="returned").reduce((x,o)=>x+(o.delivery_cost||0)+((wm[o.wilaya_code]||{}).return_cost||0),0);
 const e=c=>ex.filter(x=>x.category==c).reduce((s,x)=>s+x.amount,0);
 const ads=e("ads"),prod=e("production"),prt=e("printing"),oth=e("other"),exp=ads+prod+prt+oth,gross=sales-cogs-dl-retLoss;
 return{orders:oc.length,delivered:od.length,cancelled:cnt("cancelled")+cnt("store_cancelled"),returned:cnt("returned"),pending:oc.filter(o=>["new","confirming","preparing","shipped"].includes(o.status)).length,sales,cogs,dl,dcol,retLoss,ads,prod,prt,oth,exp,gross,net:gross-exp,od,ex}}
async function fin(a,b){
 const f=["id","status","total","subtotal","products_cost","delivery_price","delivery_cost","wilaya_code","created_at","delivered_at"].join(",");
 const[oc,od,ex]=await Promise.all([
  all(()=>sb.from("orders").select(f).gte("created_at",a.toISOString()).lt("created_at",b.toISOString())),
  all(()=>sb.from("orders").select(f).eq("status","delivered").gte("delivered_at",a.toISOString()).lt("delivered_at",b.toISOString())),
  all(()=>sb.from("expenses").select("*").gte("expense_date",ds(a)).lt("expense_date",ds(b)))]);
 return calc(oc,od,ex,WM)}
function bars(labels,series,gw,bw){
 const n=labels.length,w=Math.max(300,n*gw+30),h=190,top=12,bot=26,vals=series.flatMap(s=>s.v),mx=Math.max(0,...vals),mn=Math.min(0,...vals),rg=(mx-mn)||1,y=v=>top+(mx-v)/rg*(h-top-bot),z=y(0);
 let g=`<line x1="0" x2="${w}" y1="${z}" y2="${z}" stroke="var(--line)"/>`;
 labels.forEach((l,i)=>{series.forEach((s,j)=>{const yy=y(s.v[i]);g+=`<rect x="${15+i*gw+j*(bw+2)}" y="${Math.min(yy,z)}" width="${bw}" height="${Math.max(1,Math.abs(z-yy))}" rx="2" fill="${s.c}"/>`});g+=`<text x="${15+i*gw+series.length*(bw+2)/2}" y="${h-8}" font-size="10" text-anchor="middle" fill="var(--mute)">${esc(l)}</text>`});
 return`<div class="sx"><svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${g}</svg></div><div class="lgd">${series.map(s=>`<span><i style="background:${s.c}"></i>${s.n}</span>`).join("")}</div>`}
const pct=(a,b)=>b?` <small class="${a>=b?"ok":"no"}">${a>=b?"▲":"▼"} ${Math.abs(Math.round((a-b)/Math.abs(b)*100))}%</small>`:"";
async function lowStock(){const{data}=await sb.from("product_variants").select("*,products(name,track_stock)").order("stock");return(data||[]).filter(v=>v.products&&v.products.track_stock&&v.stock<=v.low_stock_alert)}
R.dash=async()=>{
 const[pa,pb]=prevRange(),[c,p,low]=await Promise.all([fin(P.a,P.b),fin(pa,pb),lowStock()]);
 const days=[];for(let d=new Date(P.a);d<P.b&&days.length<95;d=new Date(d.getTime()+864e5))days.push(ds(d));
 const dS=days.map(d=>c.od.filter(o=>ds(new Date(o.delivered_at))==d).reduce((s,o)=>s+o.total,0));
 const dN=days.map(d=>{const od=c.od.filter(o=>ds(new Date(o.delivered_at))==d);return od.reduce((s,o)=>s+o.total-o.products_cost-o.delivery_cost,0)-c.ex.filter(x=>x.expense_date==d).reduce((s,x)=>s+x.amount,0)});
 const k=(t,v,x="",cl="")=>`<div class="kp ${cl}"><small>${t}</small><b>${v}</b>${x}</div>`;
 main(pbar()+(low.length?`<div class="warn">⚠️ ${low.length} صنف مخزونه منخفض: ${low.slice(0,6).map(v=>esc(v.products.name)+" "+esc(v.color_name)+" "+esc(v.size)+" ("+v.stock+")").join("، ")}${low.length>6?"…":""}</div>`:"")+
 `<div class="kg">${k("المبيعات (المسلَّمة)",DA(c.sales),pct(c.sales,p.sales))}${k("صافي الربح",DA(c.net),pct(c.net,p.net),c.net<0?"neg":"pos")}${k("عدد الطلبات",c.orders)}${k("تم تسليمها",c.delivered)}${k("ملغاة",c.cancelled)}${k("مرتجعة",c.returned)}${k("قيد المعالجة",c.pending)}</div>
 <h3>التفاصيل</h3><div class="tb"><div><span>إجمالي المبيعات</span><b>${DA(c.sales)}</b></div><div><span>− تكلفة المنتجات المباعة</span><b>${DA(c.cogs)}</b></div><div><span>− مصاريف التوصيل (للشركة)</span><b>${DA(c.dl)}</b></div><div><span>− خسائر المرتجعات (توصيل + إرجاع)</span><b>${DA(c.retLoss)}</b></div><div class="t"><span>= الربح الإجمالي</span><b>${DA(c.gross)}</b></div><div><span>− إعلانات</span><b>${DA(c.ads)}</b></div><div><span>− إنتاج</span><b>${DA(c.prod)}</b></div><div><span>− طباعة</span><b>${DA(c.prt)}</b></div><div><span>− مصاريف أخرى</span><b>${DA(c.oth)}</b></div><div class="t ${c.net<0?"neg":"pos"}"><span>= صافي الربح الحقيقي</span><b>${DA(c.net)}</b></div></div>
 <p class="mu" style="font-size:12px">المبيعات تُحسب من الطلبات المسلَّمة فقط حسب تاريخ التسليم. الملغى لا يُحتسب، والمرتجع يُحتسب كخسارة توصيل. إذا كانت تكلفة الإنتاج/الطباعة داخل «سعر الشراء» لكل منتج فلا تُدخلها مرة ثانية في المصاريف.</p>
 <h3>المبيعات وصافي الربح يوميًا</h3>${bars(days.map(d=>d.slice(8)),[{n:"المبيعات",c:"#1e90ff",v:dS},{n:"صافي الربح",c:"#14a44d",v:dN}],days.length>45?14:22,8)}
 <h3>مقارنة مع ${P.mo?"الشهر السابق":"الفترة السابقة"}</h3>${bars(["المبيعات","الربح الإجمالي","المصاريف","صافي الربح"],[{n:"الحالي",c:"#1e90ff",v:[c.sales,c.gross,c.exp,c.net]},{n:"السابق",c:"#9db0cf",v:[p.sales,p.gross,p.exp,p.net]}],80,24)}`)};

/* ---------- Shipping (Ecotrack via Edge Function) ---------- */
const FN_NAME="rapid-action"; // اسم الـ Edge Function في Supabase
const SHS={sending:"⏳ جارٍ الإرسال",sent:"🚚 أُرسل للشركة",failed:"❌ فشل الإرسال",uncertain:"⚠️ نتيجة غير مؤكدة"};
const ECS={prete_a_expedier:"جاهز للشحن",en_ramassage:"قيد الاستلام",en_preparation_stock:"تحضير من المخزن",vers_hub:"نحو مركز الفرز",en_hub:"في مركز الفرز",vers_wilaya:"نحو الولاية",en_preparation:"قيد التحضير",en_livraison:"قيد التوصيل",suspendu:"معلّق",livre_non_encaisse:"سُلّم (لم يُحصَّل)",encaisse_non_paye:"حُصّل (لم يُدفع لك)",paiements_prets:"الدفع جاهز",paye_et_archive:"مدفوع ومؤرشف",retour_chez_livreur:"مرتجع عند الموصّل",retour_transit_entrepot:"مرتجع في الطريق",retour_en_traitement:"مرتجع قيد المعالجة",retour_recu:"مرتجع مُستلم",retour_archive:"مرتجع مؤرشف",annule:"ملغى",
 order_information_received_by_carrier:"سُجّل عند الشركة",notification_on_order:"ملاحظة جديدة",picked:"استُلم من عندك",accepted_by_carrier:"في مركز الفرز",dispatched_to_driver:"عند الموصّل",attempt_delivery:"محاولة توصيل",return_asked:"طُلب الإرجاع",return_in_transit:"المرتجع في الطريق",Return_received:"استلمت المرتجع",livred:"تم التوصيل ✅",encaissed:"تم التحصيل",payed:"تم الدفع لك 💰"};
const ecs=k=>ECS[k]||k||"";
async function ECO(action,body={}){const{data,error}=await sb.functions.invoke(FN_NAME,{body:{action,...body}});
 if(error){let m=error.message||"تعذّر الاتصال بـ Edge Function";try{const j=await error.context.json();if(j&&j.message)m=j.message}catch(e){}
  if(/Failed to send|non-2xx|404/i.test(m)&&!/[\u0600-\u06FF]/.test(m))m="Edge Function «"+FN_NAME+"» غير منشورة بعد أو غير متاحة";throw new Error(m)}
 return data||{}}
const shipPill=o=>o.tracking_number&&o.ship_state=="sent"?`<span class="pill s-shipped">🚚 ${esc(ecs(o.carrier_status)||"أُرسل")}</span>`:o.ship_state&&o.ship_state!="sent"?`<span class="pill s-cancelled">${SHS[o.ship_state]||""}</span>`:"";
let SP=null;
function shipH(o){
 const fin=FINAL.includes(o.status);
 if(o.tracking_number&&o.ship_state=="sent")return`<div class="tb"><div><span>رقم التتبع</span><b dir="ltr">${esc(o.tracking_number)}</b></div><div><span>حالة الشحنة</span><b>${esc(ecs(o.carrier_status)||"—")}</b></div><div><span>أُرسل في</span><b>${o.shipped_to_carrier_at?new Date(o.shipped_to_carrier_at).toLocaleString("fr-FR"):"—"}</b></div><div><span>المصادقة عند الشركة</span><b>${o.carrier_validated_at?"✅ "+new Date(o.carrier_validated_at).toLocaleDateString("fr-FR"):"لا"}</b></div></div>
  <div class="r1" style="flex-wrap:wrap;justify-content:flex-start;margin-top:6px"><button class="bt s" onclick="shipHist(${o.id})">🔄 تحديث / سجل التتبع</button>${o.carrier_validated_at?"":`<button class="bt s g" onclick="shipVal(${o.id})">✔️ مصادقة الطرد عند الشركة</button>`}<button class="bt s g" onclick="shipLogs(${o.id})">📜 سجل الإرسال</button></div><div id="shx"></div>`;
 if(o.tracking_number&&!o.ship_state)return`<p class="mu" style="font-size:13px">هذا الطلب عنده رقم تتبع مكتوب يدويًا، لذلك لا يُرسل مرة أخرى.</p>`;
 if(fin)return`<p class="mu" style="font-size:13px">الطلب ملغى/مرتجع — لا يُرسل للشحن.</p>`;
 return`${o.ship_state?`<div class="warn">${SHS[o.ship_state]||""}${o.ship_error?": "+esc(o.ship_error):""}</div>`:""}<div id="shf"><button class="bt" style="width:100%" onclick="shipPrep(${o.id})">🚚 ${o.ship_state=="failed"?"إعادة المحاولة":"إرسال للشحن"}</button></div><div class="r1" style="justify-content:flex-start"><button class="bt s g" onclick="shipLogs(${o.id})">📜 سجل الإرسال</button></div><div id="shx"></div>`}
/* نص المنتجات: قطع نفس العرض (Pack — سويت، Pack — فاست…) تتجمّع تحت اسم العرض مرة وحدة */
function itemsTxt(o){const its=o.order_items||[],grp=[],by={};
 its.forEach(i=>{const n=String(i.product_name||""),k=n.indexOf(" — "),z=[i.color_name,i.size].filter(Boolean).join(" ");
  if(k>0){const g=n.slice(0,k)+"|"+i.quantity;if(!by[g]){by[g]={t:n.slice(0,k),q:i.quantity,p:[]};grp.push(by[g])}by[g].p.push((n.slice(k+3)+" "+z).trim())}
  else grp.push({t:(n+" "+z).trim(),q:i.quantity})});
 return grp.map(g=>g.p?`${g.t} (${g.p.join(" + ")})${g.q>1?" x"+g.q:""}`:`${g.t} x${g.q}`).join(" + ").replace(/\s+/g," ").slice(0,250)}
const shipPrep=guard(async id=>{const o=ORD.find(x=>x.id==id);$("shf").innerHTML='<p class="mu">جارٍ جلب بلديات شركة التوصيل…</p>';
 let r;try{r=await ECO("prepare",{order_id:id})}catch(e){$("shf").innerHTML=`<div class="warn">${esc(e.message)}</div><button class="bt" onclick="shipPrep(${id})">إعادة</button>`;return}
 if(!r.ok){$("shf").innerHTML=`<div class="warn">${esc(r.message)}</div>`;return}
 SP={id,communes:r.communes};const d=r.defaults;d.produit=itemsTxt(o)||d.produit;const unc=o.ship_state=="uncertain"||o.ship_state=="sending";
 $("shf").innerHTML=`<div class="fb"><label class="fl">البلدية كما هي عند شركة التوصيل ${r.suggested?'<small class="ok">(اختيار تلقائي)</small>':'<small class="no">(اخترها يدويًا — زبونك كتب: '+esc(o.commune)+')</small>'}<select id="sc"><option value="">— اختر —</option>${r.communes.map(c=>`<option value="${esc(c.nom)}" ${c.nom==r.suggested?"selected":""}>${esc(c.nom)}${c.has_stop_desk?" 🏢":""}</option>`).join("")}</select></label>
 <label class="ck"><input type="checkbox" id="sd" ${d.stop_desk?"checked":""}> توصيل للمكتب (Stop Desk) — البلديات 🏢 فيها مكتب</label>
 <label class="fl">المبلغ الذي يحصّله الموصّل (دج)<input id="sm" type="number" inputmode="numeric" value="${esc(d.montant)}"></label>
 <label class="fl">المنتجات<input id="sp" value="${esc(d.produit)}" maxlength="250"></label>
 <label class="fl">ملاحظة للموصّل<input id="sr" value="${esc(d.remarque)}" maxlength="250"></label>
 ${unc?'<label class="ck warn"><input type="checkbox" id="sf"> تأكدت من لوحة شركة التوصيل أن هذا الطلب غير موجود عندهم</label>':""}
 <button class="bt" id="sbn" style="width:100%" onclick="shipSend(${id})">✅ تأكيد الإرسال لشركة التوصيل</button></div>`});
const shipSend=async id=>{const c=$("sc").value;if(!c)return toast("اختر البلدية");const b=$("sbn");if(b.disabled)return;
 if($("sf")&&!$("sf").checked)return toast("أكّد أولًا أن الطلب غير موجود عند الشركة");
 b.disabled=true;b.textContent="⏳ جارٍ الإرسال…";
 let r;try{r=await ECO("send",{order_id:id,commune:c,montant:+$("sm").value,produit:$("sp").value,remarque:$("sr").value,stop_desk:$("sd").checked,force:!!($("sf")&&$("sf").checked)})}catch(e){r={ok:false,message:e.message}}
 toast(r.message||(r.ok?"تم":"فشل"));
 if(r.ok){closeM();await R.orders();ordM(id)}else{const{data}=await sb.from("orders").select("*,order_items(*)").eq("id",id).single();if(data){const i=ORD.findIndex(x=>x.id==id);ORD[i]=data}ordM(id);$("shx").innerHTML=`<div class="warn">❌ ${esc(r.message)}</div>`}};
const shipVal=guard(async id=>{const ask=confirm("بعد المصادقة لا يمكن تعديل الطرد عند الشركة.\n\nاضغط «موافق» للمصادقة وطلب الاستلام من عندك، أو «إلغاء» للتراجع.");if(!ask)return;
 const r=await ECO("validate",{order_id:id,ask_collection:true});toast(r.message);if(r.ok){closeM();await R.orders();ordM(id)}});
const shipHist=guard(async id=>{$("shx").innerHTML='<p class="mu">جارٍ التحميل…</p>';const r=await ECO("history",{order_id:id});
 if(!r.ok){$("shx").innerHTML=`<div class="warn">${esc(r.message)}</div>`;return}
 $("shx").innerHTML=`<h4>سجل التتبع${r.station?" — "+esc(r.station):""}</h4><div class="tb">${(r.activity||[]).slice().reverse().map(a=>`<div><span>${esc(ecs(a.status))}${a.station?" · "+esc(a.station):""}</span><b dir="ltr" style="font-weight:400;font-size:12px">${esc(a.date||"")} ${esc(a.time||"")}</b></div>`).join("")||'<div class="mu">لا توجد أحداث بعد</div>'}</div>`;if(r.changed){toast(r.changed=="delivered"?"✅ الطلب تسلّم — الحالة تبدّلت لـ «تم التسليم»":"🔁 الطلب رجع — الحالة تبدّلت لـ «روتور»");const o=ORD.find(x=>x.id==id);if(o){o.status=r.changed;ordM(id)}badges()}
 const o=ORD.find(x=>x.id==id),l=(r.activity||[]).slice(-1)[0];if(o&&l)o.carrier_status=l.status;ordList()});
const shipLogs=guard(async id=>{const{data,error}=await sb.from("shipment_logs").select("*").eq("order_id",id).order("created_at",{ascending:false}).limit(20);if(error)throw new Error(error.message.includes("shipment_logs")?"شغّل ملف SQL الخاص بالشحن أولًا":error.message);
 $("shx").innerHTML=`<h4>سجل الإرسال</h4><div class="tb">${data.map(l=>`<div><span>${l.ok?"✅":"❌"} ${esc({send:"إرسال",validate:"مصادقة"}[l.action]||l.action)}${l.message?" — "+esc(l.message):""}</span><b dir="ltr" style="font-weight:400;font-size:12px">${new Date(l.created_at).toLocaleString("fr-FR")}</b></div>`).join("")||'<div class="mu">لا توجد عمليات</div>'}</div>`});
const shipRefresh=guard(async()=>{toast("جارٍ تحديث حالات الشحن…");const r=await ECO("refresh",{});toast(r.message||"تم");try{localStorage.setItem("hm_ship_t",Date.now())}catch(e){}afterShip(r)});
function afterShip(r){if(!r||!r.ok)return;if(TAB=="orders"){ORD=[];R.orders()}else if(TAB=="today")go("today");if(r.delivered||r.returned)badges()}
/* تحديث تلقائي من شركة التوصيل: كي تفتح الإدارة، ومن بعد كل 10 دقائق (والطلب اللي تسلّم يولي «تم التسليم» وحدو) */
let SHIPT=null;
async function autoShip(){clearTimeout(SHIPT);SHIPT=setTimeout(autoShip,10*60e3);if(document.hidden||BRUN)return;
 let last=0;try{last=+localStorage.getItem("hm_ship_t")||0}catch(e){}if(Date.now()-last<9*60e3)return;
 try{localStorage.setItem("hm_ship_t",Date.now())}catch(e){}
 try{const r=await ECO("refresh",{});if(r&&r.ok&&(r.delivered||r.returned)){toast(`🚚 من شركة التوصيل:${r.delivered?` ✅ ${r.delivered} تسلّمت`:""}${r.returned?` · 🔁 ${r.returned} روتور`:""}`);if(!$("md").classList.contains("on"))afterShip(r);else badges()}}catch(e){}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&SHIPT)autoShip()});
const shipCheck=guard(async()=>{$("ecs").innerHTML='<span class="mu">جارٍ الفحص…</span>';let r;try{r=await ECO("check")}catch(e){r={ok:false,message:e.message}}$("ecs").innerHTML=`<b class="${r.ok?"ok":"no"}">${esc(r.message)}</b>${r.base?` <small class="mu" dir="ltr">${esc(r.base)}</small>`:""}`});

/* ---------- Orders ---------- */
let ORD=[],OF={s:"all",q:"",lim:300,d:"all",bulk:false,view:"list"},BSEL=new Set(),BRUN=false;
let VIMG={};
async function loadVImg(orders){const ids=[...new Set(orders.flatMap(o=>o.order_items.map(i=>i.variant_id)).filter(x=>x&&!(x in VIMG)))];
 for(let k=0;k<ids.length;k+=150){const sl=ids.slice(k,k+150);let r=await sb.from("product_variants").select("id,color_name,part,products(product_images(url,color_name,position,part))").in("id",sl);if(r.error)r=await sb.from("product_variants").select("id,color_name,products(product_images(url,color_name,position))").in("id",sl);
  (r.data||[]).forEach(v=>{const im=((v.products||{}).product_images||[]).slice().sort((a,b)=>a.position-b.position),pt=v.part||0,ip=im.filter(x=>(x.part||0)==pt),L=ip.length?ip:im;const m=L.find(x=>x.color_name==v.color_name)||L.find(x=>!x.color_name)||L[0];VIMG[v.id]=m?m.url:""})}}
const iImg=(i,c="it")=>`<span class="${c}">${VIMG[i.variant_id]?`<img src="${esc(VIMG[i.variant_id])}" alt="" loading="lazy">`:"👕"}</span>`;
/* ---------- شاشة الطلبات (تصميم جديد) ---------- */
if(!document.getElementById("ocss"))document.head.insertAdjacentHTML("beforeend",`<style id="ocss">
.ost{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:4px 0 12px}
.ost button{background:var(--soft);border:1.5px solid var(--line);border-radius:16px;padding:10px 8px;text-align:start;display:grid;gap:2px;transition:.2s;color:var(--ink)}
.ost button b{font-size:22px;line-height:1.1;direction:ltr;unicode-bidi:isolate;text-align:start}.ost button span{font-size:12px;color:var(--mute);font-weight:700}
.ost button.on{border-color:var(--b);box-shadow:0 0 0 3px rgba(30,144,255,.15)}
.ost .k1 b{color:#2563eb}.ost .k2 b{color:#ea580c}.ost .k3 b{color:#0d9488}.ost .k4 b{color:#16a34a;font-size:17px}
@media(max-width:560px){.ost{grid-template-columns:repeat(2,minmax(0,1fr))}}
.otb{display:flex;gap:8px;align-items:center;margin-bottom:8px;flex-wrap:wrap}
.osr{flex:1 1 220px;position:relative}.osr input{width:100%;margin:0;padding-inline-start:38px}.osr i{position:absolute;inset-inline-start:12px;top:50%;transform:translateY(-50%);font-style:normal;opacity:.6}
.oseg{display:flex;background:var(--soft);border:1px solid var(--line);border-radius:12px;padding:3px}.oseg button{padding:7px 12px;border-radius:9px;font-size:13px;font-weight:800;color:var(--mute);background:none;border:0}.oseg button.on{background:var(--bg);color:var(--b);box-shadow:0 1px 4px rgba(0,0,0,.12)}
.ofl{display:flex;gap:6px;overflow-x:auto;padding:4px 0 10px;scrollbar-width:none;position:sticky;top:0;z-index:3;background:var(--bg)}.ofl::-webkit-scrollbar{display:none}
.ofl button{flex:none;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--bg);font-size:13px;font-weight:800;color:var(--ink);white-space:nowrap}
.ofl button i{width:9px;height:9px;border-radius:50%;background:var(--sc,var(--mute))}.ofl button em{font-style:normal;background:var(--soft);border-radius:99px;padding:0 7px;font-size:12px;color:var(--mute)}
.ofl button.on{background:var(--sc,var(--b));border-color:var(--sc,var(--b));color:#fff}.ofl button.on i{background:#fff}.ofl button.on em{background:rgba(255,255,255,.25);color:#fff}
.odh{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;color:var(--mute);margin:14px 2px 6px}.odh span{font-weight:700}
.oc2{position:relative;background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:12px 12px 10px;margin:0 0 10px;cursor:pointer;box-shadow:0 6px 18px -14px rgba(11,27,51,.45);transition:transform .15s,box-shadow .15s;overflow:hidden}
.oc2::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:5px;background:var(--sc,var(--line))}
.oc2:hover{transform:translateY(-1px);box-shadow:0 10px 24px -14px rgba(11,27,51,.55)}
.oh{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.oh>b{font-size:16px}.oh .ot{font-size:12px;color:var(--mute);font-weight:700;direction:ltr}.oh .sp_{margin-inline-start:auto;display:flex;gap:4px;flex-wrap:wrap}
.ob{display:flex;gap:10px;align-items:center;margin-top:8px}
.ob .ois{flex:none}.onm{font-weight:900;font-size:15px}.oloc{font-size:12.5px;color:var(--mute);margin-top:1px}
.oit{font-size:13px;margin-top:6px;line-height:1.5;background:var(--soft);border-radius:10px;padding:6px 10px}.oit>div+div{margin-top:2px}
.otl{flex:none;text-align:end}.otl b{display:block;font-size:17px;font-weight:900;white-space:nowrap}.otl small{font-size:11.5px;color:var(--mute);white-space:nowrap}
.oa{display:flex;gap:6px;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);flex-wrap:wrap}
.oa a,.oa button{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:5px;padding:8px 6px;border-radius:12px;font-size:13px;font-weight:800;text-decoration:none;border:1.5px solid var(--line);background:var(--soft);color:var(--ink);white-space:nowrap}
.oa .ok_{background:#16a34a;border-color:#16a34a;color:#fff}.oa .na_{color:#c2410c;border-color:#fdba74;background:#fff7ed}.oa .sh_{background:var(--b);border-color:var(--b);color:#fff}.oa .cx_{color:#b91c1c;border-color:#fecaca;background:#fef2f2}
.oa .ic{flex:0 0 44px}
@media(min-width:900px){#ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;align-items:start}.odh,.oemp{grid-column:1/-1}}
.oemp{text-align:center;padding:40px 10px;color:var(--mute)}.oemp b{display:block;font-size:34px;margin-bottom:4px}
</style>`);
const SC={new:"#2563eb",confirming:"#d97706",preparing:"#ea580c",shipped:"#0d9488",delivered:"#16a34a",cancelled:"#dc2626",store_cancelled:"#7c3aed",returned:"#6b7280"};
const dkey=d=>{const x=new Date(d);return x.getFullYear()+"-"+(x.getMonth()+1)+"-"+x.getDate()};
const dlabel=d=>{const k=dkey(d),t=new Date(),y=new Date(Date.now()-864e5);return k==dkey(t)?"اليوم":k==dkey(y)?"أمس":new Date(d).toLocaleDateString("ar-DZ",{weekday:"long",day:"numeric",month:"long"})};
const NOANS={new:"confirming",confirming:"preparing"};
function oActs(o){const ph=String(o.phone||"").replace(/\D/g,"").replace(/^0/,"213"),a=[`<a class="ic" href="tel:${esc(o.phone)}" title="اتصال">📞</a>`,`<a class="ic" href="https://wa.me/${ph}" target="_blank" rel="noopener" title="WhatsApp">💬</a>`];
 if(["new","confirming","preparing"].includes(o.status)){a.push(`<button class="ok_" onclick="setSt(${o.id},'shipped')">✅ مؤكدة</button>`);a.push(NOANS[o.status]?`<button class="na_" onclick="setSt(${o.id},'${NOANS[o.status]}')">📵 ما ردّش</button>`:`<button class="cx_" onclick="setSt(${o.id},'store_cancelled')">✖ إلغاء</button>`)}
 else if(o.status=="shipped"&&!(o.tracking_number&&o.ship_state=="sent"))a.push(`<button class="sh_" onclick="ordM(${o.id});setTimeout(()=>{const b=document.querySelector('#shf .bt');b&&b.scrollIntoView({block:'center'})},200)">🚚 إرسال للشحن</button>`);
 else if(o.status=="shipped")a.push(`<button onclick="setSt(${o.id},'delivered')">📦 تم التسليم</button>`);
 return`<div class="oa" onclick="event.stopPropagation()">${a.join("")}</div>`}
function oItems(o){const grp=[],by={};(o.order_items||[]).forEach(i=>{const n=String(i.product_name||""),k=n.indexOf(" — "),z=`<bdi>${esc(i.color_name||"")}</bdi> · <b><bdi>${esc(i.size||"")}</bdi></b>`;
 if(k>0){const g=n.slice(0,k);if(!by[g]){by[g]={t:g,p:[],q:i.quantity};grp.push(by[g])}by[g].p.push(`<bdi>${esc(n.slice(k+3))}</bdi> ${z}`)}else grp.push({h:`<bdi>${esc(n)}</bdi> · ${z} <span class="mu">×${i.quantity}</span>`})});
 return grp.map(g=>g.h?`<div>${g.h}</div>`:`<div><b>📦 <bdi>${esc(g.t)}</bdi></b>${g.q>1?` <span class="mu">×${g.q}</span>`:""}: ${g.p.join(" + ")}</div>`).join("")}
const oCard=o=>`<div class="oc2" style="--sc:${SC[o.status]||"#94a3b8"}" onclick="ordM(${o.id})"><div class="oh"><b>#${o.order_number}</b><span class="ot">${new Date(o.created_at).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}</span><span class="sp_">${shipPill(o)}<span class="pill s-${o.status}">${ST[o.status]}</span></span></div>
 <div class="ob"><span class="ois">${o.order_items.slice(0,3).map(i=>iImg(i)).join("")}${o.order_items.length>3?`<span class="it more">+${o.order_items.length-3}</span>`:""}</span><div class="fx"><div class="onm">${esc(o.customer_name)} <span class="mu" dir="ltr" style="font-weight:700;font-size:13px">${esc(o.phone)}</span></div><div class="oloc">📍 ${esc((WM[o.wilaya_code]||{}).name_ar||"")} — ${esc(o.commune)} · ${o.delivery_type=="desk"?"🏢 مكتب":"🏠 منزل"}</div></div><div class="otl"><b>${DA(o.total)}</b><small>${o.order_items.reduce((a,i)=>a+i.quantity,0)} قطعة</small>${o.discount>0?`<small style="display:block;color:#16a34a;font-weight:800">🎟️ ${esc(o.promo_code||"")}${o.promo_pct?` -${o.promo_pct}%`:""}</small>`:""}</div></div>
 <div class="oit">${oItems(o)}</div>${psBadges(o)}${oActs(o)}</div>`;
/* ---------- سجل الزبون + القائمة السوداء ---------- */
let PS={};const tail=p=>String(p||"").replace(/\D/g,"").slice(-9);
async function loadPS(orders){const ts=[...new Set(orders.map(o=>tail(o.phone)).filter(x=>x.length==9))];if(!ts.length)return;
 for(let k=0;k<ts.length;k+=400){const r=await sb.rpc("admin_phone_stats",{p_tails:ts.slice(k,k+400)});if(r.error)return;(r.data||[]).forEach(x=>PS[x.tail]=x)}}
function psInfo(o){const x=PS[tail(o.phone)];if(!x)return null;const na=x.noanswer-(["confirming","preparing"].includes(o.status)?1:0),ca=x.cancelled-(["cancelled","store_cancelled"].includes(o.status)?1:0),rt=x.returned-(o.status=="returned"?1:0);
 return{x,na:Math.max(0,na),ca:Math.max(0,ca),rt:Math.max(0,rt),dl:x.delivered-(o.status=="delivered"?1:0),prev:x.total-1}}
function psBadges(o){const p=psInfo(o);if(!p)return"";const b=[];
 if(p.x.blocked)b.push('<span class="pill" style="background:#111827;color:#fff">🚫 محظور</span>');
 if(p.rt)b.push(`<span class="pill" style="background:#fee2e2;color:#b91c1c">⚠️ روتور ×${p.rt}</span>`);
 if(p.na)b.push(`<span class="pill" style="background:#ffedd5;color:#c2410c">📵 ما ردّش ×${p.na}</span>`);
 if(p.ca)b.push(`<span class="pill" style="background:#f3f4f6;color:#374151">✖ ملغى ×${p.ca}</span>`);
 if(p.dl>0)b.push(`<span class="pill" style="background:#dcfce7;color:#15803d">✅ زبون وفي ×${p.dl}</span>`);
 else if(p.prev>0&&!b.length)b.push(`<span class="pill" style="background:#e0f2fe;color:#0369a1">🔁 ${p.prev} طلب قبل</span>`);
 return b.length?`<div style="display:flex;gap:4px;flex-wrap:wrap;margin:4px 0">${b.join("")}</div>`:""}
function psBox(o){const p=psInfo(o);if(!p)return'<p class="mu" style="font-size:12px">سجل الزبون غير متوفر — شغّل ملف hmzone16_antifraud.sql.</p>';
 return`<div class="tb"><div><span>طلبات بنفس الرقم (مع هذا)</span><b>${p.x.total}</b></div><div><span>✅ وصلت</span><b>${p.x.delivered}</b></div><div><span>⚠️ روتور</span><b>${p.x.returned}</b></div><div><span>📵 ما ردّش</span><b>${p.x.noanswer}</b></div><div><span>✖ ملغاة</span><b>${p.x.cancelled}</b></div></div>
 ${p.x.blocked?`<div class="warn">🚫 هذا الرقم محظور: ما يقدرش يطلب من المتجر.</div><button class="bt s g" onclick="blk(${o.id},false)">✅ رفع الحظر</button>`:`<button class="bt s g" style="color:#b91c1c" onclick="blk(${o.id},true)">🚫 حظر هذا الرقم</button>`}`}
const blk=guard(async(id,on)=>{const o=ORD.find(x=>x.id==id),t=tail(o.phone);if(t.length!=9)return toast("رقم غير صالح");
 if(on){if(!confirm("حظر الرقم "+o.phone+"؟ ما يقدرش يطلب مرة أخرى من المتجر (تقدر ترفع الحظر من بعد)."))return;const r=await sb.from("blocked_phones").upsert({tail:t,phone:o.phone,reason:"order #"+o.order_number});if(r.error)throw new Error(/blocked_phones/.test(r.error.message)?"شغّل ملف hmzone16_antifraud.sql أولًا":r.error.message)}
 else{const r=await sb.from("blocked_phones").delete().eq("tail",t);if(r.error)throw r.error}
 if(PS[t])PS[t].blocked=on;toast(on?"تم حظر الرقم 🚫":"تم رفع الحظر ✅");ordM(id);ordList()});
function oInDate(o){if(OF.d=="all")return true;const t=new Date(o.created_at).getTime(),n=new Date();n.setHours(0,0,0,0);return OF.d=="today"?t>=n.getTime():t>=n.getTime()-6*864e5}
function ordList(){
 if(OF.bulk)return bulkList();
 if(OF.view=="board")return boardList();
 const q=OF.q.trim().toLowerCase(),qd=q.replace(/\D/g,""),grp={g:["new","confirming","preparing"]};
 const l=ORD.filter(o=>oInDate(o)&&(OF.s=="all"||(OF.s=="call"?grp.g.includes(o.status):OF.s=="toship"?o.status=="shipped"&&!(o.tracking_number&&o.ship_state=="sent"):o.status==OF.s))&&(!q||(o.customer_name+" "+o.commune+" "+o.order_number+" "+(o.tracking_number||"")).toLowerCase().includes(q)||(qd.length>=3&&String(o.phone).replace(/\D/g,"").includes(qd))));
 if(!l.length){$("ol").innerHTML=`<div class="oemp"><b>📭</b>لا توجد طلبات هنا</div>`;return}
 let h="",last="";l.forEach(o=>{const k=dkey(o.created_at);if(k!=last){last=k;const n=l.filter(x=>dkey(x.created_at)==k);h+=`<div class="odh">${dlabel(o.created_at)}<span>${n.length} طلب · ${DA(n.filter(x=>!FINAL.includes(x.status)).reduce((a,x)=>a+x.total,0))}</span></div>`}h+=oCard(o)});$("ol").innerHTML=h}
/* ---------- الشحن الجماعي: نختار الطلبات المؤكدة ونبعثهم مرة وحدة ---------- */
if(!document.getElementById("bcss"))document.head.insertAdjacentHTML("beforeend",`<style id="bcss">
.bhd{background:linear-gradient(135deg,#0b5bd3,#1e90ff);color:#fff;border-radius:18px;padding:14px;margin:4px 0 12px}.bhd h3{margin:0 0 4px;font-size:18px}.bhd p{margin:0;font-size:13px;opacity:.9}
.bsel{display:flex;justify-content:space-between;align-items:center;margin:0 2px 8px;font-size:14px;font-weight:800}.bsel label{display:flex;gap:8px;align-items:center;cursor:pointer}
.bc{display:flex;gap:10px;align-items:center;background:var(--bg);border:1.5px solid var(--line);border-radius:16px;padding:10px 12px;margin-bottom:8px;cursor:pointer;transition:.15s}
.bc.on{border-color:var(--b);background:rgba(30,144,255,.07);box-shadow:0 0 0 3px rgba(30,144,255,.12)}
.bc .bx{width:26px;height:26px;border-radius:8px;border:2px solid var(--line);flex:none;display:grid;place-items:center;font-weight:900;color:#fff;transition:.15s}.bc.on .bx{background:var(--b);border-color:var(--b)}
.bc .fx small{display:block;color:var(--mute);font-size:12.5px}
.bc .rs{font-size:12.5px;font-weight:800;margin-top:3px}.rs.ok{color:#15803d}.rs.no{color:#b91c1c}.rs.wt{color:#c2410c}
.bbar{position:sticky;bottom:10px;z-index:5;display:flex;gap:8px;background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:8px;box-shadow:0 12px 30px -12px rgba(11,27,51,.45);margin-top:10px}
.bbar .bt{flex:1;margin:0}.bbar .g{flex:0 0 auto}
.bprog{height:6px;border-radius:6px;background:var(--line);overflow:hidden;margin:8px 0}.bprog i{display:block;height:100%;background:#16a34a;width:0;transition:width .3s}
</style>`);
const bOK=o=>o.status=="shipped"&&!String(o.tracking_number||"").trim()&&!["uncertain","sending","sent"].includes(o.ship_state);
const BRES={};
function bulkTog(){if(BRUN)return;OF.bulk=!OF.bulk;OF.view="list";BSEL=new Set(OF.bulk?ORD.filter(bOK).map(o=>o.id):[]);Object.keys(BRES).forEach(k=>delete BRES[k]);R.orders(1)}
function bulkList(){const l=ORD.filter(o=>bOK(o)||BRES[o.id]),n=[...BSEL].filter(id=>l.some(o=>o.id==id)).length;
 if(!l.length){$("ol").innerHTML=`<div class="bhd"><h3>🚚 الشحن لشركة التوصيل</h3><p>ما كاين حتى طلب مؤكد ينتظر الشحن.</p></div><div class="oemp"><b>✅</b>كل الطلبات المؤكدة تبعثت</div><button class="bt g" style="width:100%" onclick="bulkTog()">رجوع للطلبات</button>`;return}
 $("ol").innerHTML=`<div class="bhd" style="grid-column:1/-1"><h3>🚚 الشحن لشركة التوصيل</h3><p>هذي الطلبات «مؤكدة» وما تبعثتش. حدّد واش تحب تبعث، واضغط إرسال. البلدية تتختار وحدها، والطلب اللي ما تتعرفش بلديتو يبقى وتبعثو وحدك.</p></div>
 <div class="bsel" style="grid-column:1/-1"><label><input type="checkbox" ${n==l.filter(bOK).length&&n?"checked":""} ${BRUN?"disabled":""} onchange="bAll(this.checked)"> تحديد الكل (${l.filter(bOK).length})</label><span>المحدد: ${n} · ${DA(l.filter(o=>BSEL.has(o.id)).reduce((a,o)=>a+o.total,0))}</span></div>
 ${l.map(o=>{const r=BRES[o.id],on=BSEL.has(o.id);return`<div class="bc ${on?"on":""}" onclick="bPick(${o.id})"><span class="bx">${on?"✓":""}</span><span class="ois">${o.order_items.slice(0,2).map(i=>iImg(i)).join("")}</span><div class="fx"><b>#${o.order_number} · ${esc(o.customer_name)}</b><small>📍 ${esc((WM[o.wilaya_code]||{}).name_ar||"")} — ${esc(o.commune)} · ${o.delivery_type=="desk"?"🏢 مكتب":"🏠 منزل"}</small><small>${esc(itemsTxt(o))}</small>${r?`<div class="rs ${r.c}">${esc(r.m)}</div>`:""}</div><b style="white-space:nowrap">${DA(o.total)}</b></div>`}).join("")}
 <div class="bbar" style="grid-column:1/-1"><button class="bt g" ${BRUN?"disabled":""} onclick="bulkTog()">رجوع</button><button class="bt" id="bgo" ${!n||BRUN?"disabled":""} onclick="bulkSend()">${BRUN?"⏳ جارٍ الإرسال…":`🚚 إرسال ${n} طلب لشركة التوصيل`}</button></div>`}
function bPick(id){if(BRUN)return;const o=ORD.find(x=>x.id==id);if(!o||!bOK(o))return;BSEL.has(id)?BSEL.delete(id):BSEL.add(id);bulkList()}
function bAll(v){BSEL=new Set(v?ORD.filter(bOK).map(o=>o.id):[]);bulkList()}
async function bulkSend(){const ids=ORD.filter(o=>BSEL.has(o.id)&&bOK(o)).map(o=>o.id);if(!ids.length||BRUN)return;
 if(!confirm(`إرسال ${ids.length} طلب لشركة التوصيل؟`))return;BRUN=true;let ok_=0,bad=0;
 for(const id of ids){const o=ORD.find(x=>x.id==id);BRES[id]={c:"wt",m:"⏳ جارٍ…"};bulkList();
  try{const p=await ECO("prepare",{order_id:id});
   if(!p.ok)BRES[id]={c:"no",m:"❌ "+(p.message||"خطأ")};
   else if(!p.suggested)BRES[id]={c:"wt",m:"⚠️ البلدية «"+o.commune+"» ما تعرفتش عند الشركة — افتح الطلب وابعثو وحدك"};
   else{const d=p.defaults||{},r=await ECO("send",{order_id:id,commune:p.suggested,montant:+d.montant||o.total,produit:itemsTxt(o)||d.produit,remarque:d.remarque||"",stop_desk:!!d.stop_desk});
    BRES[id]=r.ok?{c:"ok",m:"✅ "+(r.message||"تبعث")}:{c:"no",m:"❌ "+(r.message||"خطأ")}}}
  catch(e){BRES[id]={c:"no",m:"❌ "+e.message}}
  if(BRES[id].c=="ok"){ok_++;BSEL.delete(id)}else bad++;bulkList()}
 BRUN=false;toast(`تبعث ${ok_} طلب ✅${bad?` · ${bad} يحتاجو مراجعة`:""}`);
 const{data}=await sb.from("orders").select("*,order_items(*)").order("created_at",{ascending:false}).limit(OF.lim);if(data){ORD=data}R.orders(1)}
function ordHead(){const D0=ORD.filter(oInDate),c=f=>D0.filter(f).length,t0=new Date();t0.setHours(0,0,0,0);
 const tiles=[["k1","new","🆕 جديدة",c(o=>o.status=="new")],["k2","call","📞 تنتظر الاتصال",c(o=>["confirming","preparing"].includes(o.status))],["k3","toship","🚚 مؤكدة للشحن",c(o=>o.status=="shipped"&&!(o.tracking_number&&o.ship_state=="sent"))],["k4","all","💰 مبيعات اليوم",DA(ORD.filter(o=>new Date(o.created_at)>=t0&&!FINAL.includes(o.status)).reduce((a,o)=>a+o.total,0))]];
 return`<div class="ost">${tiles.map(([k,f,n,v])=>`<button class="${k} ${OF.s==f&&f!="all"?"on":""}" onclick="OF.s='${f}';R.orders(1)"><b>${v}</b><span>${n}</span></button>`).join("")}</div>
 <div class="otb"><div class="osr"><i>🔍</i><input placeholder="بحث: اسم، هاتف، رقم طلب، بلدية…" value="${esc(OF.q)}" oninput="OF.q=this.value;ordList()"></div>
 <div class="oseg">${[["all","الكل"],["today","اليوم"],["7","7 أيام"]].map(([k,n])=>`<button class="${OF.d==k?"on":""}" onclick="OF.d='${k}';R.orders(1)">${n}</button>`).join("")}</div>
 <div class="oseg">${[["list","☰ قائمة"],["board","▦ لوح"]].map(([k,n])=>`<button class="${OF.view==k?"on":""}" onclick="OF.view='${k}';OF.bulk=false;R.orders(1)">${n}</button>`).join("")}</div>
 <button class="bt s g" onclick="callMode()">📞 وضع الاتصال</button>
 <button class="bt s ${OF.bulk?"":"g"}" onclick="bulkTog()">🚚 الشحن لشركة التوصيل</button>
 <button class="bt s g" title="تحديث حالات الشحن من الشركة" onclick="shipRefresh()">🔄</button></div>
 <div class="ofl" ${OF.bulk||OF.view=="board"?'style="display:none"':""}><button style="--sc:var(--b)" class="${OF.s=="all"?"on":""}" onclick="OF.s='all';R.orders(1)">الكل <em>${D0.length}</em></button>${Object.keys(ST).map(s=>`<button style="--sc:${SC[s]}" class="${OF.s==s?"on":""}" onclick="OF.s='${s}';R.orders(1)"><i></i>${ST[s]} <em>${c(o=>o.status==s)}</em></button>`).join("")}</div>`}
R.orders=async keep=>{
 if(!keep||!ORD.length){const{data,error}=await sb.from("orders").select("*,order_items(*)").order("created_at",{ascending:false}).limit(OF.lim);if(error)throw error;ORD=data;await Promise.all([loadVImg(ORD),loadPS(ORD)])}
 const had=!!$("ol"),y=scrollY;main(`${ordHead()}<div id="ol"></div>${ORD.length>=OF.lim?`<button class="bt g" style="width:100%" onclick="OF.lim+=300;R.orders()">تحميل طلبات أقدم (آخر ${OF.lim} معروضة)</button>`:""}`);ordList();if(had)scrollTo(0,y)};
function ordM(id){
 const o=ORD.find(x=>x.id==id),w=WM[o.wilaya_code]||{},final=FINAL.includes(o.status),ph=o.phone.replace(/\D/g,"").replace(/^0/,"213");
 openM(`<h3>طلب #${o.order_number} <span class="pill s-${o.status}">${ST[o.status]}</span></h3>
 <div class="tb"><div><span>الزبون</span><b>${esc(o.customer_name)}</b></div><div><span>الهاتف</span><b dir="ltr"><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a> · <a href="https://wa.me/${ph}" target="_blank" rel="noopener">WhatsApp</a></b></div>${o.phone2?`<div><span>هاتف 2</span><b dir="ltr">${esc(o.phone2)}</b></div>`:""}${o.instagram?`<div><span>انستغرام</span><b dir="ltr">${esc(o.instagram)}</b></div>`:""}<div><span>الولاية / البلدية</span><b>${esc(w.name_ar||"")} / ${esc(o.commune)}</b></div><div><span>العنوان</span><b>${esc(o.address)}</b></div><div><span>التوصيل</span><b>${o.delivery_type=="desk"?"🏢 مكتب":"🏠 منزل"}</b></div></div>
 <h4>🛡️ سجل الزبون</h4>${psBox(o)}
 ${o.customer_note?`<div class="warn">📝 ملاحظة الزبون: ${esc(o.customer_note)}</div>`:""}
 <h4>المنتجات</h4><div class="tb">${o.order_items.map(i=>`<div class="oi">${iImg(i,"it big")}<span class="fx"><b>${esc(i.product_name)}</b><small>اللون: ${esc(i.color_name)} · المقاس: <b>${esc(i.size)}</b> · الكمية: ${i.quantity}</small></span><b>${DA(i.unit_price*i.quantity)}</b></div>`).join("")}${o.discount>0?`<div><span>🎟️ برومو <b dir="ltr">${esc(o.promo_code||"")}</b>${o.promo_pct?` <b dir="ltr">(-${o.promo_pct}%)</b>`:""}</span><b style="color:#16a34a">-${DA(o.discount)}</b></div>`:""}<div><span>سعر التوصيل (للزبون)</span><b>${DA(o.delivery_price)}</b></div><div class="t"><span>المجموع</span><b>${DA(o.total)}</b></div><div><span>تكلفة المنتجات</span><b>${DA(o.products_cost)}</b></div><div><span>تكلفة التوصيل (للشركة)</span><b>${DA(o.delivery_cost)}</b></div></div>
 <h4>الحالة</h4><div class="chips">${Object.keys(ST).map(s=>`<button class="sc s-${s} ${o.status==s?"on":""}" ${final||o.status==s?"disabled":""} onclick="setSt(${o.id},'${s}')">${ST[s]}</button>`).join("")}</div>${final?'<p class="mu" style="font-size:12px">الحالة نهائية (المخزون أُعيد تلقائيًا).</p>':""}
 <h4>🚚 الشحن — شركة التوصيل</h4><div id="shp">${shipH(o)}</div>
 <label class="fl">رقم التتبع${o.ship_state=="sent"?" (من شركة التوصيل)":""}<input id="tn" value="${esc(o.tracking_number)}" ${o.ship_state=="sent"?"readonly":""}></label><label class="fl">ملاحظاتي الداخلية<textarea id="on">${esc(o.notes)}</textarea></label>
 <button class="bt" onclick="saveOrd(${o.id})">حفظ</button>`)}
const setSt=guard(async(id,s)=>{
 if(FINAL.includes(s)&&!confirm("سيعود المخزون تلقائيًا ولن يُحتسب كبيع. هذه الحالة نهائية. متأكد؟"))return;
 const{error}=await sb.from("orders").update({status:s}).eq("id",id);if(error)throw error;toast("تم تحديث الحالة");closeM();R.orders();badges()});
const saveOrd=guard(async id=>{const{error}=await sb.from("orders").update({tracking_number:$("tn").value||null,notes:$("on").value||null}).eq("id",id);if(error)throw error;toast("تم الحفظ");closeM();R.orders()});

/* ---------- Images ---------- */
async function compress(file,alpha){
 const bmp=await createImageBitmap(file),k=Math.min(1,1400/Math.max(bmp.width,bmp.height)),c=document.createElement("canvas");c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
 const wp=c.toDataURL("image/webp").startsWith("data:image/webp"),type=wp?"image/webp":alpha?"image/png":"image/jpeg";
 return{blob:await new Promise(r=>c.toBlob(r,type,.82)),ext:wp?"webp":alpha?"png":"jpg",type}}
async function upload(file,folder,alpha){
 const{blob,ext,type}=await compress(file,alpha),path=`${folder}/${Date.now()}-${Math.random().toString(36).slice(2,7)}.${ext}`;
 const{error}=await sb.storage.from("products").upload(path,blob,{contentType:type,cacheControl:"31536000"});if(error)throw error;
 return sb.storage.from("products").getPublicUrl(path).data.publicUrl}

/* ---------- Products ---------- */
let PRODS=[];
const featList=()=>PRODS.filter(p=>p.is_featured).sort((a,b)=>(a.featured_position||0)-(b.featured_position||0)||a.id-b.id);
const featBox=()=>{const f=featList();return`<div class="fb"><h4 style="margin-top:0">⭐ المنتجات المميزة في الصفحة الرئيسية (${f.length})</h4>${f.length?f.map((p,i)=>{const img=p.product_images.slice().sort((a,b)=>a.position-b.position)[0];return`<div class="r1 fr"><span class="th s">${img?`<img src="${esc(img.url)}" alt="">`:"👕"}</span><b class="fx">${i+1}. ${esc(p.name)}${p.is_active?"":' <small class="no">(مخفي)</small>'}</b><button class="bt s g" ${i?"":"disabled"} onclick="mvF(${p.id},-1)">↑</button><button class="bt s g" ${i<f.length-1?"":"disabled"} onclick="mvF(${p.id},1)">↓</button><button class="bt s g" onclick="togF(${p.id},false)">✕</button></div>`}).join(""):'<p class="mu" style="font-size:13px">لم تختر أي منتج بعد. اضغط ☆ بجانب المنتج لإضافته. إذا بقيت القائمة فارغة، تظهر أحدث المنتجات التي لها صور.</p>'}<p class="mu" style="font-size:12px;margin-top:6px">يظهر حتى 6 منتجات (لها صور) بهذا الترتيب تحت العنوان الرئيسي.</p></div>`};
const togF=guard(async(id,v)=>{const pos=v?Math.max(0,...featList().map(p=>p.featured_position||0))+1:0;const{error}=await sb.from("products").update({is_featured:v,featured_position:pos}).eq("id",id);if(error)throw new Error(error.message.includes("is_featured")?"شغّل ملف SQL الجديد أولًا":error.message);toast(v?"أضيف إلى المميزة ⭐":"أزيل من المميزة");R.products()});
const mvF=guard(async(id,d)=>{const f=featList(),i=f.findIndex(p=>p.id==id),j=i+d;if(j<0||j>=f.length)return;[f[i],f[j]]=[f[j],f[i]];
 for(let k=0;k<f.length;k++){if(f[k].featured_position!==k+1){const{error}=await sb.from("products").update({featured_position:k+1}).eq("id",f[k].id);if(error)throw error}}R.products()});
let PQ=false,PQF="all";
R.products=async()=>{
 const{data,error}=await sb.from("products").select("*,product_variants(*),product_images(*)").order("created_at",{ascending:false});if(error)throw error;PRODS=data;
 if(PQ)return pqDraw();
 main(`${pqTog()}<button class="bt" onclick="prodM()">+ إضافة منتج جديد</button>${featBox()}<div id="pl">${data.length?data.map(p=>{const img=(p.landing_on&&p.landing&&p.landing.cover)?{url:p.landing.cover}:p.product_images.sort((a,b)=>a.position-b.position)[0],st=p.product_variants.reduce((a,v)=>a+v.stock,0);return`<div class="pr ${p.is_active?"":"off"}"><div class="th">${img?`<img src="${esc(img.url)}" alt="">`:"👕"}</div><div class="fx"><b>${esc(p.name)}</b><div class="mu">${DA(p.sale_price)}${p.old_price>p.sale_price?` <s>${DA(p.old_price)}</s>`:""} · شراء ${DA(p.cost_price)}</div><div class="mu">${p.is_pack?'<span class="pill" style="background:#ede9fe;color:#5b21b6">📦 Pack</span> ':""}${p.landing_on?'<span class="pill" style="background:#dbeafe;color:#1d4ed8">🚀 صفحة هبوط</span> ':""}المخزون: ${p.track_stock?`<b class="${st<1?"no":""}">${st}</b>`:'<b title="غير محدود">∞ غير محدود</b>'} · ${p.is_active?"ظاهر":"مخفي"}</div></div><div class="ac"><button class="bt s" onclick="prodM(${p.id})">تعديل</button><button class="bt s g" onclick="togP(${p.id},${!p.is_active})">${p.is_active?"إخفاء":"إظهار"}</button><button class="bt s ${p.is_featured?"":"g"}" title="مميز في الرئيسية" onclick="togF(${p.id},${!p.is_featured})">${p.is_featured?"★ مميز":"☆ مميز"}</button></div></div>`}).join(""):'<p class="mu" style="padding:24px;text-align:center">لا توجد منتجات بعد</p>'}</div>`)};
const togP=guard(async(id,v)=>{const{error}=await sb.from("products").update({is_active:v}).eq("id",id);if(error)throw error;R.products()});
let F=null;
const newF=()=>({id:null,name:"",description:"",category_id:"",sale_price:"",old_price:"",cost_price:"",is_active:true,trk:false,feat:false,fpos:0,gsty:"",lpOn:false,lp:{},pack:false,wasPack:false,comps:[],parts:null,rmParts:[],fdh:false,fdd:false,low:3,colors:[{name:"أسود",hex:"#14161c"}],sizes:["S","M","L","XL"],stock:{},images:[],rm:[]});
const prodM=guard(async id=>{
 F=newF();
 if(id){const{data:p,error}=await sb.from("products").select("*,product_variants(*),product_images(*)").eq("id",id).single();if(error)throw error;
  Object.assign(F,{id:p.id,name:p.name,description:p.description||"",category_id:p.category_id||"",sale_price:p.sale_price,old_price:p.old_price||"",cost_price:p.cost_price,is_active:p.is_active,trk:!!p.track_stock,feat:!!p.is_featured,gsty:p.gallery_style||"",lpOn:!!p.landing_on,lp:Object.assign({},p.landing||{}),pack:!!p.is_pack,fpos:p.featured_position||0,fdh:p.free_delivery_home,fdd:p.free_delivery_desk});
  const cs=[],ss=[];p.product_variants.forEach(v=>{let i=cs.findIndex(c=>c.name==v.color_name);if(i<0){cs.push({name:v.color_name,hex:v.color_hex,orig:v.color_name});i=cs.length-1}if(!ss.includes(v.size))ss.push(v.size);F.stock[i+"|"+v.size]=v.stock;F.low=v.low_stock_alert});
  if(cs.length){F.colors=cs;F.sizes=ss.sort((a,b)=>so(a)-so(b))}
  F.wasPack=!!p.is_pack;F.pack=false;
  F.images=p.product_images.sort((a,b)=>a.position-b.position).map(i=>({id:i.id,url:i.url,color_name:i.color_name||"",part:i.part||0}));
  if(F.lpOn)F.parts=partsOf(p)}
 pform()});
function pform(){
 const f=F;
 openM(`<h3>${f.id?"تعديل منتج":"منتج جديد"}</h3>
 <label class="fl">اسم المنتج<input value="${esc(f.name)}" oninput="F.name=this.value"></label>
 <label class="fl">الوصف<textarea oninput="F.description=this.value">${esc(f.description)}</textarea></label>
 <label class="fl">التصنيف<select onchange="F.category_id=this.value"><option value="">— بدون —</option>${CATS.map(c=>`<option value="${c.id}" ${f.category_id==c.id?"selected":""}>${esc(c.name_ar)}</option>`).join("")}</select></label>
 <div class="g3"><label class="fl">سعر البيع (دج)<input type="number" inputmode="numeric" value="${esc(f.sale_price)}" oninput="F.sale_price=this.value"></label><label class="fl">السعر القديم (تخفيض)<input type="number" inputmode="numeric" value="${esc(f.old_price)}" oninput="F.old_price=this.value"></label><label class="fl">سعر الشراء/التكلفة<input type="number" inputmode="numeric" value="${esc(f.cost_price)}" oninput="F.cost_price=this.value"></label></div>
 <label class="ck"><input type="checkbox" ${f.is_active?"checked":""} onchange="F.is_active=this.checked"> ظاهر في المتجر</label>
 <label class="ck"><input type="checkbox" ${f.feat?"checked":""} onchange="F.feat=this.checked"> ⭐ مميز في الصفحة الرئيسية</label>
 <label class="fl">شكل عرض الصور لهذا المنتج<select onchange="F.gsty=this.value"><option value="">— الشكل العام للمتجر —</option>${GSOPT.map(([k,e,n])=>`<option value="${k}" ${f.gsty==k?"selected":""}>${e} ${n}</option>`).join("")}</select></label>
 <label class="ck"><input type="checkbox" ${f.fdd?"checked":""} onchange="F.fdd=this.checked"> توصيل مجاني للمكتب</label>
 <label class="ck"><input type="checkbox" ${f.fdh?"checked":""} onchange="F.fdh=this.checked"> توصيل مجاني للمنزل</label>
 ${lpBox(f)}
 <div ${f.lpOn?"hidden":""}><h4>الألوان</h4>${f.colors.map((c,i)=>`<div class="r1"><input type="color" value="${esc(c.hex)}" oninput="F.colors[${i}].hex=this.value"><input class="fx" value="${esc(c.name)}" oninput="F.colors[${i}].name=this.value"><button class="bt s g" onclick="rmC(${i})">حذف</button></div>`).join("")}<button class="bt s g" onclick="F.colors.push({name:'',hex:'#1e90ff'});pform()">+ لون</button>
 <h4>المقاسات</h4><div class="chips">${f.sizes.map(s=>`<button class="on" onclick="rmS('${esc(s)}')">${esc(s)} ✕</button>`).join("")}</div><div class="r1"><input id="ns" placeholder="مقاس جديد (مثال XXL أو 42)"><button class="bt s" onclick="addS()">إضافة</button></div>
 <h4>المخزون</h4><label class="ck"><input type="checkbox" ${f.trk?"checked":""} onchange="F.trk=this.checked;pform()"> تفعيل المخزون لهذا المنتج</label>
 ${f.trk?"":'<p class="mu" style="font-size:12px;margin:-2px 0 8px">المخزون مطفأ: المنتج <b>غير محدود</b>، كل الألوان والمقاسات متوفرة دائمًا. فعّل الخانة إذا أردت تحديد الكميات.</p>'}
 <div ${f.trk?"":"hidden"}><h4>الكمية لكل لون ومقاس</h4><div class="sx"><table class="mt"><tr><th></th>${f.sizes.map(s=>`<th>${esc(s)}</th>`).join("")}</tr>${f.colors.map((c,i)=>`<tr><th>${esc(c.name||"؟")}</th>${f.sizes.map(s=>`<td><input type="number" inputmode="numeric" min="0" value="${f.stock[i+"|"+s]??0}" oninput="F.stock['${i}|${esc(s)}']=Math.max(0,+this.value||0)"></td>`).join("")}</tr>`).join("")}</table></div>
 <label class="fl">تنبيه عند انخفاض الكمية إلى<input type="number" value="${f.low}" oninput="F.low=+this.value||0"></label></div>
 </div><div ${f.lpOn?"hidden":""}><h4>الصور</h4><input type="file" accept="image/*" multiple onchange="upImgs(this)"><div id="ig">${f.images.map((m,i)=>`<div class="ir"><img src="${esc(m.url)}" alt=""><select onchange="F.images[${i}].color_name=this.value"><option value="">كل الألوان</option>${f.colors.map(c=>`<option ${m.color_name==c.name?"selected":""}>${esc(c.name)}</option>`).join("")}</select><button class="bt s g" onclick="mvI(${i},-1)">↑</button><button class="bt s g" onclick="mvI(${i},1)">↓</button><button class="bt s g" onclick="rmI(${i})">✕</button></div>`).join("")}</div>
 <p class="mu" style="font-size:12px">الصورة الأولى هي الرئيسية. تُضغط الصور تلقائيًا لتبقى الصفحة سريعة. حدّد لونًا للصورة لتظهر عند اختيار ذلك اللون.</p></div>
 <button class="bt" id="svp" onclick="saveProd()">نشر / حفظ المنتج</button>`)}
function rmC(i){const n={};Object.keys(F.stock).forEach(k=>{const[a,s]=k.split("|"),x=+a;if(x<i)n[k]=F.stock[k];else if(x>i)n[(x-1)+"|"+s]=F.stock[k]});F.stock=n;F.colors.splice(i,1);pform()}
function addS(){const v=$("ns").value.trim().toUpperCase().replace(/['"|]/g,"");if(v&&!F.sizes.includes(v)){F.sizes.push(v);F.sizes.sort((a,b)=>so(a)-so(b)||a.localeCompare(b))}pform()}
function rmS(s){F.sizes=F.sizes.filter(x=>x!=s);pform()}
function mvI(i,d){const j=i+d;if(j<0||j>=F.images.length)return;[F.images[i],F.images[j]]=[F.images[j],F.images[i]];pform()}
function rmI(i){const m=F.images.splice(i,1)[0];if(m.id)F.rm.push(m.id);pform()}
const upImgs=guard(async inp=>{toast("جارٍ رفع الصور…");for(const f of inp.files)F.images.push({url:await upload(f,"p",/png|webp/i.test(f.type)),color_name:""});pform();toast("تم رفع الصور")});
/* ---------- landing page + pack editor ---------- */
const isoLocal=v=>{if(!v)return"";const d=new Date(v);if(isNaN(d))return"";const z=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate())+"T"+z(d.getHours())+":"+z(d.getMinutes())};
/* القطع داخل صفحة الهبوط: المنتج 1، المنتج 2… كل قطعة بألوانها (صورة لكل لون) ومقاساتها ومخزونها */
function partsOf(p){const P=Array.isArray((p.landing||{}).pieces)?p.landing.pieces:[],ks=[...new Set(p.product_variants.map(v=>v.part||0))].sort((a,b)=>a-b),im=p.product_images.slice().sort((a,b)=>a.position-b.position);
 if(!ks.length)ks.push(0);
 return ks.map((k,j)=>{const vs=p.product_variants.filter(v=>(v.part||0)==k),cs=[],ss=[],st={};vs.forEach(v=>{let i=cs.findIndex(c=>c.name==v.color_name);if(i<0){const m=im.find(x=>(x.part||0)==k&&x.color_name==v.color_name);cs.push({name:v.color_name,hex:v.color_hex,orig:v.color_name,img:m?{id:m.id,url:m.url}:null});i=cs.length-1}if(!ss.includes(v.size))ss.push(v.size);st[i+"|"+v.size]=v.stock});
  return{orig:k,name:(P[k]&&P[k].name)||(ks.length<2?p.name:""),price:(P[k]&&P[k].price)||"",colors:cs.length?cs:[{name:"أسود",hex:"#14161c",img:null}],sizes:ss.sort((a,b)=>so(a)-so(b)),stock:st}})}
function toParts(){const cs=F.colors.map(c=>{const m=F.images.find(x=>x.color_name&&x.color_name==(c.orig||c.name));return{name:c.name,hex:c.hex,orig:c.orig,img:m&&m.id?{id:m.id,url:m.url}:m?{url:m.url}:null}});
 return[{orig:F.id?0:null,name:F.name,price:"",colors:cs,sizes:F.sizes.slice(),stock:Object.assign({},F.stock)}]}
function lpTog(on){if(on){F.lpOn=true;if(!F.parts)F.parts=toParts();pform();return}
 if(F.parts&&F.parts.length>1){toast("خلّي «المنتج 1» برك (احذف الباقي) قبل ما تطفي صفحة الهبوط");pform();return}
 const P=F.parts&&F.parts[0];if(P){F.colors=P.colors.map(c=>({name:c.name,hex:c.hex,orig:c.orig}));F.sizes=P.sizes.slice();F.stock=Object.assign({},P.stock);P.colors.forEach(c=>{if(c.img&&!F.images.some(x=>x.url==c.img.url))F.images.push({id:c.img.id,url:c.img.url,color_name:c.name})})}
 F.lpOn=false;F.parts=null;pform()}
const newPart=()=>({orig:null,name:"",price:"",colors:[{name:"أسود",hex:"#14161c",img:null}],sizes:["S","M","L","XL"],stock:{}});
function rmPart(k){const P=F.parts[k];if(!confirm("حذف «المنتج "+(k+1)+"»"+(P.name?" ("+P.name+")":"")+" مع ألوانه وصوره؟"))return;if(P.orig!=null)F.rmParts.push(P.orig);F.parts.splice(k,1);pform()}
function pcRm(k,i){const P=F.parts[k],n={};Object.keys(P.stock).forEach(x=>{const[a,z]=x.split("|"),j=+a;if(j<i)n[x]=P.stock[x];else if(j>i)n[(j-1)+"|"+z]=P.stock[x]});P.stock=n;const c=P.colors.splice(i,1)[0];if(c&&c.img&&c.img.id)F.rm.push(c.img.id);pform()}
function pzAdd(k){const e=$("ns"+k),v=e.value.trim().toUpperCase().replace(/['"|]/g,""),P=F.parts[k];if(v&&!P.sizes.includes(v)){P.sizes.push(v);P.sizes.sort((a,b)=>so(a)-so(b)||a.localeCompare(b))}pform()}
const upCI=guard(async(k,i,inp)=>{const f=inp.files[0];if(!f)return;toast("جارٍ رفع الصورة…");const url=await upload(f,"p",/png|webp/i.test(f.type)),c=F.parts[k].colors[i];if(c.img&&c.img.id)F.rm.push(c.img.id);c.img={url};pform();toast("تم ✅")});
const upCover=guard(async inp=>{const f=inp.files[0];if(!f)return;toast("جارٍ رفع الصورة…");F.lp.cover=await upload(f,"p",/png|webp/i.test(f.type));pform();toast("تم ✅")});
function partBox(P,k,n,trk){const sum=k;return`<div class="fb" style="background:var(--bg);border-width:2px">
 <div class="r1"><b class="fx" style="font-size:16px">🧩 المنتج ${k+1}</b>${n>1?`<button class="bt s g" onclick="rmPart(${k})">🗑️ حذف</button>`:""}</div>
 <div class="g3"><label class="fl">اسم القطعة<input value="${esc(P.name)}" placeholder="مثال: سويت" oninput="F.parts[${k}].name=this.value"></label><label class="fl">السعر العادي للقطعة (دج)<input type="number" inputmode="numeric" value="${esc(P.price)}" placeholder="${n>1?"مثال: 3000":"اختياري"}" oninput="F.parts[${k}].price=this.value"></label></div>
 <h4 style="margin-bottom:2px">الألوان — لكل لون صورته</h4><p class="mu" style="font-size:12px;margin:0 0 4px">اضغط على 📷 وارفع صورة اللون (PNG بدون خلفية).</p>
 ${P.colors.map((c,i)=>`<div class="r1 fr"><label class="th chk" style="width:64px;height:64px;border-radius:12px;overflow:hidden;display:grid;place-items:center;cursor:pointer;flex:none;font-size:22px">${c.img?`<img src="${esc(c.img.url)}" alt="" style="width:100%;height:100%;object-fit:contain">`:"📷"}<input type="file" accept="image/*" hidden onchange="upCI(${k},${i},this)"></label><input type="color" value="${esc(c.hex)}" oninput="F.parts[${k}].colors[${i}].hex=this.value"><input class="fx" value="${esc(c.name)}" placeholder="اسم اللون" oninput="F.parts[${k}].colors[${i}].name=this.value"><button class="bt s g" onclick="pcRm(${k},${i})">✕</button></div>`).join("")}
 <button class="bt s g" onclick="F.parts[${k}].colors.push({name:'',hex:'#1e90ff',img:null});pform()">+ لون</button>
 <h4>المقاسات</h4><div class="chips">${P.sizes.map(z=>`<button class="on" onclick="F.parts[${k}].sizes=F.parts[${k}].sizes.filter(x=>x!='${esc(z)}');pform()">${esc(z)} ✕</button>`).join("")}</div><div class="r1"><input id="ns${k}" placeholder="مقاس جديد (مثال XXL أو 42)"><button class="bt s" onclick="pzAdd(${k})">إضافة</button></div>
 ${trk?`<h4>الكمية لكل لون ومقاس</h4><div class="sx"><table class="mt"><tr><th></th>${P.sizes.map(z=>`<th>${esc(z)}</th>`).join("")}</tr>${P.colors.map((c,i)=>`<tr><th>${esc(c.name||"؟")}</th>${P.sizes.map(z=>`<td><input type="number" inputmode="numeric" min="0" value="${P.stock[i+"|"+z]??0}" oninput="F.parts[${k}].stock['${i}|${esc(z)}']=Math.max(0,+this.value||0)"></td>`).join("")}</tr>`).join("")}</table></div>`:""}</div>`}
function lpBox(f){const L=f.lp||{};
 if(!f.lpOn)return`<div class="fb"><h4 style="margin-top:0">🚀 صفحة الهبوط</h4><label class="ck"><input type="checkbox" onchange="lpTog(this.checked)"> تفعيل صفحة الهبوط لهذا المنتج</label>${f.wasPack?'<p class="mu" style="font-size:12px">هذا المنتج كان Pack بالطريقة القديمة. فعّل صفحة الهبوط وزيد القطع (المنتج 1، 2، 3) هنا.</p>':""}</div>`;
 const P=f.parts||[],n=P.length,sum=P.reduce((a,x)=>a+(+x.price||0),0),sp=+f.sale_price||0;
 return`<div class="fb"><h4 style="margin-top:0">🚀 صفحة الهبوط</h4>
 <label class="ck"><input type="checkbox" checked onchange="lpTog(this.checked)"> تفعيل صفحة الهبوط لهذا المنتج</label>
 <h4>🖼️ صورة الواجهة</h4><p class="mu" style="font-size:12px;margin:-4px 0 6px">تظهر هي الأولى في المتجر (القائمة، المميزة، المشاركة). إذا خليتها فارغة تظهر صورة المنتج 1.</p>
 <div class="r1"><span class="th" style="width:84px;height:84px;border-radius:14px;overflow:hidden;display:grid;place-items:center;background:var(--line);flex:none">${L.cover?`<img src="${esc(L.cover)}" alt="" style="width:100%;height:100%;object-fit:cover">`:"🖼️"}</span><input type="file" accept="image/*" onchange="upCover(this)">${L.cover?`<button class="bt s g" onclick="F.lp.cover='';pform()">✕</button>`:""}</div>
 <h4>📦 المنتجات داخل الصفحة</h4><p class="mu" style="font-size:12px;margin:-4px 0 6px">قطعة وحدة = منتج عادي. 2 ولا 3 قطع = عرض (الزبون يختار لون ومقاس كل قطعة، والسعر هو «سعر البيع» فوق).</p>
 <label class="ck"><input type="checkbox" ${f.trk?"checked":""} onchange="F.trk=this.checked;pform()"> تفعيل المخزون (مطفأ = غير محدود ∞)</label>
 ${P.map((x,k)=>partBox(x,k,n,f.trk)).join("")}
 <button class="bt g" style="width:100%" onclick="F.parts.push(newPart());pform()">+ إضافة المنتج ${n+1}</button>
 ${n>1&&sum?`<p style="font-size:13px">بالواحدة: <b>${DA(sum)}</b> · سعر العرض: <b>${DA(sp)}</b>${sum>sp?` · <b class="ok">الزبون يوفّر ${DA(sum-sp)}</b>`:""}</p>`:""}
 <h4>✍️ نصوص الصفحة</h4>
 <label class="fl">العنوان الكبير<input value="${esc(L.title)}" placeholder="${esc(f.name||"مثال: Pack الشتاء · 3 قطع")}" oninput="F.lp.title=this.value"></label>
 <label class="fl">الجملة تحت العنوان<input value="${esc(L.sub)}" placeholder="مثال: سويت + فاست + ألفا زيب. اختار لون كل قطعة." oninput="F.lp.sub=this.value"></label>
 <label class="fl">نص الزر<input value="${esc(L.cta)}" placeholder="اختار تاعك" oninput="F.lp.cta=this.value"></label>
 <label class="fl">الشارات (كل سطر شارة — فارغ = تلقائي)<textarea rows="3" placeholder="وفّر 1 000 دج&#10;🏢 توصيل مجاني للمكتب&#10;💵 الدفع عند الاستلام" oninput="F.lp.chips=this.value">${esc(L.chips)}</textarea></label>
 <label class="fl">⏳ نهاية العرض (اختياري — فارغ = بدون عدّاد)<input type="datetime-local" value="${esc(isoLocal(L.end))}" oninput="F.lp.end=this.value"></label>
 <label class="fl">🛡️ قسم الثقة (كل سطر: العنوان | الوصف — فارغ = تلقائي)<textarea rows="4" placeholder="الدفع عند الاستلام | ما تخلّص حتى توصلك السلعة&#10;توصيل لـ 58 ولاية | مجاني للمكتب&#10;استبدال المقاس | خلال 3 أيام" oninput="F.lp.trust=this.value">${esc(L.trust)}</textarea></label></div>`}
const PARTERR=e=>{const m=String(e&&e.message||e);if(/part/.test(m)&&/column|schema|exist/i.test(m))return new Error("شغّل ملف hmzone16_landing2.sql في Supabase أولًا");return e};
async function saveLanding(f,id){
 for(const k of [...new Set(f.rmParts)]){const r=await sb.from("product_variants").delete().eq("product_id",id).eq("part",k);if(r.error)throw PARTERR(r.error.code=="23503"?new Error("لا يمكن حذف قطعة عليها طلبات سابقة"):r.error);ok(await sb.from("product_images").delete().eq("product_id",id).eq("part",k))}
 for(let k=0;k<f.parts.length;k++){const P=f.parts[k];if(P.orig!=null&&P.orig!=k){ok(await sb.from("product_variants").update({part:k}).eq("product_id",id).eq("part",P.orig));ok(await sb.from("product_images").update({part:k}).eq("product_id",id).eq("part",P.orig))}P.orig=k}
 const ex0=await sb.from("product_variants").select("*").eq("product_id",id);if(ex0.error)throw PARTERR(ex0.error);
 for(let k=0;k<f.parts.length;k++){const P=f.parts[k];for(const c of P.colors){c.name=c.name.trim();if(c.orig&&c.orig!=c.name){ok(await sb.from("product_variants").update({color_name:c.name}).eq("product_id",id).eq("part",k).eq("color_name",c.orig));ok(await sb.from("product_images").update({color_name:c.name}).eq("product_id",id).eq("part",k).eq("color_name",c.orig))}}}
 const ex=ok(await sb.from("product_variants").select("*").eq("product_id",id)).data||[],keep=new Set();
 for(let k=0;k<f.parts.length;k++){const P=f.parts[k];for(let i=0;i<P.colors.length;i++)for(const s of P.sizes){
  const c=P.colors[i],want=P.stock[i+"|"+s]||0,e=ex.find(v=>(v.part||0)==k&&v.color_name==c.name&&v.size==s);
  if(e){keep.add(e.id);ok(await sb.from("product_variants").update({color_hex:c.hex,low_stock_alert:f.low}).eq("id",e.id));if(f.trk&&want!=e.stock){const r=await sb.rpc("admin_adjust_stock",{p_variant:e.id,p_change:want-e.stock,p_reason:"تعديل يدوي"});if(r.error)throw r.error}}
  else{const{data,error}=await sb.from("product_variants").insert({product_id:id,part:k,color_name:c.name,color_hex:c.hex,size:s,stock:0,low_stock_alert:f.low}).select("id").single();if(error)throw PARTERR(error);keep.add(data.id);if(f.trk&&want>0){const r=await sb.rpc("admin_adjust_stock",{p_variant:data.id,p_change:want,p_reason:"مخزون أولي"});if(r.error)throw r.error}}}}
 const del=ex.filter(v=>!keep.has(v.id)).map(v=>v.id);if(del.length){const r=await sb.from("product_variants").delete().in("id",del);if(r.error)throw new Error(r.error.code=="23503"?"لا يمكن حذف لون/مقاس عليه طلبات سابقة. باقي التعديلات حُفظت.":r.error.message)}
 for(let k=0;k<f.parts.length;k++){const P=f.parts[k];for(let i=0;i<P.colors.length;i++){const c=P.colors[i];if(!c.img)continue;
  if(c.img.id)ok(await sb.from("product_images").update({part:k,color_name:c.name,position:k*100+i}).eq("id",c.img.id));
  else{const{data,error}=await sb.from("product_images").insert({product_id:id,url:c.img.url,color_name:c.name,part:k,position:k*100+i}).select("id").single();if(error)throw PARTERR(error);c.img.id=data.id}}}
 if(f.rm.length)ok(await sb.from("product_images").delete().in("id",f.rm))}
const saveProd=guard(async()=>{
 const f=F;if(!f.name.trim())return toast("اكتب اسم المنتج");if(!(+f.sale_price>0))return toast("حدد سعر البيع");
 if(f.lpOn){const P=f.parts||[];if(!P.length)return toast("زيد «المنتج 1»");
  for(let k=0;k<P.length;k++){const x=P[k],nm="المنتج "+(k+1);if(P.length>1&&!String(x.name||"").trim())return toast("اكتب اسم "+nm);if(P.length>1&&!(+x.price>0))return toast("اكتب السعر العادي لـ "+nm);
   if(!x.colors.length||x.colors.some(c=>!c.name.trim()))return toast(nm+": أضف لونًا واحدًا على الأقل بأسماء صحيحة");if(new Set(x.colors.map(c=>c.name.trim())).size<x.colors.length)return toast(nm+": أسماء الألوان مكررة");if(!x.sizes.length)return toast(nm+": أضف مقاسًا واحدًا على الأقل")}}else{
 if(!f.colors.length||f.colors.some(c=>!c.name.trim()))return toast("أضف لونًا واحدًا على الأقل بأسماء صحيحة");if(!f.sizes.length)return toast("أضف مقاسًا واحدًا على الأقل");
 if(new Set(f.colors.map(c=>c.name.trim())).size<f.colors.length)return toast("أسماء الألوان مكررة")}
 const lpc={};["title","sub","cta","chips","trust"].forEach(k=>{const v=String(f.lp[k]||"").trim();if(v)lpc[k]=v});if(f.lp.end){const d=new Date(f.lp.end);if(!isNaN(d))lpc.end=d.toISOString()}
 if(f.lpOn){if(f.lp.cover)lpc.cover=f.lp.cover;lpc.pieces=f.parts.map(x=>({name:String(x.name||"").trim(),price:+x.price||0}))}
 $("svp").disabled=true;
 const row={name:f.name.trim(),description:f.description||null,category_id:f.category_id||null,sale_price:+f.sale_price,old_price:+f.old_price||null,cost_price:+f.cost_price||0,is_active:f.is_active,track_stock:f.trk,landing_on:f.lpOn,landing:lpc,is_pack:false,...(f.gsty||f.id?{gallery_style:f.gsty||null}:{}),is_featured:f.feat,featured_position:f.feat?(f.fpos||Math.max(0,...PRODS.filter(p=>p.is_featured&&p.id!=f.id).map(p=>p.featured_position||0))+1):0,free_delivery_home:f.fdh,free_delivery_desk:f.fdd};
 let id=f.id;
 if(id){const{error}=await sb.from("products").update(row).eq("id",id);if(error)throw error}
 else{row.slug=(f.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"p")+"-"+Math.random().toString(36).slice(2,6);const{data,error}=await sb.from("products").insert(row).select("id").single();if(error)throw error;id=data.id}
 if(f.wasPack){const r=await sb.from("product_pack_items").delete().eq("pack_id",id);if(r.error&&!/product_pack_items/.test(r.error.message))throw r.error}
 if(f.lpOn){await saveLanding(f,id);toast("تم حفظ صفحة الهبوط ✅");closeM();R.products();return}
 const ren={};f.colors.forEach(c=>{c.name=c.name.trim();if(c.orig&&c.orig!=c.name)ren[c.orig]=c.name});
 for(const[o,n]of Object.entries(ren)){ok(await sb.from("product_variants").update({color_name:n}).eq("product_id",id).eq("color_name",o));ok(await sb.from("product_images").update({color_name:n}).eq("product_id",id).eq("color_name",o))}
 const ex=ok(await sb.from("product_variants").select("*").eq("product_id",id)).data||[],keep=new Set();
 for(let i=0;i<f.colors.length;i++)for(const s of f.sizes){
  const c=f.colors[i],want=f.stock[i+"|"+s]||0,e=ex.find(v=>v.color_name==c.name&&v.size==s);
  if(e){keep.add(e.id);ok(await sb.from("product_variants").update({color_hex:c.hex,low_stock_alert:f.low}).eq("id",e.id));if(f.trk&&want!=e.stock){const r=await sb.rpc("admin_adjust_stock",{p_variant:e.id,p_change:want-e.stock,p_reason:"تعديل يدوي"});if(r.error)throw r.error}}
  else{const{data,error}=await sb.from("product_variants").insert({product_id:id,color_name:c.name,color_hex:c.hex,size:s,stock:0,low_stock_alert:f.low}).select("id").single();if(error)throw error;keep.add(data.id);if(f.trk&&want>0){const r=await sb.rpc("admin_adjust_stock",{p_variant:data.id,p_change:want,p_reason:"مخزون أولي"});if(r.error)throw r.error}}}
 const del=ex.filter(v=>!keep.has(v.id)).map(v=>v.id);if(del.length){const r=await sb.from("product_variants").delete().in("id",del);if(r.error)throw new Error(r.error.code=="23503"?"لا يمكن حذف لون/مقاس عليه طلبات سابقة. باقي التعديلات حُفظت.":r.error.message)}
 if(f.rm.length)ok(await sb.from("product_images").delete().in("id",f.rm));
 for(let i=0;i<f.images.length;i++){const m=f.images[i],cn=ren[m.color_name]||m.color_name||null;
  if(m.id)ok(await sb.from("product_images").update({color_name:cn,position:i}).eq("id",m.id));else ok(await sb.from("product_images").insert({product_id:id,url:m.url,color_name:cn,position:i}))}
 toast("تم نشر المنتج ✅");closeM();R.products()});

/* ---------- Stock ---------- */
const REASONS_IN=["إنتاج جديد","مرتجع صالح للبيع","جرد (زيادة)","أخرى"],REASONS_OUT=["تالف","هدية / عينة","ضياع","جرد (نقص)","أخرى"];
R.stock=async()=>{
 const[v,m]=await Promise.all([sb.from("product_variants").select("*,products(name,track_stock)").order("product_id"),sb.from("stock_movements").select("*,product_variants(color_name,size,products(name))").order("created_at",{ascending:false}).limit(80)]);
 if(v.error)throw v.error;const rows=v.data.filter(x=>x.products&&x.products.track_stock);
 main(`<p class="mu" style="font-size:12px">تظهر هنا فقط المنتجات التي فعّلت لها المخزون. باقي المنتجات غير محدودة (∞).</p><h3>المخزون الحالي</h3><div class="sx"><table class="mt full"><tr><th>المنتج</th><th>اللون</th><th>المقاس</th><th>الكمية</th><th></th></tr>${rows.map(x=>`<tr class="${x.stock<=x.low_stock_alert?"lowr":""}"><td>${esc(x.products.name)}</td><td>${esc(x.color_name)}</td><td>${esc(x.size)}</td><td><b>${x.stock}</b>${x.stock<=x.low_stock_alert?" ⚠️":""}</td><td><button class="bt s" onclick="adjM(${x.id},1)">+ دخول</button> <button class="bt s g" onclick="adjM(${x.id},-1)">− خروج</button></td></tr>`).join("")||'<tr><td colspan="5" class="mu">لا يوجد مخزون</td></tr>'}</table></div>
 <h3>سجل الحركات (آخر 80)</h3><div class="sx"><table class="mt full"><tr><th>التاريخ</th><th>المنتج</th><th>التغيير</th><th>السبب</th></tr>${(m.data||[]).map(x=>{const v=x.product_variants||{};return`<tr><td>${new Date(x.created_at).toLocaleDateString("fr-FR")}</td><td>${esc((v.products||{}).name||"—")} ${esc(v.color_name||"")} ${esc(v.size||"")}</td><td class="${x.change>0?"ok":"no"}" dir="ltr">${x.change>0?"+":""}${x.change}</td><td>${esc(x.reason)}${x.order_id?" (طلب)":""}</td></tr>`}).join("")}</table></div>`)};
function adjM(id,sign){
 const rs=sign>0?REASONS_IN:REASONS_OUT;
 openM(`<h3>${sign>0?"دخول مخزون":"خروج مخزون"}</h3><label class="fl">الكمية<input id="aq" type="number" min="1" inputmode="numeric" value="1"></label><label class="fl">السبب<select id="ar">${rs.map(r=>`<option>${r}</option>`).join("")}</select></label><button class="bt" onclick="doAdj(${id},${sign})">تأكيد</button>`)}
const doAdj=guard(async(id,sign)=>{const q=Math.floor(+$("aq").value);if(!(q>0))return toast("أدخل كمية صحيحة");
 const{error}=await sb.rpc("admin_adjust_stock",{p_variant:id,p_change:sign*q,p_reason:$("ar").value});if(error)throw new Error(error.message.includes("check")?"الكمية أكبر من المخزون":error.message);toast("تم");closeM();R.stock()});

/* ---------- Expenses ---------- */
R.expenses=async()=>{
 const l=await all(()=>sb.from("expenses").select("*").gte("expense_date",ds(P.a)).lt("expense_date",ds(P.b)).order("expense_date",{ascending:false})),tot=l.reduce((s,x)=>s+x.amount,0);
 main(pbar()+`<h3>إضافة مصروف</h3><div class="g3"><label class="fl">النوع<select id="xc">${Object.entries(EXC).map(([k,v])=>`<option value="${k}">${v}</option>`).join("")}</select></label><label class="fl">المبلغ (دج)<input id="xa" type="number" inputmode="numeric"></label><label class="fl">التاريخ<input id="xd" type="date" value="${ds(new Date())}"></label></div><label class="fl">ملاحظة<input id="xn"></label><button class="bt" onclick="addExp()">حفظ المصروف</button>
 <h3>مصاريف الفترة: ${DA(tot)}</h3>${Object.entries(EXC).map(([k,v])=>`<span class="pill">${v}: ${DA(l.filter(x=>x.category==k).reduce((s,x)=>s+x.amount,0))}</span> `).join("")}
 <div class="sx"><table class="mt full"><tr><th>التاريخ</th><th>النوع</th><th>المبلغ</th><th>ملاحظة</th><th></th></tr>${l.map(x=>`<tr><td>${x.expense_date}</td><td>${EXC[x.category]}</td><td>${DA(x.amount)}</td><td>${esc(x.note)}</td><td><button class="bt s g" onclick="delExp(${x.id})">حذف</button></td></tr>`).join("")}</table></div>`)};
const addExp=guard(async()=>{const a=+$("xa").value;if(!(a>=0)||!$("xa").value)return toast("أدخل المبلغ");const{error}=await sb.from("expenses").insert({category:$("xc").value,amount:Math.round(a),expense_date:$("xd").value,note:$("xn").value||null});if(error)throw error;toast("تم الحفظ");R.expenses()});
const delExp=guard(async id=>{if(!confirm("حذف هذا المصروف؟"))return;const{error}=await sb.from("expenses").delete().eq("id",id);if(error)throw error;R.expenses()});

/* ---------- Delivery ---------- */
const WD=new Set();
R.delivery=async()=>{
 await baseData();WD.clear();
 const n=(c,k,v)=>`<input class="ns" type="number" inputmode="numeric" value="${v??0}" oninput="wch(${c},'${k}',+this.value||0)">`;
 main(`<div class="fb"><h4 style="margin-top:0">🔌 الربط مع شركة التوصيل (Ecotrack)</h4><div class="r1" style="justify-content:flex-start;flex-wrap:wrap"><button class="bt s" onclick="shipCheck()">اختبار الاتصال</button><button class="bt s g" onclick="shipRefresh()">🔄 تحديث حالات الشحن</button></div><div id="ecs" style="margin-top:6px;font-size:14px"></div></div><p class="mu" style="font-size:12px">«للزبون»: ما يدفعه الزبون. «للشركة»: ما تدفعه أنت. غيّر ثم اضغط حفظ.</p><button class="bt" onclick="saveW()">حفظ تغييرات التوصيل</button>
 <div class="sx"><table class="mt full"><tr><th>#</th><th>الولاية</th><th>منزل للزبون</th><th>مكتب للزبون</th><th>منزل للشركة</th><th>مكتب للشركة</th><th>إرجاع</th><th>مدة</th><th>مكتب؟</th><th>مفعّلة</th></tr>${WIL.map(w=>`<tr><td>${w.code}</td><td>${esc(w.name_ar)}</td><td>${n(w.code,"home_price",w.home_price)}</td><td>${n(w.code,"desk_price",w.desk_price)}</td><td>${n(w.code,"carrier_cost",w.carrier_cost)}</td><td>${n(w.code,"carrier_desk_cost",w.carrier_desk_cost)}</td><td>${n(w.code,"return_cost",w.return_cost)}</td><td><input class="ns" value="${esc(w.delay)}" oninput="wch(${w.code},'delay',this.value)"></td><td><input type="checkbox" ${w.has_desk?"checked":""} onchange="wch(${w.code},'has_desk',this.checked)"></td><td><input type="checkbox" ${w.is_active?"checked":""} onchange="wch(${w.code},'is_active',this.checked)"></td></tr>`).join("")}</table></div>
 <h3>بلديات المكاتب</h3><p class="mu" style="font-size:12px">اختر الولاية، ثم الصق قائمة البلديات (كل سطر: <b dir="ltr">Name_FR | الاسم بالعربية | 1</b> حيث 1 = يوجد مكتب، 0 = لا). تكفي النسخة الفرنسية والعربية معًا أو إحداهما مكررة.</p>
 <select id="cw" onchange="loadCom()"><option value="">اختر الولاية</option>${WIL.map(w=>`<option value="${w.code}">${w.code} - ${esc(w.name_ar)}</option>`).join("")}</select><div id="cm"></div>`)};
function wch(c,k,v){WM[c][k]=v;WD.add(c)}
const saveW=guard(async()=>{if(!WD.size)return toast("لا توجد تغييرات");for(const c of WD){const w=WM[c];const{error}=await sb.from("wilayas").update({home_price:w.home_price,desk_price:w.desk_price,carrier_cost:w.carrier_cost,carrier_desk_cost:w.carrier_desk_cost,return_cost:w.return_cost,delay:w.delay,has_desk:w.has_desk,is_active:w.is_active}).eq("code",c);if(error)throw error}WD.clear();toast("تم الحفظ ✅")});
const loadCom=guard(async()=>{const c=$("cw").value;if(!c){$("cm").innerHTML="";return}
 const{data,error}=await sb.from("communes").select("*").eq("wilaya_code",c).order("name_fr");if(error)throw error;
 $("cm").innerHTML=`<textarea id="cl" placeholder="Bab Ezzouar | باب الزوار | 1&#10;Kouba | القبة | 0"></textarea><button class="bt s" onclick="addCom(${c})">إضافة / تحديث البلديات</button>
 <div class="sx"><table class="mt full"><tr><th>البلدية</th><th>مكتب</th><th></th></tr>${data.map(x=>`<tr><td>${esc(x.name_ar)} / ${esc(x.name_fr)}</td><td><input type="checkbox" ${x.has_desk?"checked":""} onchange="togCom(${x.id},this.checked)"></td><td><button class="bt s g" onclick="delCom(${x.id},${c})">حذف</button></td></tr>`).join("")||'<tr><td colspan="3" class="mu">لا توجد بلديات مسجلة (سيكتب الزبون بلديته بنفسه)</td></tr>'}</table></div>`});
const addCom=guard(async c=>{const rows=$("cl").value.split("\n").map(l=>l.split("|").map(x=>x.trim())).filter(r=>r[0]).map(r=>({wilaya_code:c,name_fr:r[0],name_ar:r[1]||r[0],has_desk:r[2]!="0"}));if(!rows.length)return toast("الصق القائمة أولًا");const{error}=await sb.from("communes").upsert(rows,{onConflict:"wilaya_code,name_fr"});if(error)throw error;toast("تم ("+rows.length+")");loadCom()});
const togCom=guard(async(id,v)=>{const{error}=await sb.from("communes").update({has_desk:v}).eq("id",id);if(error)throw error});
const delCom=guard(async(id,c)=>{const{error}=await sb.from("communes").delete().eq("id",id);if(error)throw error;loadCom()});

/* ---------- Hero floating images ---------- */
let HERO=[],HPRODS=[];
R.hero=async()=>{
 const[h,p]=await Promise.all([sb.from("hero_images").select("*").order("position").order("id"),sb.from("products").select("id,name").order("name")]);
 if(h.error)throw new Error(h.error.message.includes("hero_images")?"شغّل ملف SQL «hmzone16_hero.sql» أولًا":h.error.message);
 HERO=h.data||[];HPRODS=p.data||[];
 main(`<h3 style="margin-top:6px">🖼️ الصور الطائرة في الواجهة</h3><p class="mu" style="font-size:13px">هذه الصور تطفو تحت العنوان الرئيسي في المتجر. الأفضل صور <b>PNG بدون خلفية</b> (شفافة). يظهر حتى 6 صور بهذا الترتيب. إذا لم تضف أي صورة، تظهر المنتجات المميزة ⭐.</p>
 <label class="bt" style="display:inline-block;cursor:pointer">+ إضافة صور<input type="file" accept="image/png,image/webp,image/*" multiple hidden onchange="heroUp(this)"></label>
 <div id="hl">${HERO.length?HERO.map((x,i)=>`<div class="pr ${x.is_active?"":"off"}"><div class="ac"><button class="bt s g" ${i?"":"disabled"} onclick="mvH(${x.id},-1)">↑</button><button class="bt s g" ${i<HERO.length-1?"":"disabled"} onclick="mvH(${x.id},1)">↓</button></div><div class="th chk"><img src="${esc(x.image_url)}" alt="" style="object-fit:contain"></div><div class="fx"><label class="fl">عند الضغط يفتح المنتج<select onchange="heroSet(${x.id},{product_id:this.value?+this.value:null})"><option value="">— بدون —</option>${HPRODS.map(p=>`<option value="${p.id}" ${x.product_id==p.id?"selected":""}>${esc(p.name)}</option>`).join("")}</select></label><label class="ck"><input type="checkbox" ${x.is_active?"checked":""} onchange="heroSet(${x.id},{is_active:this.checked})"> ظاهرة</label></div><div class="ac"><button class="bt s g" onclick="heroDel(${x.id})">حذف</button></div></div>`).join(""):'<p class="mu" style="padding:20px;text-align:center">لا توجد صور بعد</p>'}</div>
 <p class="mu" style="font-size:12px">💡 لإزالة خلفية صورة منتج مجانًا: استعمل موقع remove.bg أو أداة «إزالة الخلفية» في هاتفك، ثم ارفع الصورة هنا.</p>`)};
const heroUp=guard(async inp=>{const fs=[...inp.files];if(!fs.length)return;toast("جارٍ رفع الصور…");let pos=Math.max(0,...HERO.map(x=>x.position))+1;
 for(const f of fs){const u=await upload(f,"hero",true);const{error}=await sb.from("hero_images").insert({image_url:u,position:pos++});if(error)throw error}
 toast("تمت الإضافة ✅");R.hero()});
const heroSet=guard(async(id,v)=>{const{error}=await sb.from("hero_images").update(v).eq("id",id);if(error)throw error;toast("تم الحفظ");R.hero()});
const heroDel=guard(async id=>{if(!confirm("حذف هذه الصورة من الواجهة؟"))return;const{error}=await sb.from("hero_images").delete().eq("id",id);if(error)throw error;R.hero()});
const mvH=guard(async(id,d)=>{const l=HERO.slice(),i=l.findIndex(x=>x.id==id),j=i+d;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];
 for(let k=0;k<l.length;k++){if(l[k].position!==k+1){const{error}=await sb.from("hero_images").update({position:k+1}).eq("id",l[k].id);if(error)throw error}}R.hero()});

/* ---------- Categories ---------- */
const mvCat=guard(async(id,d)=>{const l=CATS.slice().sort((a,b)=>a.position-b.position||a.id-b.id),i=l.findIndex(c=>c.id==id),j=i+d;if(j<0||j>=l.length)return;[l[i],l[j]]=[l[j],l[i]];
 for(let k=0;k<l.length;k++){if(l[k].position!==k+1){const{error}=await sb.from("categories").update({position:k+1}).eq("id",l[k].id);if(error)throw error}}toast("تم تغيير الترتيب ✅");R.cats()});
R.cats=async()=>{
 await baseData();CATS.sort((a,b)=>a.position-b.position||a.id-b.id);
 main(`<button class="bt" onclick="addCat()">+ تصنيف جديد</button><p class="mu" style="font-size:12px">الترتيب هنا هو ترتيب ظهور التصنيفات في المتجر. استعمل ↑ ↓ لتغييره.</p>${CATS.map((c,i)=>`<div class="pr"><div class="ac"><button class="bt s g" ${i?"":"disabled"} onclick="mvCat(${c.id},-1)">↑</button><button class="bt s g" ${i<CATS.length-1?"":"disabled"} onclick="mvCat(${c.id},1)">↓</button></div><div class="th">${c.image_url?`<img src="${esc(c.image_url)}" alt="">`:"🗂️"}</div><div class="fx"><input value="${esc(c.name_ar)}" placeholder="الاسم بالعربية" oninput="cch(${c.id},'name_ar',this.value)"><input value="${esc(c.name_fr)}" placeholder="Nom en français" dir="ltr" oninput="cch(${c.id},'name_fr',this.value)"><div class="r1"><input type="number" class="ns" value="${c.position}" oninput="cch(${c.id},'position',+this.value||0)"><label class="ck"><input type="checkbox" ${c.is_active?"checked":""} onchange="cch(${c.id},'is_active',this.checked)">ظاهر</label></div><input type="file" accept="image/*" onchange="catImg(${c.id},this)"><label class="fl">📏 دليل المقاسات (يظهر في صفحة المنتج)<textarea rows="4" dir="auto" placeholder="المقاس | الصدر | الطول&#10;M | 56 | 70&#10;L | 60 | 72" oninput="cch(${c.id},'size_guide',this.value)">${esc(c.size_guide)}</textarea></label></div><div class="ac"><button class="bt s" onclick="saveCat(${c.id})">حفظ</button><button class="bt s g" onclick="delCat(${c.id})">حذف</button></div></div>`).join("")}`)};
const cch=(id,k,v)=>{CATS.find(c=>c.id==id)[k]=v};
const saveCat=guard(async id=>{const c=CATS.find(x=>x.id==id);const{error}=await sb.from("categories").update({name_ar:c.name_ar,name_fr:c.name_fr,position:c.position,is_active:c.is_active,image_url:c.image_url,...("size_guide" in c?{size_guide:c.size_guide||null}:{})}).eq("id",id);if(error)throw error;toast("تم الحفظ ✅");R.cats()});
const catImg=guard(async(id,inp)=>{if(!inp.files[0])return;toast("جارٍ الرفع…");const u=await upload(inp.files[0],"cats");cch(id,"image_url",u);await saveCat(id)});
const addCat=guard(async()=>{const n=prompt("اسم التصنيف بالعربية؟");if(!n)return;const f=prompt("Nom en français ?")||n;const{error}=await sb.from("categories").insert({name_ar:n,name_fr:f,slug:(f.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"c")+"-"+Math.random().toString(36).slice(2,5),position:CATS.length+1});if(error)throw error;R.cats()});
const delCat=guard(async id=>{if(!confirm("حذف التصنيف؟ المنتجات تبقى بدون تصنيف."))return;const{error}=await sb.from("categories").delete().eq("id",id);if(error)throw error;R.cats()});

/* ---------- Texts & settings ---------- */
const TK=[["h1","العنوان الكبير (*كلمة* = أزرق، سطر جديد مسموح)"],["hp","الجملة تحت العنوان"],["cta","زر التسوق"],["u1","شارة 1"],["u2","شارة 2"],["u3","شارة 3"],["h2","عنوان قائمة المنتجات"],["ft","نص أسفل الصفحة"]],SK=[["store_name","اسم المتجر"],["whatsapp","رقم واتساب (بصيغة دولية: 213674763048)"],["instagram","حساب انستغرام (بدون @)"]];
let TX={},SET={};
R.content=async()=>{
 const[a,b]=await Promise.all([sb.from("site_content").select("*"),sb.from("settings").select("*")]);if(a.error)throw a.error;
 TX={};SET={};a.data.forEach(r=>TX[r.key]=r);b.data.forEach(r=>SET[r.key]=r.value);
 main(`<h3>الإعدادات العامة</h3>${SK.map(([k,l])=>`<label class="fl">${l}<input value="${esc(SET[k])}" oninput="SET['${k}']=this.value"></label>`).join("")}<label class="fl">اللوغو (اتركه فارغًا للوغو الحالي)<input type="file" accept="image/*" onchange="logoUp(this)"></label>${SET.logo_url?`<img src="${esc(SET.logo_url)}" alt="" style="width:70px;border-radius:50%">`:""}
 <h3>🗂️ صورة «الكل» في التصنيفات</h3><div class="r1" style="justify-content:flex-start"><div class="th chk" style="width:70px;height:70px;border-radius:50%;overflow:hidden;background:var(--soft);display:grid;place-items:center">${SET.all_cat_image?`<img src="${esc(SET.all_cat_image)}" alt="" style="width:100%;height:100%;object-fit:cover">`:"👕"}</div><label class="bt s" style="cursor:pointer">تغيير الصورة<input type="file" accept="image/*" hidden onchange="allUp(this)"></label>${SET.all_cat_image?'<button class="bt s g" onclick="SET.all_cat_image=\'\';saveContent().then(()=>R.content())">رجوع للصورة الأصلية</button>':""}</div>
 <h3>✨ شاشة الترحيب</h3><p class="mu" style="font-size:12px">تظهر لبضع ثوانٍ عند أول دخول للزائر (مرة واحدة في كل زيارة)، ويمكن للزائر الضغط لتخطيها.</p>
 <label class="ck"><input type="checkbox" ${SET.welcome_on!=="0"?"checked":""} onchange="SET.welcome_on=this.checked?'1':'0'"> تفعيل شاشة الترحيب</label>
 <label class="fl">النص الرئيسي<input value="${esc(SET.welcome_text??"صلي على رسول الله ﷺ")}" oninput="SET.welcome_text=this.value"></label>
 <label class="fl">النص الصغير تحته<input value="${esc(SET.welcome_sub??"هذا بفضل الله")}" oninput="SET.welcome_sub=this.value"></label>
 <label class="fl">المدة (ثوانٍ)<input type="number" min="1" max="10" inputmode="numeric" value="${esc(SET.welcome_secs||3)}" oninput="SET.welcome_secs=this.value"></label>
 <h3>🖼️ عرض صور المنتج</h3><p class="mu" style="font-size:12px">الشكل الذي تظهر به الصور عندما يفتح الزبون منتجًا. يمكنك أيضًا اختيار شكل خاص لمنتج معيّن من استمارة المنتج.</p>
 <div class="gst">${GSOPT.map(([k,e,n,d])=>`<button class="${(GSOPT.some(o=>o[0]==SET.pv_style)?SET.pv_style:"studio")==k?"on":""}" onclick="SET.pv_style='${k}';document.querySelectorAll('.gst button').forEach(b=>b.classList.toggle('on',b==this))"><span class="ge ge-${k}">${e}</span><b>${n}</b><small>${d}</small></button>`).join("")}</div>
 <div class="g3"><label class="fl">شكل الإطار<select onchange="SET.pv_frame=this.value">${[["portrait","عمودي 4:5"],["tall","طويل 3:4"],["square","مربع 1:1"]].map(([k,n])=>`<option value="${k}" ${(SET.pv_frame||"portrait")==k?"selected":""}>${n}</option>`).join("")}</select></label>
 <label class="fl">خلفية الصفحة<select onchange="SET.pv_bg=this.value"><option value="dark" ${SET.pv_bg!="light"?"selected":""}>داكنة بلون المنتج</option><option value="light" ${SET.pv_bg=="light"?"selected":""}>فاتحة نظيفة</option></select></label></div>
 <label class="ck"><input type="checkbox" ${SET.pv_autoplay!=="0"?"checked":""} onchange="SET.pv_autoplay=this.checked?'1':'0'"> تحريك الصور تلقائيًا كل 4 ثوانٍ</label>
 <label class="ck"><input type="checkbox" ${SET.pv_zoom!=="0"?"checked":""} onchange="SET.pv_zoom=this.checked?'1':'0'"> تكبير الصورة عند الضغط عليها</label>
 <p class="mu" style="font-size:12px">اضغط «حفظ كل التغييرات» في الأسفل، ثم افتح أي منتج في المتجر لترى النتيجة.</p>
 <h3>📊 Facebook / TikTok Pixel</h3><p class="mu" style="font-size:12px">لتتبّع نتائج إعلاناتك: من شاف المنتج، من أضاف للسلة، ومن طلب (مع المبلغ). اتركه فارغًا إذا لا تستعمله.</p>
 <div class="g3"><label class="fl">Facebook Pixel ID<input dir="ltr" inputmode="numeric" value="${esc(SET.fb_pixel)}" placeholder="123456789012345" oninput="SET.fb_pixel=this.value.trim()"></label><label class="fl">TikTok Pixel ID<input dir="ltr" value="${esc(SET.tt_pixel)}" placeholder="C1A2B3C4D5E6F7" oninput="SET.tt_pixel=this.value.trim()"></label></div>
 <h3>🔔 إشعارات تيليغرام</h3><div class="fb" id="tgb"><p class="mu">جارٍ التحميل…</p></div>
 <h3>نصوص الصفحة الرئيسية</h3>${TK.map(([k,l])=>`<div class="fl"><b>${l}</b><textarea rows="2" placeholder="العربية" oninput="txc('${k}','ar',this.value)">${esc((TX[k]||{}).ar)}</textarea><textarea rows="2" dir="ltr" placeholder="Français" oninput="txc('${k}','fr',this.value)">${esc((TX[k]||{}).fr)}</textarea></div>`).join("")}
 <button class="bt" onclick="saveContent()">حفظ كل التغييرات</button><p class="mu" style="font-size:12px">أسماء التصنيفات وصورها من تبويب «التصنيفات».</p>`);tgLoad()};
const GSOPT=[["studio","🎬","ستوديو","الصورة تكبر بشوية وتتبدّل بانتقال ناعم، والصور الصغار على الجنب"],["show","💡","شوروم","القطعة فوق منصة مضوية وتدور كي تتبدّل — الأحسن بصور PNG بلا خلفية"]];
/* ---------- Telegram notifications ---------- */
async function tgLoad(){const b=$("tgb");if(!b)return;const{data,error}=await sb.rpc("admin_tg_status");
 if(error){b.innerHTML=`<p class="no" style="font-size:13px">${/admin_tg_status|function/i.test(error.message)?"شغّل ملف SQL «hmzone16_telegram.sql» أولًا":esc(error.message)}</p>`;return}
 const d=data||{};
 b.innerHTML=`<p style="font-size:14px">${d.configured?`<b class="ok">✅ البوت مربوط</b> <small class="mu" dir="ltr">${esc(d.token_hint)}</small>`:'<b class="no">❌ البوت غير مربوط بعد</b>'}</p>
 <details ${d.configured?"":"open"} style="font-size:13px;margin:6px 0"><summary style="cursor:pointer;font-weight:700">طريقة الربط (مرة واحدة)</summary><ol style="padding-inline-start:20px;margin:6px 0;line-height:1.9">
 <li>في تيليغرام افتح <b dir="ltr">@BotFather</b> ← اكتب <b dir="ltr">/newbot</b> ← اختر اسمًا للبوت. يعطيك <b>Token</b>.</li>
 <li>افتح البوت الجديد واضغط <b>Start</b> (ضروري، وإلا لن تصلك الرسائل).</li>
 <li>افتح <b dir="ltr">@userinfobot</b> ← اضغط Start ← يعطيك رقمك <b>Id</b>.</li>
 <li>الصق التوكن والرقم هنا ← حفظ ← «إرسال رسالة تجريبية».</li></ol></details>
 <label class="fl">Token البوت<input id="tgt" type="password" dir="ltr" autocomplete="off" placeholder="${d.configured?"اتركه فارغًا للإبقاء على التوكن الحالي":"123456789:AA..."}"></label>
 <label class="fl">رقم المحادثة Id (يمكن وضع أكثر من رقم مفصولة بفاصلة)<input id="tgc" dir="ltr" inputmode="numeric" value="${esc(d.chat_ids)}" placeholder="123456789"></label>
 <label class="ck"><input type="checkbox" id="tge" ${d.enabled!==false?"checked":""}> إرسال إشعار عند كل طلب جديد</label>
 <div class="r1" style="justify-content:flex-start;flex-wrap:wrap"><button class="bt s" onclick="tgSave()">حفظ</button><button class="bt s g" onclick="tgTest()">إرسال رسالة تجريبية</button></div><div id="tgr" style="font-size:13px;margin-top:6px"></div>`}
const tgSave=guard(async()=>{const{error}=await sb.rpc("admin_tg_save",{p_token:$("tgt").value.trim(),p_chats:$("tgc").value.trim(),p_enabled:$("tge").checked});if(error)throw new Error(error.message);toast("تم الحفظ ✅");tgLoad()});
const tgTest=guard(async()=>{const{data,error}=await sb.rpc("admin_tg_test");if(error)throw new Error(error.message);if(!data){$("tgr").innerHTML='<span class="no">أدخل التوكن ورقم المحادثة واضغط حفظ أولًا</span>';return}
 $("tgr").innerHTML='<span class="mu">⏳ جارٍ الإرسال…</span>';
 for(let k=0;k<6;k++){await new Promise(r=>setTimeout(r,1500));const{data:r}=await sb.rpc("admin_tg_last");if(r&&r.state=="done"){
  let j={};try{j=JSON.parse(r.body)}catch(e){}
  $("tgr").innerHTML=r.status==200?'<b class="ok">✅ وصلت الرسالة! تفقد تيليغرام.</b>':`<b class="no">❌ رفض تيليغرام الرسالة:</b> <span dir="ltr">${esc(j.description||r.body||r.status)}</span><br><span class="mu">${/chat not found/i.test(r.body)?"تأكد من رقم Id، ومن أنك ضغطت Start في البوت.":/Unauthorized|Not Found/i.test(r.body)?"التوكن غير صحيح.":""}</span>`;return}}
 $("tgr").innerHTML='<span class="mu">أُرسلت الرسالة. إذا لم تصل خلال دقيقة، اضغط «إرسال رسالة تجريبية» مرة أخرى.</span>'});
const txc=(k,l,v)=>{(TX[k]=TX[k]||{key:k})[l]=v};
const allUp=guard(async inp=>{if(!inp.files[0])return;toast("جارٍ الرفع…");SET.all_cat_image=await upload(inp.files[0],"cats",true);await saveContent();R.content()});
const logoUp=guard(async inp=>{if(!inp.files[0])return;SET.logo_url=await upload(inp.files[0],"brand");toast("تم رفع اللوغو، اضغط حفظ");R.content.keep=1});
const saveContent=guard(async()=>{
 const t=Object.values(TX).map(r=>({key:r.key,ar:r.ar||null,fr:r.fr||null}));let e=(await sb.from("site_content").upsert(t)).error;if(e)throw e;
 e=(await sb.from("settings").upsert(["store_name","whatsapp","instagram","logo_url"].map(k=>({key:k,value:SET[k]||""})))).error;if(e)throw e;
 SET.welcome_on=SET.welcome_on??"1";SET.welcome_text=SET.welcome_text??"صلي على رسول الله ﷺ";SET.welcome_sub=SET.welcome_sub??"هذا بفضل الله";SET.welcome_secs=String(Math.min(10,Math.max(1,parseInt(SET.welcome_secs)||3)));
 e=(await sb.from("settings").upsert(["all_cat_image","welcome_on","welcome_text","welcome_sub","welcome_secs"].map(k=>({key:k,value:SET[k]??""})))).error;if(e)throw e;
 const pvk=["pv_style","pv_frame","pv_zoom","pv_bg","pv_autoplay","fb_pixel","tt_pixel"].filter(k=>SET[k]!=null);if(pvk.length){e=(await sb.from("settings").upsert(pvk.map(k=>({key:k,value:String(SET[k])})))).error;if(e)throw e}toast("تم الحفظ ✅ (أعد تحميل المتجر لرؤيته)")});

/* ---------- Reports ---------- */
async function repData(){
 const[a,b]=[P.a.toISOString(),P.b.toISOString()],since=new Date(Date.now()-60*864e5).toISOString();
 const[c,items,recent,prods,orders]=await Promise.all([fin(P.a,P.b),
  all(()=>sb.from("order_items").select("product_name,quantity,unit_price,unit_cost,orders!inner(status,delivered_at)").eq("orders.status","delivered").gte("orders.delivered_at",a).lt("orders.delivered_at",b)),
  all(()=>sb.from("order_items").select("product_name,orders!inner(status,delivered_at)").eq("orders.status","delivered").gte("orders.delivered_at",since)),
  all(()=>sb.from("products").select("name,is_active,track_stock,product_variants(stock)")),
  all(()=>sb.from("orders").select("*").gte("created_at",a).lt("created_at",b).order("created_at"))]);
 const top={};items.forEach(i=>{const t=top[i.product_name]=top[i.product_name]||{n:i.product_name,q:0,r:0,p:0};t.q+=i.quantity;t.r+=i.quantity*i.unit_price;t.p+=i.quantity*(i.unit_price-i.unit_cost)});
 const sold=new Set(recent.map(i=>i.product_name)),stag=prods.filter(p=>p.track_stock).map(p=>({n:p.name,s:p.product_variants.reduce((x,v)=>x+v.stock,0),a:p.is_active})).filter(p=>p.s>0&&!sold.has(p.n));
 return{c,top:Object.values(top).sort((x,y)=>y.q-x.q),stag,orders}}
R.reports=async()=>{
 const d=await repData(),c=d.c;window.RD=d;
 main(pbar()+`<div class="r1"><button class="bt s" onclick="exp1()">تصدير الطلبات CSV</button><button class="bt s" onclick="exp2()">تصدير الملخص المالي CSV</button><button class="bt s" onclick="exp3()">تصدير المنتجات CSV</button></div><p class="mu" style="font-size:12px">ملفات CSV تُفتح مباشرة في Excel.</p>
 <h3>ملخص الفترة</h3><div class="tb"><div><span>المبيعات</span><b>${DA(c.sales)}</b></div><div><span>المصاريف</span><b>${DA(c.exp)}</b></div><div class="t ${c.net<0?"neg":"pos"}"><span>صافي الربح</span><b>${DA(c.net)}</b></div><div><span>طلبات مسلّمة / مرتجعة / ملغاة</span><b>${c.delivered} / ${c.returned} / ${c.cancelled}</b></div></div>
 <h3>الأكثر مبيعًا</h3><div class="sx"><table class="mt full"><tr><th>المنتج</th><th>الكمية</th><th>المبيعات</th><th>الربح</th></tr>${d.top.map(t=>`<tr><td>${esc(t.n)}</td><td>${t.q}</td><td>${DA(t.r)}</td><td>${DA(t.p)}</td></tr>`).join("")||'<tr><td colspan="4" class="mu">لا مبيعات في هذه الفترة</td></tr>'}</table></div>
 <h3>منتجات لم تتحرك (آخر 60 يومًا)</h3><div class="sx"><table class="mt full"><tr><th>المنتج</th><th>المخزون</th></tr>${d.stag.map(p=>`<tr><td>${esc(p.n)}</td><td>${p.s}</td></tr>`).join("")||'<tr><td colspan="2" class="mu">لا يوجد</td></tr>'}</table></div>`)};
const exp1=()=>csv(`orders-${ds(P.a)}.csv`,[["رقم الطلب","التاريخ","الزبون","الهاتف","الولاية","البلدية","التوصيل","الحالة","المجموع","تكلفة المنتجات","تكلفة التوصيل"]].concat(RD.orders.map(o=>[o.order_number,ds(new Date(o.created_at)),o.customer_name,o.phone,(WM[o.wilaya_code]||{}).name_ar,o.commune,o.delivery_type=="desk"?"مكتب":"منزل",ST[o.status],o.total,o.products_cost,o.delivery_cost])));
const exp2=()=>{const c=RD.c;csv(`finance-${ds(P.a)}.csv`,[["البند","المبلغ"],["المبيعات",c.sales],["تكلفة المنتجات",c.cogs],["مصاريف التوصيل",c.dl],["خسائر المرتجعات",c.retLoss],["الربح الإجمالي",c.gross],["إعلانات",c.ads],["إنتاج",c.prod],["طباعة",c.prt],["مصاريف أخرى",c.oth],["صافي الربح",c.net],["طلبات",c.orders],["مسلّمة",c.delivered],["ملغاة",c.cancelled],["مرتجعة",c.returned]])};
const exp3=()=>csv(`products-${ds(P.a)}.csv`,[["المنتج","الكمية المباعة","المبيعات","الربح"]].concat(RD.top.map(t=>[t.n,t.q,t.r,t.p])).concat([[],["لم تتحرك (60 يومًا)","المخزون"]]).concat(RD.stag.map(p=>[p.n,p.s])));

/* =====================================================================
   أدوات الإدارة الجديدة: اليوم · وضع الاتصال · لوح الحالات · التنبيهات · التعديل السريع · القائمة
   ===================================================================== */
document.head.insertAdjacentHTML("beforeend",`<style id="ncss">
#app #tabs .ngr,.md .ngr{font-size:12px;font-weight:900;color:var(--mute);margin:12px 6px 4px}
#app #tabs button{display:flex;align-items:center;gap:8px;position:relative}
#app #tabs button em,#bnav em,.mgr em{font-style:normal;background:#ef4444;color:#fff;border-radius:99px;font-size:11.5px;padding:0 7px;line-height:18px;font-weight:800}
#app #tabs button em{margin-inline-start:auto}
@media(min-width:900px){#app{display:grid;grid-template-columns:230px minmax(0,1fr);grid-template-rows:auto 1fr}#app>.top{grid-column:1/-1}#app>#main{align-self:start;width:100%;margin:0 auto}
 #app #tabs{display:block;position:sticky;top:0;height:calc(100vh - 70px);overflow-y:auto;border-bottom:0;border-inline-end:1px solid var(--line);padding:8px 10px}
 #app #tabs button{width:100%;background:none;border-radius:12px;padding:10px 12px;font-size:15px;margin:2px 0}#app #tabs button:hover{background:var(--soft)}
 #app #tabs button.on{background:var(--soft);color:var(--b)}#bnav{display:none}}
@media(max-width:899px){#app #tabs{display:none}#app{padding-bottom:84px}
 #bnav{position:fixed;left:0;right:0;bottom:0;z-index:30;display:grid;grid-template-columns:repeat(5,1fr);background:var(--bg);border-top:1px solid var(--line);padding:6px 4px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -8px 24px -18px rgba(11,27,51,.5)}
 #bnav button{display:grid;place-items:center;gap:1px;font-size:11.5px;font-weight:800;color:var(--mute);position:relative;min-height:50px;background:none;border:0}
 #bnav button i{font-style:normal;font-size:21px}#bnav button.on{color:var(--b)}
 #bnav button em{position:absolute;top:0;right:calc(50% - 22px);font-size:10.5px;padding:0 5px;line-height:16px}
 #bnav .pl{background:var(--b);color:#fff!important;border-radius:16px;margin:-16px 8px 0;box-shadow:0 10px 20px -8px #1e90ff}}
.mgr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.mgr button{display:grid;gap:2px;justify-items:start;text-align:start;padding:12px;border-radius:16px;background:var(--soft);border:1.5px solid var(--line);font-weight:800;font-size:15px;position:relative}
.mgr button i{font-style:normal;font-size:22px}.mgr button small{font-size:12px;color:var(--mute);font-weight:600}.mgr button.on{border-color:var(--b)}
.mgr button em{position:absolute;top:8px;inset-inline-end:8px}
/* اليوم */
.thi{font-size:22px;font-weight:900;margin:4px 2px 0}.thi+p{margin:0 2px 12px;color:var(--mute)}
.kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-bottom:14px}@media(max-width:700px){.kpi{grid-template-columns:repeat(2,minmax(0,1fr))}}
.kpi div{background:var(--soft);border:1px solid var(--line);border-radius:16px;padding:12px}.kpi small{display:block;font-size:12.5px;color:var(--mute);font-weight:800}.kpi b{display:block;font-size:22px;line-height:1.2;direction:ltr;unicode-bidi:isolate;text-align:start;white-space:nowrap}.kpi span{font-size:12px;font-weight:800}.up_{color:#16a34a}.dn_{color:#dc2626}
.tcols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}@media(max-width:900px){.tcols{grid-template-columns:minmax(0,1fr)}}
.h4_{font-size:15px;font-weight:900;margin:4px 2px 8px}
.todo_{display:grid;gap:8px}.todo_ button{display:flex;align-items:center;gap:10px;text-align:start;background:var(--bg);border:1.5px solid var(--line);border-radius:16px;padding:10px 12px;width:100%;min-height:56px}
.todo_ button i{font-style:normal;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;font-size:19px;flex:none}
.todo_ button span{flex:1;font-weight:800;font-size:15px}.todo_ button span small{display:block;font-weight:600;color:var(--mute);font-size:12.5px}.todo_ button em{font-style:normal;font-weight:900;font-size:20px}
.todo_ .zero{opacity:.45}
.cmb_{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;background:#16a34a;color:#fff;border:0;border-radius:16px;padding:14px;font-weight:900;font-size:17px;margin-bottom:10px;box-shadow:0 12px 24px -14px #16a34a}
.bars_{display:flex;align-items:flex-end;gap:6px;height:140px;padding:8px 4px 0;background:var(--soft);border-radius:16px;border:1px solid var(--line)}
.bars_ div{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:100%;padding-bottom:6px}
.bars_ i{display:block;width:70%;border-radius:8px 8px 3px 3px;background:linear-gradient(#5fb4ff,#1e90ff);min-height:2px}.bars_ div:last-child i{background:linear-gradient(#34d399,#16a34a)}
.bars_ small{font-size:11px;color:var(--mute);font-weight:800}.bars_ b{font-size:10.5px;direction:ltr}
.al_{display:grid;gap:8px}.al_ div{display:flex;gap:10px;align-items:center;border-radius:14px;padding:10px 12px;border:1px solid}
.al_ i{font-style:normal;font-size:20px}.al_ span{flex:1}.al_ b{display:block;font-size:14.5px}.al_ small{font-size:12.5px;opacity:.85}
.al_ button{flex:none;border-radius:10px;border:0;padding:7px 12px;font-size:12.5px;font-weight:800;background:rgba(255,255,255,.75);color:inherit}
.ar{background:#fef2f2;border-color:#fecaca;color:#991b1b}.ao{background:#fff7ed;border-color:#fed7aa;color:#9a3412}.ay{background:#fefce8;border-color:#fde68a;color:#854d0e}.ag{background:#f0fdf4;border-color:#bbf7d0;color:#166534}
/* وضع الاتصال */
.md.cmode{max-width:520px}
.cmp_{display:flex;justify-content:space-between;font-size:13px;color:var(--mute);font-weight:800;margin:4px 0 6px}
.cmbar{height:6px;border-radius:6px;background:var(--line);overflow:hidden;margin-bottom:12px}.cmbar i{display:block;height:100%;background:var(--b);transition:width .4s}
.cmc_{background:var(--soft);border:1px solid var(--line);border-radius:20px;padding:16px;text-align:center;display:grid;gap:8px;animation:cin_ .3s ease}
@keyframes cin_{from{opacity:0;transform:translateY(12px)}}
.cmc_ .nm{font-size:24px;font-weight:900;line-height:1.15}.cmc_ .tel{font-size:28px;font-weight:900;color:var(--b);text-decoration:none;direction:ltr}
.cmc_ .oit{text-align:start;background:var(--bg)}.cmc_ .tt{font-size:22px;font-weight:900}
.cma_{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
.cma_ button{border-radius:16px;border:0;padding:10px 4px;font-weight:900;font-size:14.5px;min-height:66px;display:grid;place-items:center;gap:2px;color:#fff}.cma_ button i{font-style:normal;font-size:20px}
.cma_ .a{background:#0d9488}.cma_ .b{background:#ea580c}.cma_ .c{background:#dc2626}
.cmsk{width:100%;margin-top:8px;background:none;border:1px dashed var(--line);border-radius:12px;padding:9px;font-weight:800;color:var(--mute)}
/* لوح الحالات */
.kbw{grid-column:1/-1;display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;align-items:flex-start}
.kcol{flex:0 0 min(290px,84vw);scroll-snap-align:start;background:var(--soft);border-radius:18px;padding:8px;border-top:4px solid var(--c)}
.kcol h5{margin:4px 6px 8px;font-size:14.5px;display:flex;justify-content:space-between;align-items:center}.kcol h5 em{font-style:normal;background:var(--bg);border-radius:99px;padding:0 9px;font-size:12px}
.kc{background:var(--bg);border-radius:14px;padding:10px;margin-bottom:8px;border:1px solid var(--line);cursor:pointer;font-size:13.5px}
.kc .r1 b{font-size:14.5px}.kc small{display:block;color:var(--mute);font-size:12.5px}.kc .oit{margin-top:6px;font-size:12.5px;padding:5px 8px}
.kc .oa{margin-top:8px;padding-top:8px}.kc .oa button{padding:6px 4px;font-size:12.5px}
.kemp{text-align:center;color:var(--mute);font-size:13px;padding:14px 4px}
/* تعديل سريع */
.pqs{display:grid;gap:8px}
.pq{display:flex;gap:10px;align-items:center;background:var(--bg);border:1px solid var(--line);border-radius:16px;padding:8px 10px}
.pq.off{opacity:.6}.pq .th{width:56px;height:56px;border-radius:12px;flex:none;overflow:hidden;background:var(--line);display:grid;place-items:center;font-size:24px}.pq .th img{width:100%;height:100%;object-fit:cover}.pq .fx{flex:1;min-width:0}
.pq .fx b{font-size:15px}.pq .cl{display:flex;gap:4px;align-items:center;margin-top:4px;flex-wrap:wrap;font-size:12px}
.pq .cl>small{color:var(--mute);min-width:42px;font-weight:700}
.pq .zz{display:flex;gap:3px;flex-wrap:wrap;direction:ltr}.pq .zz span{font-size:11.5px;font-weight:800;border-radius:7px;padding:1px 6px;white-space:nowrap}
.z_0{background:#fee2e2;color:#b91c1c}.z_1{background:#fef3c7;color:#92400e}.z_2{background:#dcfce7;color:#166534}.z_i{background:var(--soft);color:var(--mute)}
.pq .pc{display:grid;gap:6px;justify-items:center;flex:none}
.pq input.pr_{width:84px;margin:0;padding:6px;text-align:center;font-weight:800;border-radius:10px}
.tgl{width:46px;height:26px;border-radius:99px;background:#16a34a;position:relative;border:0;padding:0}.tgl::after{content:"";position:absolute;top:3px;inset-inline-start:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s}.tgl.off{background:#cbd5e1}.tgl.off::after{inset-inline-start:23px}
</style>`);

/* ---------- 1) اليوم ---------- */
const dayKey=d=>{const x=new Date(d);return x.getFullYear()*1e4+(x.getMonth()+1)*100+x.getDate()};
const LIVE=["new","confirming","preparing","shipped","delivered"];
let TD=null;
R.today=async()=>{
 const since=new Date();since.setHours(0,0,0,0);since.setDate(since.getDate()-30);
 const sel="id,order_number,status,total,products_cost,delivery_cost,created_at,tracking_number,ship_state,shipped_to_carrier_at,customer_name,phone,order_items(product_name,color_name,size,quantity)";
 const[a,b,low]=await Promise.all([sb.from("orders").select(sel).gte("created_at",since.toISOString()).order("created_at",{ascending:false}).limit(3000),
  sb.from("orders").select(sel).in("status",["new","confirming","preparing","shipped"]).lt("created_at",since.toISOString()).limit(500),lowStock()]);
 if(a.error)throw a.error;const m=new Map();[...(a.data||[]),...(b.data||[])].forEach(o=>m.set(o.id,o));const O=[...m.values()];TD={O,low:low||[]};
 const now=Date.now(),t0=new Date();t0.setHours(0,0,0,0);const k0=dayKey(t0),k1=dayKey(t0.getTime()-864e5);
 const live=O.filter(o=>LIVE.includes(o.status)),day=k=>live.filter(o=>dayKey(o.created_at)==k);
 const sT=day(k0).reduce((x,o)=>x+o.total,0),sY=day(k1).reduce((x,o)=>x+o.total,0),nT=day(k0).length,nY=day(k1).length;
 const w7=live.filter(o=>now-new Date(o.created_at)<7*864e5),prof=w7.reduce((x,o)=>x+o.total-(o.products_cost||0)-(o.delivery_cost||0),0);
 const d30=O.filter(o=>o.status=="delivered").length,r30=O.filter(o=>o.status=="returned").length,rate=d30+r30?Math.round(d30/(d30+r30)*100):null;
 const pct=(a,b)=>!b?(a?'<span class="up_">جديد</span>':""):`<span class="${a>=b?"up_":"dn_"}">${a>=b?"▲":"▼"} ${Math.abs(Math.round((a-b)/b*100))}% على البارح</span>`;
 const cN=O.filter(o=>o.status=="new").length,cC=O.filter(o=>["confirming","preparing"].includes(o.status)).length,cS=O.filter(bOK).length,cR=O.filter(o=>o.status=="returned"&&now-new Date(o.created_at)<7*864e5).length;
 const todo=[["📞","#dbeafe","عيّط للطلبات الجديدة","ما عيّطتلهمش مازال",cN,"goOrders('new')"],["🔁","#ffedd5","عاود عيّط لـ «ما ردّش»","لم يرد 1 و 2",cC,"goOrders('call')"],["🚚","#ccfbf1","ابعث المؤكدة لشركة التوصيل","زر واحد للكل",cS,"goOrders('all',1)"],["⚠️","#fee2e2","روتور هذا الأسبوع","شوف السلعة رجعت",cR,"goOrders('returned')"]];
 const days=[];for(let i=6;i>=0;i--){const d=new Date(t0.getTime()-i*864e5);days.push([d,day(dayKey(d)).reduce((x,o)=>x+o.total,0)])}const mx=Math.max(1,...days.map(d=>d[1]));
 const al=alertsOf(O,TD.low),h=new Date().getHours(),hi=h<12?"صباح الخير":h<18?"نهارك سعيد":"مساء الخير";
 main(`<div class="thi">${hi} 👋</div><p>${new Date().toLocaleDateString("ar-DZ",{weekday:"long",day:"numeric",month:"long"})} · ${cN+cC+cS} طلب يستنّاك</p>
 <div class="kpi"><div><small>مبيعات اليوم</small><b>${DA(sT)}</b>${pct(sT,sY)}</div><div><small>طلبات اليوم</small><b>${nT}</b>${pct(nT,nY)}</div><div><small>ربح تقريبي (7 أيام)</small><b>${DA(prof)}</b><span style="color:var(--mute)">بلا المصاريف</span></div><div><small>نسبة التسليم (30 يوم)</small><b>${rate==null?"—":rate+"%"}</b><span style="color:var(--mute)">${d30} وصلت · ${r30} روتور</span></div></div>
 <div class="tcols"><div>${cN+cC?`<button class="cmb_" onclick="callMode()">📞 وضع الاتصال — ${cN+cC} طلب</button>`:""}<div class="h4_">✅ لازم تدير</div><div class="todo_">${todo.map(x=>`<button class="${x[4]?"":"zero"}" onclick="${x[5]}"><i style="background:${x[1]}">${x[0]}</i><span>${x[2]}<small>${x[3]}</small></span><em>${x[4]}</em></button>`).join("")}</div>
 <div class="h4_" style="margin-top:16px">📈 مبيعات آخر 7 أيام</div><div class="bars_">${days.map(([d,v])=>`<div title="${DA(v)}"><b>${v?Math.round(v/1000)+"k":""}</b><i style="height:${Math.round(v/mx*95)}px"></i><small>${d.toLocaleDateString("ar-DZ",{weekday:"short"})}</small></div>`).join("")}</div></div>
 <div><div class="h4_">🔔 التنبيهات ${al.length?`(${al.length})`:""}</div>${al.length?`<div class="al_">${al.map(x=>`<div class="${x[0]}"><i>${x[1]}</i><span><b>${esc(x[2])}</b><small>${esc(x[3])}</small></span>${x[4]?`<button onclick="${x[5]}">${x[4]}</button>`:""}</div>`).join("")}</div>`:'<div class="al_"><div class="ag"><i>✅</i><span><b>كلش مليح</b><small>ما كاين حتى تنبيه</small></span></div></div>'}</div></div>`);badges()};

/* ---------- 5) التنبيهات ---------- */
function alertsOf(O,low){const A=[],now=Date.now(),hrs=o=>(now-new Date(o.created_at))/36e5;
 const lw={};(low||[]).forEach(v=>{const n=(v.products||{}).name||"";(lw[n]=lw[n]||[]).push(v)});
 Object.entries(lw).slice(0,4).forEach(([n,vs])=>{const z=vs.filter(v=>v.stock<=0);A.push([z.length?"ar":"ao","📦",`${n}: ${vs.slice(0,3).map(v=>v.color_name+" "+v.size+" ("+v.stock+")").join("، ")}${vs.length>3?" …":""}`,z.length?`${z.length} مقاس كمل`:"المخزون قرب يكمل","زيد","go('stock')"])});
 const late=O.filter(o=>bOK(o)&&hrs(o)>48);if(late.length)A.push(["ao","⏰",`${late.length} طلب مؤكد ما تبعثش`,"عندهم أكثر من 48 ساعة","ابعث","goOrders('all',1)"]);
 const na=O.filter(o=>["confirming","preparing"].includes(o.status)&&hrs(o)>24);if(na.length)A.push(["ay","📵",`${na.length} طلب «ما ردّش» من أكثر من يوم`,"عاود عيّط ولا ألغي","عيّط","callMode()"]);
 const st=O.filter(o=>o.status=="shipped"&&o.ship_state=="sent"&&o.shipped_to_carrier_at&&now-new Date(o.shipped_to_carrier_at)>5*864e5);
 st.slice(0,3).forEach(o=>A.push(["ay","🚚",`طرد #${o.order_number} عند الشركة ${Math.floor((now-new Date(o.shipped_to_carrier_at))/864e5)} أيام`,"ما وصلش — اتصل بالموصّل ولا شوف التتبع","شوف",`goOrders('shipped')`]));
 const rt=O.filter(o=>o.status=="returned"&&now-new Date(o.created_at)<7*864e5);if(rt.length)A.push(["ar","🔁",`${rt.length} روتور هذا الأسبوع`,"تأكد السلعة رجعت مليحة","شوف","goOrders('returned')"]);
 const top={};O.filter(o=>LIVE.includes(o.status)&&now-new Date(o.created_at)<7*864e5).forEach(o=>(o.order_items||[]).forEach(i=>{const k=i.product_name+" "+(i.color_name||"");top[k]=(top[k]||0)+i.quantity}));
 const tb=Object.entries(top).sort((a,b)=>b[1]-a[1])[0];if(tb&&tb[1]>1)A.push(["ag","🎉",`الأكثر مبيعًا هذا الأسبوع: ${tb[0]}`,`${tb[1]} قطعة`,"",""]);
 return A}

/* ---------- 2) وضع الاتصال ---------- */
let CM=null;
const callMode=guard(async()=>{const{data,error}=await sb.from("orders").select("*,order_items(*)").in("status",["new","confirming","preparing"]).order("created_at",{ascending:true}).limit(300);if(error)throw error;
 if(!data.length)return toast("ما كاين حتى طلب يستنّى الاتصال ✅");await Promise.all([loadVImg(data),loadPS(data)]);
 CM={l:data,i:0,r:[0,0,0,0]};$("md").classList.add("cmode");cmDraw()});
function cmDraw(){const n=CM.l.length;setTimeout(()=>$("md").classList.add("cmode"));
 if(CM.i>=n){openM(`<div style="text-align:center;padding:30px 6px"><div style="font-size:48px">🎉</div><h3>كملت كل الطلبات!</h3><p>✅ ${CM.r[0]} مؤكدة · 📵 ${CM.r[1]} ما ردّوش · ✖ ${CM.r[2]} ملغاة · ⏭ ${CM.r[3]} تخطيت</p><button class="bt" style="width:100%" onclick="cmEnd()">رجوع</button></div>`);return}
 const o=CM.l[CM.i],w=WM[o.wilaya_code]||{},ph=String(o.phone).replace(/\D/g,"").replace(/^0/,"213"),ago=Math.round((Date.now()-new Date(o.created_at))/36e5);
 openM(`<h3 style="margin-bottom:4px">📞 وضع الاتصال</h3><div class="cmp_"><span>طلب ${CM.i+1} من ${n}</span><span>✅ ${CM.r[0]} · 📵 ${CM.r[1]} · ✖ ${CM.r[2]}</span></div><div class="cmbar"><i style="width:${CM.i/n*100}%"></i></div>
 <div class="cmc_"><div><span class="pill s-${o.status}">${ST[o.status]}</span> <span class="mu" style="font-size:12.5px">#${o.order_number} · منذ ${ago<24?ago+" ساعة":Math.round(ago/24)+" يوم"}</span></div>
 <div class="nm">${esc(o.customer_name)}</div><a class="tel" href="tel:${esc(o.phone)}">${esc(o.phone)}</a>${o.phone2?`<a class="mu" dir="ltr" href="tel:${esc(o.phone2)}" style="font-weight:800">${esc(o.phone2)}</a>`:""}
 <div class="mu">📍 ${esc(w.name_ar||"")} — ${esc(o.commune)} · ${o.delivery_type=="desk"?"🏢 مكتب":"🏠 منزل"}</div>
 <div class="oit">${oItems(o)}</div><div class="tt">${DA(o.total)}</div>${psBadges(o)}${o.customer_note?`<div class="warn" style="margin:0">📝 ${esc(o.customer_note)}</div>`:""}
 <div class="r1" style="gap:8px"><a class="bt" style="flex:2;text-decoration:none;background:#16a34a;font-size:17px" href="tel:${esc(o.phone)}">📞 اتصال</a><a class="bt g" style="flex:1;text-decoration:none" href="https://wa.me/${ph}" target="_blank" rel="noopener">💬</a></div></div>
 <div class="cma_"><button class="a" onclick="cmSet('shipped',0)"><i>✅</i>مؤكدة</button><button class="b" onclick="cmSet(NOANS['${o.status}']||null,1)"><i>📵</i>ما ردّش</button><button class="c" onclick="cmSet('store_cancelled',2)"><i>✖</i>إلغاء</button></div>
 <button class="cmsk" onclick="CM.r[3]++;CM.i++;cmDraw()">⏭ تخطي (نعيّطلو من بعد)</button>`)}
const cmSet=guard(async(s,k)=>{const o=CM.l[CM.i];if(s=="store_cancelled"&&!confirm("إلغاء الطلب #"+o.order_number+"؟ المخزون يرجع وحدو."))return;
 if(s&&s!=o.status){const{error}=await sb.from("orders").update({status:s}).eq("id",o.id);if(error)throw error}
 CM.r[k]++;CM.i++;cmDraw()});
function cmEnd(){closeM()}

/* ---------- 3) لوح الحالات ---------- */
function boardList(){const q=OF.q.trim().toLowerCase(),qd=q.replace(/\D/g,"");
 const L=ORD.filter(o=>oInDate(o)&&(!q||(o.customer_name+" "+o.commune+" "+o.order_number).toLowerCase().includes(q)||(qd.length>=3&&String(o.phone).replace(/\D/g,"").includes(qd))));
 const C=[["🆕 جديد","#2563eb",o=>o.status=="new"],["📵 ما ردّش","#ea580c",o=>["confirming","preparing"].includes(o.status)],["✅ مؤكدة (للشحن)","#0d9488",o=>o.status=="shipped"&&!(o.tracking_number&&o.ship_state=="sent")],["🚚 في الطريق","#7c3aed",o=>o.status=="shipped"&&o.tracking_number&&o.ship_state=="sent"],["📦 وصلت","#16a34a",o=>o.status=="delivered"]];
 $("ol").innerHTML=`<div class="kbw">${C.map(c=>{const l=L.filter(c[2]);return`<div class="kcol" style="--c:${c[1]}"><h5>${c[0]}<em>${l.length}</em></h5>${l.slice(0,60).map(o=>`<div class="kc" onclick="ordM(${o.id})"><div class="r1"><b>#${o.order_number} · ${esc(o.customer_name)}</b><b style="white-space:nowrap">${DA(o.total)}</b></div><small>📍 ${esc((WM[o.wilaya_code]||{}).name_ar||"")} — ${esc(o.commune)} · ${new Date(o.created_at).toLocaleDateString("fr-FR")}</small><div class="oit">${oItems(o)}</div>${psBadges(o)}${oActs(o)}</div>`).join("")||'<div class="kemp">فارغ</div>'}${l.length>60?`<div class="kemp">+${l.length-60} أخرى — استعمل البحث</div>`:""}</div>`}).join("")}</div>
 <p class="mu" style="grid-column:1/-1;font-size:12.5px">الملغاة والروتور ما يبانوش في اللوح — شوفهم في «☰ قائمة».</p>`}

/* ---------- 6) تعديل سريع للسلعة ---------- */
const pqTog=()=>`<div class="oseg" style="margin-bottom:10px;width:max-content"><button class="${PQ?"":"on"}" onclick="PQ=false;R.products()">📋 القائمة</button><button class="${PQ?"on":""}" onclick="PQ=true;R.products()">⚡ تعديل سريع</button></div>`;
function pqLow(p){return p.track_stock&&p.product_variants.some(v=>v.stock<=v.low_stock_alert)}
function pqDraw(){const L=PRODS.filter(p=>PQF=="all"||(PQF=="low"?pqLow(p):!p.is_active));
 main(`${pqTog()}<div class="chips">${[["all","الكل",PRODS.length],["low","⚠️ مخزون قليل",PRODS.filter(pqLow).length],["off","مخفي",PRODS.filter(p=>!p.is_active).length]].map(([k,n,c])=>`<button class="${PQF==k?"on":""}" onclick="PQF='${k}';pqDraw()">${n} (${c})</button>`).join("")}</div>
 <p class="mu" style="font-size:12.5px;margin:0 2px 8px">اكتب السعر الجديد ويتحفظ وحدو. المقاسات: <b style="color:#b91c1c">أحمر</b> كمل · <b style="color:#92400e">برتقالي</b> قليل · <b style="color:#166534">أخضر</b> كاين.</p>
 <div class="pqs">${L.map(p=>{const img=(p.landing_on&&p.landing&&p.landing.cover)?{url:p.landing.cover}:p.product_images.slice().sort((a,b)=>a.position-b.position)[0];
  const g={};p.product_variants.forEach(v=>{const k=(v.part||0)+"|"+v.color_name;(g[k]=g[k]||[]).push(v)});
  const rows=Object.values(g).map(vs=>`<div class="cl"><small>${esc(vs[0].color_name)}</small><span class="zz">${vs.sort((a,b)=>so(a.size)-so(b.size)).map(v=>p.track_stock?`<span class="z_${v.stock<=0?0:v.stock<=v.low_stock_alert?1:2}">${esc(v.size)}·${v.stock}</span>`:`<span class="z_i">${esc(v.size)}</span>`).join("")}</span></div>`).join("");
  return`<div class="pq ${p.is_active?"":"off"}"><span class="th">${img?`<img src="${esc(img.url)}" alt="">`:"👕"}</span><div class="fx"><b>${esc(p.name)}</b>${p.track_stock?"":' <small class="mu">∞ غير محدود</small>'}${rows}</div>
  <div class="pc"><input class="pr_" type="number" inputmode="numeric" value="${p.sale_price}" aria-label="السعر" onchange="pqPrice(${p.id},this)"><button class="tgl ${p.is_active?"":"off"}" title="${p.is_active?"ظاهر":"مخفي"}" onclick="pqVis(${p.id})"></button></div></div>`}).join("")||'<p class="mu" style="text-align:center;padding:24px">ما كاين والو هنا</p>'}</div>`)}
const pqPrice=guard(async(id,el)=>{const v=Math.round(+el.value);if(!(v>0)){toast("السعر غير صحيح");return}const{error}=await sb.from("products").update({sale_price:v}).eq("id",id);if(error)throw error;const p=PRODS.find(x=>x.id==id);if(p)p.sale_price=v;toast("✓ السعر تحفظ: "+v.toLocaleString("fr-FR")+" دج")});
const pqVis=guard(async id=>{const p=PRODS.find(x=>x.id==id);const v=!p.is_active;const{error}=await sb.from("products").update({is_active:v}).eq("id",id);if(error)throw error;p.is_active=v;toast(v?"✓ المنتج ظاهر":"✓ المنتج مخفي");pqDraw()});

/* ---------- 🎟️ أكواد البرومو ---------- */
let PROMOS=[],PPL=[];
const prSt=p=>{const n=Date.now();return !p.is_active?["⏸ موقّف","#6b7280"]:n<new Date(p.starts_at)?["🕒 مجدول","#d97706"]:n>=new Date(p.ends_at)?["⌛ انتهى","#dc2626"]:p.max_uses&&p.used>=p.max_uses?["🔒 كمل العدد","#7c3aed"]:["✅ نشط","#16a34a"]};
const fdt=d=>new Date(d).toLocaleString("fr-FR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
R.promo=async()=>{
 const[a,b,dr,pl]=await Promise.all([sb.from("promo_codes").select("*").order("created_at",{ascending:false}),sb.from("orders").select("promo_code,discount,status").not("promo_code","is",null).limit(5000),sb.from("promo_draws").select("promo_id,percent,order_id").limit(20000),sb.from("products").select("id,name,is_active,landing,landing_on,product_images(url,position)").order("name")]);
 PPL=(pl&&pl.data)||[];const pnm=id=>(PPL.find(x=>x.id==id)||{}).name||("#"+id);
 const DR={};((dr&&dr.data)||[]).forEach(x=>{const k=x.promo_id;DR[k]=DR[k]||{n:0,s:0,o:0,b:{}};DR[k].n++;DR[k].s+=x.percent;if(x.order_id)DR[k].o++;DR[k].b[x.percent]=(DR[k].b[x.percent]||0)+1});
 if(a.error)throw new Error(/promo_codes|relation|schema/i.test(a.error.message)?"شغّل ملف hmzone16_promo.sql في Supabase أولًا":a.error.message);
 PROMOS=a.data||[];const S={};(b.data||[]).forEach(o=>{const k=String(o.promo_code).toUpperCase();S[k]=S[k]||{n:0,d:0};if(!["cancelled","store_cancelled"].includes(o.status)){S[k].n++;S[k].d+=o.discount||0}});
 main(`<div class="r1" style="margin-bottom:8px"><b class="fx" style="font-size:18px">🎟️ أكواد البرومو</b><button class="bt" onclick="promoM()">+ كود جديد</button></div>
 <p class="mu" style="font-size:13px;margin:0 0 12px">الزبون يكتب الكود في خانة «كود البرومو» كي يطلب، والنسبة تنقص من <b>سعر المنتجات</b> (التوصيل ما يتمسّش). الكود يخدم غير بين وقت البداية والنهاية.</p>
 ${PROMOS.length?`<div class="prl">${PROMOS.map(p=>{const[t,c]=prSt(p),u=S[p.code.toUpperCase()]||{n:0,d:0};return`<div class="prc" style="--c:${c}">
  <div class="r1"><b class="pcode" dir="ltr">${esc(p.code)}</b><span class="ppct" dir="ltr">${p.mode=="random"?`🎲 ${p.min_pct}%–${p.max_pct}%`:`-${p.percent}%`}</span>${p.show_timer?'<span title="العدّاد ظاهر في الواجهة">⏳</span>':""}<span class="pill" style="background:${c}1f;color:${c};margin-inline-start:auto">${t}</span></div>
  <div class="pdt">🟢 من <b dir="ltr">${fdt(p.starts_at)}</b><br>🔴 إلى <b dir="ltr">${fdt(p.ends_at)}</b><br>🛍️ ${p.product_ids&&p.product_ids.length?`على: <b>${esc(p.product_ids.map(pnm).join("، "))}</b>`:"<b>كل المنتجات</b>"}</div>
  <div class="pst"><span>استعمل <b>${p.used}</b>${p.max_uses?` / ${p.max_uses}`:" / ∞"}</span><span>طلبات <b>${u.n}</b></span><span>مجموع التخفيض <b>${DA(u.d)}</b></span></div>
  ${p.mode=="random"&&DR[p.id]?(()=>{const d=DR[p.id],mx=Math.max(...Object.values(d.b));return`<div class="pst"><span>🎲 قرعات <b>${d.n}</b></span><span>طلبوا <b>${d.o}</b></span><span>المعدّل <b>${(d.s/d.n).toFixed(1)}%</b></span></div><div class="pdist" dir="ltr">${Array.from({length:p.max_pct-p.min_pct+1},(_,i)=>p.min_pct+i).map(v=>`<i title="${v}%: ${d.b[v]||0}" style="height:${Math.round((d.b[v]||0)/mx*100)}%"></i>`).join("")}</div>`})():""}
  <div class="oa" style="margin-top:8px"><button onclick="promoM(${p.id})">✏️ تعديل</button><button onclick="promoTog(${p.id})">${p.is_active?"⏸ توقيف":"▶ تشغيل"}</button><button onclick="promoCopy('${esc(p.code)}')">📋 نسخ</button><button class="cx_" onclick="promoDel(${p.id})">🗑️</button></div></div>`}).join("")}</div>`:`<div class="oemp"><b>🎟️</b>ما كاين حتى كود. اضغط «+ كود جديد».</div>`}`)};
if(!document.getElementById("pcss"))document.head.insertAdjacentHTML("beforeend",`<style id="pcss">
.prl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:10px}
.prc{position:relative;background:var(--bg);border:1px solid var(--line);border-radius:18px;padding:12px;overflow:hidden}.prc::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;width:5px;background:var(--c)}
.pcode{font-size:20px;letter-spacing:1.5px;font-weight:900;background:var(--soft);border:1.5px dashed var(--line);border-radius:10px;padding:2px 10px}
.ppct{font-size:18px;font-weight:900;color:#16a34a}
.pdt{font-size:13px;color:var(--mute);margin-top:8px;line-height:1.7}.pdt b{color:var(--ink)}
.pst{display:flex;gap:10px;flex-wrap:wrap;font-size:12.5px;color:var(--mute);margin-top:6px}.pst b{color:var(--ink)}
.pdist{display:flex;align-items:flex-end;gap:2px;height:34px;margin-top:6px;background:var(--soft);border-radius:8px;padding:3px}.pdist i{flex:1;background:var(--b);border-radius:2px 2px 0 0;min-height:1px}
.ppk{display:grid;gap:6px;max-height:300px;overflow:auto;padding:2px}.ppk button{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);text-align:start;font-weight:800;font-size:14px}.ppk button.on{border-color:var(--b);background:rgba(30,144,255,.08)}.ppk img,.ppk i{width:40px;height:40px;border-radius:9px;object-fit:cover;flex:none;background:var(--soft);display:grid;place-items:center;font-style:normal}.ppk span{flex:1}.ppk b{width:24px;height:24px;border-radius:7px;border:2px solid var(--line);display:grid;place-items:center;color:#fff;flex:none}.ppk button.on b{background:var(--b);border-color:var(--b)}
.qk{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}.qk button{padding:6px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--soft);font-weight:800;font-size:13px}.qk button.on{background:var(--b);color:#fff;border-color:var(--b)}
</style>`);
let PF=null;
function promoM(id){const p=PROMOS.find(x=>x.id==id),now=new Date(),wk=new Date(Date.now()+7*864e5);
 PF=p?{id:p.id,code:p.code,pct:p.percent,st:isoLocal(p.starts_at),en:isoLocal(p.ends_at),max:p.max_uses||"",on:p.is_active,pids:(p.product_ids||[]).map(Number),pq:"",mode:p.mode||"fixed",min:p.min_pct||2,mx:p.max_pct||30,rare:p.rare_big!==false,tm:!!p.show_timer,ti:p.title||""}:{code:"",pct:10,st:isoLocal(now.toISOString()),en:isoLocal(wk.toISOString()),max:"",on:true,pids:[],pq:"",mode:"random",min:2,mx:30,rare:true,tm:true,ti:""};pfDraw()}
function pfDraw(){const f=PF;openM(`<h3>${f.id?"تعديل الكود":"كود برومو جديد"}</h3>
 <label class="fl">الكود (حروف لاتينية وأرقام، مثال: HM10)<input id="pfc" dir="ltr" maxlength="20" value="${esc(f.code)}" style="text-transform:uppercase;font-weight:900;letter-spacing:1.5px" oninput="PF.code=this.value.toUpperCase().replace(/[^A-Z0-9_-]/g,'');this.value=PF.code"></label>
 <div class="oseg" style="margin:4px 0 10px;width:100%"><button style="flex:1" class="${f.mode=="random"?"on":""}" onclick="PF.mode='random';pfDraw()">🎲 عشوائي</button><button style="flex:1" class="${f.mode!="random"?"on":""}" onclick="PF.mode='fixed';pfDraw()">🎯 نسبة ثابتة</button></div>
 ${f.mode=="random"?`<p class="mu" style="font-size:12.5px;margin:-4px 0 8px">كل زبون يطيحلو تخفيض عشوائي بين النسبتين. القرعة تتدار في الخادم، وتتربط بالهاتف وبرقم الزبون: ما يقدرش يعاود يجرّب، ولا يستعمل الكود أكثر من مرة بنفس الرقم.</p>
 <div class="g3"><label class="fl">أقل نسبة (%)<input type="number" inputmode="numeric" min="1" max="90" value="${f.min}" oninput="PF.min=+this.value"></label><label class="fl">أكثر نسبة (%)<input type="number" inputmode="numeric" min="1" max="90" value="${f.mx}" oninput="PF.mx=+this.value"></label></div>
 <label class="ck"><input type="checkbox" ${f.rare?"checked":""} onchange="PF.rare=this.checked"> الخصومات الكبيرة نادرة (أغلب الزبائن يطيحلهم بين ${f.min}% و${Math.round(f.min+(f.mx-f.min)*.35)}%)</label>`:
 `<label class="fl">نسبة التخفيض (%)<input type="number" inputmode="numeric" min="1" max="90" value="${f.pct}" oninput="PF.pct=+this.value"></label>
 <div class="qk">${[5,10,15,20,25,30].map(v=>`<button class="${f.pct==v?"on":""}" onclick="PF.pct=${v};pfDraw()">${v}%</button>`).join("")}</div>`}
 <h4 style="margin:14px 0 6px">🛍️ المنتجات اللي فيها البرومو</h4>
 <div class="oseg" style="width:100%;margin-bottom:8px"><button style="flex:1" class="${f.pids.length?"":"on"}" onclick="PF.pids=[];PF.pick=false;pfDraw()">كل المنتجات</button><button style="flex:1" class="${f.pids.length||f.pick?"on":""}" onclick="PF.pick=true;pfDraw()">نختار المنتجات</button></div>
 ${f.pids.length||f.pick?`<input placeholder="🔍 بحث على منتج…" value="${esc(f.pq)}" oninput="PF.pq=this.value;pfList()" style="margin-bottom:6px"><div id="pfl" class="ppk"></div><p class="mu" style="font-size:12.5px;margin:4px 0 0" id="pfn"></p>`:'<p class="mu" style="font-size:12.5px;margin:0">الكود يخدم على كل المنتجات اللي في المتجر.</p>'}
 <label class="fl">🟢 يبدا من<input type="datetime-local" value="${esc(f.st)}" oninput="PF.st=this.value"></label>
 <label class="fl">🔴 يخلص في<input type="datetime-local" value="${esc(f.en)}" oninput="PF.en=this.value"></label>
 <div class="qk"><span class="mu" style="font-size:13px;align-self:center">المدة:</span>${[["24 ساعة",1],["3 أيام",3],["أسبوع",7],["شهر",30]].map(([n,d])=>`<button onclick="pfDur(${d})">${n}</button>`).join("")}</div>
 <label class="fl">أقصى عدد استعمالات (فارغ = بلا حد)<input type="number" inputmode="numeric" min="1" value="${esc(f.max)}" placeholder="∞" oninput="PF.max=this.value"></label>
 <label class="ck"><input type="checkbox" ${f.tm?"checked":""} onchange="PF.tm=this.checked"> ⏳ عرض العدّاد في واجهة المتجر (قبل ما يبدا، ومن بعد حتى يخلص)</label>
 <label class="fl">جملة تحت العدّاد (اختياري)<input value="${esc(f.ti)}" maxlength="80" placeholder="مثال: الكود في الستوري تاع انستغرام 👀" oninput="PF.ti=this.value"></label>
 <label class="ck"><input type="checkbox" ${f.on?"checked":""} onchange="PF.on=this.checked"> مفعّل</label>
 <button class="bt" id="pfs" style="width:100%;margin-top:10px" onclick="promoSave()">💾 حفظ</button>`);pfList()}
function pfList(){const el=$("pfl");if(!el)return;const q=String(PF.pq||"").trim().toLowerCase(),L=PPL.filter(p=>!q||String(p.name).toLowerCase().includes(q));
 el.innerHTML=L.map(p=>{const on=PF.pids.includes(p.id),im=(p.landing_on&&p.landing&&p.landing.cover)?p.landing.cover:((p.product_images||[]).slice().sort((a,b)=>a.position-b.position)[0]||{}).url;
  return`<button type="button" class="${on?"on":""}" onclick="pfTog(${p.id})">${im?`<img src="${esc(im)}" alt="">`:"<i>👕</i>"}<span>${esc(p.name)}${p.is_active?"":" <small>(مخفي)</small>"}</span><b>${on?"✓":""}</b></button>`}).join("")||'<p class="mu">ما كاين حتى منتج</p>';
 const n=$("pfn");if(n)n.textContent=PF.pids.length?`محددين: ${PF.pids.length} منتج — التخفيض ينقص غير من سعر هذو.`:"اختار منتج واحد على الأقل."}
function pfTog(id){const i=PF.pids.indexOf(id);i<0?PF.pids.push(id):PF.pids.splice(i,1);pfList()}
function pfDur(d){const s=new Date(PF.st||Date.now());PF.en=isoLocal(new Date(s.getTime()+d*864e5).toISOString());pfDraw()}
const promoSave=guard(async()=>{const f=PF,code=String(f.code||"").trim().toUpperCase();
 if(!/^[A-Z0-9_-]{3,20}$/.test(code))return toast("الكود: من 3 لـ 20 حرف لاتيني ولا رقم");
 const rnd=f.mode=="random";
 if(rnd){if(!(f.min>=1&&f.mx<=90&&f.min<=f.mx))return toast("النسب لازم تكون بين 1 و 90، والأقل ≤ الأكثر")}else if(!(f.pct>=1&&f.pct<=90))return toast("النسبة لازم تكون بين 1 و 90");
 const st=new Date(f.st),en=new Date(f.en);if(isNaN(st)||isNaN(en))return toast("حدد وقت البداية والنهاية");if(en<=st)return toast("وقت النهاية لازم يكون بعد البداية");
 const max=f.max===""||f.max==null?null:Math.round(+f.max);if(max!==null&&!(max>0))return toast("عدد الاستعمالات غير صحيح");
 if(f.pick&&!f.pids.length)return toast("اختار منتج واحد على الأقل، ولا اختار «كل المنتجات»");
 const row={product_ids:f.pids.length?f.pids.slice():null,code,percent:Math.round(rnd?f.mx:f.pct),starts_at:st.toISOString(),ends_at:en.toISOString(),max_uses:max,is_active:!!f.on,mode:rnd?"random":"fixed",min_pct:Math.round(rnd?f.min:2),max_pct:Math.round(rnd?f.mx:30),rare_big:!!f.rare,show_timer:!!f.tm,title:String(f.ti||"").trim()||null};
 const r=f.id?await sb.from("promo_codes").update(row).eq("id",f.id):await sb.from("promo_codes").insert(row);
 if(r.error)throw new Error(r.error.code=="23505"?"هذا الكود موجود من قبل":/product_ids/i.test(r.error.message)?"شغّل ملف hmzone16_promo_products.sql في Supabase أولًا":/mode|min_pct|show_timer|column/i.test(r.error.message)?"شغّل ملف hmzone16_promo_random.sql في Supabase أولًا":r.error.message);
 toast("تم حفظ الكود ✅");closeM();R.promo()});
const promoTog=guard(async id=>{const p=PROMOS.find(x=>x.id==id);const r=await sb.from("promo_codes").update({is_active:!p.is_active}).eq("id",id);if(r.error)throw r.error;toast(p.is_active?"⏸ الكود توقف":"▶ الكود يخدم");R.promo()});
const promoDel=guard(async id=>{const p=PROMOS.find(x=>x.id==id);if(!confirm("حذف الكود "+p.code+"؟ الطلبات القديمة تبقى كيما هي."))return;const r=await sb.from("promo_codes").delete().eq("id",id);if(r.error)throw r.error;toast("تم الحذف");R.promo()});
function promoCopy(c){try{navigator.clipboard.writeText(c);toast("📋 تم نسخ "+c)}catch(e){toast(c)}}
boot();
