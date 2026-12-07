/* CHOY MAZZA — логика: каталог, корзина, конструктор, отзывы */
var FL=[
{id:"mango",n:"Манго маракуйя",c1:"#FFD23F",c2:"#F28C28",glow:"#FFD23F",p:21000,cat:"trop",st:"Хит продаж",ing:["Манго","Маракуйя","Сахар"],deco:"",sw:5,so:2,sp:1,d:"Солнечный тропический вкус с кислинкой маракуйи."},
{id:"sea",n:"Облепиховый чай",c1:"#FFB347",c2:"#E4660F",glow:"#FFA23A",p:23000,cat:"cit",st:"Для иммунитета",ing:["Облепиха","Мёд","Имбирь"],deco:"Украшена мятой и облепихой",sw:3,so:4,sp:3,d:"Янтарный, согревающий, с пряной ноткой имбиря."},
{id:"rasp",n:"Малиновый чай",c1:"#FF6F8B",c2:"#B8293D",glow:"#FF6F8B",p:20000,cat:"berry",st:"Хит",ing:["Малина","Сахар"],deco:"Украшено брусникой и жимолостью",sw:4,so:3,sp:1,d:"Рубиновый, ягодный, как варенье из свежей малины."},
{id:"lemon",n:"Лимонный чай",c1:"#C9E265",c2:"#6B9A2B",glow:"#C9E265",p:18000,cat:"surp",st:"+ ан чан в подарок",ing:["Лимон","Лайм","Сахар"],deco:"Украшено лаймом",bonus:"Дополнительно в пакетике — ан чан чай (магия цвета!)",sw:3,so:5,sp:1,d:"Бодрящий цитрус, а пакетик ан чан меняет цвет напитка."}];
var TABS=[["all","Все вкусы"],["trop","Тропические и сладкие"],["cit","Цитрус и иммунитет"],["berry","Ягодные"],["surp","С сюрпризом внутри"]];
var FREE=80000,FEE=15000,cart={},tab="all",boxN=4,slots=[],promo=0,view="cart";
var T={ru:{nav1:"Вкусы",nav2:"Собрать набор",nav3:"Как заваривать",nav4:"Отзывы",nav5:"Опт",badge:"100% натуральные фрукты и ягоды • Готово за 2 минуты",sub:"Спелое манго, ягоды, облепиха, мёд и пряности в порциях по 80 мл. Без ароматизаторов и химии — только живой вкус.",cta1:"Выбрать вкусы",cta2:"Собрать дегустационный сет",trust:"Доставка по Ташкенту за 60 минут • Свежая партия каждый день",cat:"Выберите свой вкус",brew:"Магия за 2 минуты",rev:"Отзывы"},
uz:{nav1:"Ta’mlar",nav2:"To‘plam yig‘ish",nav3:"Qanday damlash",nav4:"Sharhlar",nav5:"Ulgurji",badge:"100% tabiiy meva va rezavorlar • 2 daqiqada tayyor",sub:"Pishgan mango, rezavorlar, shirin kunjut va ziravorlar 80 ml porsiyalarda. Aromatizatorlarsiz — faqat jonli ta’m.",cta1:"Ta’mni tanlash",cta2:"Degustatsiya to‘plamini yig‘ish",trust:"Toshkent bo‘ylab 60 daqiqada yetkazish • Har kuni yangi partiya",cat:"O‘z ta’mingizni tanlang",brew:"2 daqiqalik sehr",rev:"Sharhlar"}};
var $=function(s){return document.querySelector(s)};
function fmt(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" сум"}
function byId(id){return FL.filter(function(f){return f.id===id})[0]}
function sum(){var s=0;for(var k in cart)s+=byId(k).p*cart[k];return s}
function cnt(){var s=0;for(var k in cart)s+=cart[k];return s}
function bump(){["#hcart","#mcart"].forEach(function(s){var e=$(s);e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")})}
function add(id,d){var b=cnt();cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];upd();if(cnt()>b)bump()}
function upd(){renderGrid();renderCart();var t=cnt()?"Корзина • "+cnt()+" шт — "+fmt(sum()):"Корзина";$("#hcart").textContent=t;$("#mcart").textContent=t}
function renderTabs(){$("#tabs").innerHTML=TABS.map(function(t){return '<button class="tab'+(t[0]===tab?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>'}).join("")}
function buyHtml(f){var q=cart[f.id]||0;return q?'<span class="step"><button data-m="'+f.id+'" aria-label="Меньше">−</button><b>'+q+'</b><button data-a="'+f.id+'" aria-label="Больше">+</button></span>':'<button class="btn" data-a="'+f.id+'">Добавить в заказ</button>'}
var ani=true;function renderGrid(){setTimeout(function(){ani=false},50);$("#grid").innerHTML=FL.filter(function(f){return tab==="all"||f.cat===tab}).map(function(f,i){var pc=ani?' pop':'';return '<article class="card fcard'+pc+'" style="--i:'+i+';--c1:'+f.c1+';--c2:'+f.c2+';--glow:'+f.glow+'"><div class="fstage"><span class="sticker">'+f.st+'</span><i class="bub b1"></i><i class="bub b2"></i><i class="bub b3"></i><i class="leaf" style="left:14%;top:16%"></i><div class="jar"></div></div><h3>'+f.n+'</h3><div class="ings">'+f.ing.map(function(x){return '<span>'+x+'</span>'}).join("")+'</div>'+(f.deco?'<div class="tag deco">'+f.deco+'</div>':'')+(f.bonus?'<div class="bonus">'+f.bonus+'</div>':'')+'<div class="tag">80 мл — на чайник 400–500 мл</div><div class="buy"><span class="price">'+fmt(f.p)+'</span>'+buyHtml(f)+'</div><button class="link" data-info="'+f.id+'">Подробнее о вкусе</button></article>'}).join("")}
function meter(v){var s="";for(var i=1;i<=5;i++)s+='<i class="'+(i<=v?"f":"")+'"></i>';return '<div class="meter">'+s+'</div>'}
function openInfo(id){var f=byId(id);$("#modal").innerHTML='<div class="dh"><h2 style="margin:0;font-size:28px">'+f.n+'</h2><button class="x" data-close aria-label="Закрыть">✕</button></div><p class="tag">'+f.d+'</p>Сладость'+meter(f.sw)+'Кислинка'+meter(f.so)+'Пряность'+meter(f.sp)+'<p class="tag">Горячий чай: залейте водой 85–95 °C. Айс-ти: добавьте лёд и охладите.</p><button class="btn" style="width:100%;min-height:52px" data-a="'+f.id+'" data-close>Добавить за '+fmt(f.p)+'</button>';$("#modal").classList.add("on");$("#shade").classList.add("on")}
function renderBox(){var full=slots.length>=boxN;$("#slots").innerHTML="";var h="";for(var i=0;i<boxN;i++){var f=slots[i]?byId(slots[i]):null;h+='<button class="slot'+(f?' f':'')+'" '+(f?'style="--c1:'+f.c1+';--c2:'+f.c2+'" data-rm="'+i+'" aria-label="Убрать"':'disabled')+'>'+(f?f.n.split(" ")[0]:"+")+'</button>'}$("#slots").innerHTML=h;$("#bbar").style.width=Math.min(100,slots.length/boxN*100)+"%";var left=boxN-slots.length;$("#bmsg").textContent=left>0?"Добавьте ещё "+left+" "+(left===1?"вкус":"вкуса")+(boxN===4?" — крафтовая коробка в подарок":" — доставка бесплатно"):"Коробка собрана: "+(boxN===4?"крафтовая коробка бесплатно":"доставка бесплатно");$("#bgo").disabled=!full;$("#bgo").style.opacity=full?1:.5;$("#bchips").innerHTML=FL.map(function(f){return '<button class="chip" data-bx="'+f.id+'" '+(full?'disabled style="opacity:.5"':'')+'>+ '+f.n+'</button>'}).join("")}
function delivery(){var s=sum();var fd=$("#fdel");var pick=fd&&fd.value==="pick";return(pick||s>=FREE||!s)?0:FEE}
function renderCart(){var el=$("#dbody");if(view==="thanks")return;var n=cnt();if(!n){el.innerHTML='<p class="tag">Корзина пуста. Выберите вкусы в каталоге.</p><button class="btn" data-close>К вкусам</button>';return}
var keep=el.querySelector("form")?true:false;var h="";for(var k in cart){var f=byId(k);h+='<div class="line" style="--c1:'+f.c1+';--c2:'+f.c2+'"><div class="th"></div><div class="t"><b>'+f.n+'</b><div class="tag">80 мл • '+fmt(f.p)+'</div></div><span class="step"><button data-m="'+k+'" aria-label="Меньше">−</button><b>'+cart[k]+'</b><button data-a="'+k+'" aria-label="Больше">+</button></span></div>'}
if(!cart.lemon)h+='<div class="up"><div style="flex:1">Попробуйте лимонный чай с пакетиком ан чан внутри — 18 000 сум</div><button class="btn sm" data-a="lemon">+ Добавить</button></div>';
var s=sum(),rest=FREE-s;h+=rest>0?'<div class="tag">Добавьте ещё на '+fmt(rest)+' — и доставка бесплатно</div>':'<div class="tag" style="color:var(--green);font-weight:700">Доставка бесплатно!</div>';h+='<div class="bar" style="background:var(--line);margin:0"><i style="width:'+Math.min(100,s/FREE*100)+'%"></i></div>';
h+='<form id="chk" class="form"><div class="row" style="flex-wrap:nowrap"><input id="fpromo" placeholder="Промокод" aria-label="Промокод"><button type="button" class="btn ghost sm" id="apromo">OK</button></div><div class="err" id="perr"></div><input id="fname" required placeholder="Имя" aria-label="Имя"><input id="fphone" required placeholder="+998 (__) ___-__-__" inputmode="tel" aria-label="Телефон"><select id="fdel" aria-label="Получение"><option value="cour">Доставка курьером</option><option value="pick">Самовывоз</option></select><input id="faddr" placeholder="Адрес доставки" aria-label="Адрес"><select id="fpay" aria-label="Оплата"><option>Наличными курьеру</option><option>Payme</option><option>Click</option><option>Перевод на карту</option></select><input id="fcom" placeholder="Комментарий к заказу" aria-label="Комментарий"><div class="tot"><span>Товары</span><span>'+fmt(s)+'</span></div>'+(promo?'<div class="tot"><span>Скидка '+promo+'%</span><span>− '+fmt(Math.round(s*promo/100))+'</span></div>':'')+'<div class="tot"><span>Доставка</span><span id="dfee"></span></div><div class="tot"><b>Итого</b><b class="serif" style="font-size:24px" id="dsum"></b></div><button class="btn" style="min-height:52px;font-size:16px">Оформить заказ</button><a class="btn ghost" id="tg" style="min-height:48px;display:flex;align-items:center;justify-content:center;text-decoration:none" target="_blank" rel="noopener">Оформить через Telegram</a></form>';
var saved=keep?snap():null;el.innerHTML=h;if(saved)restore(saved);money()}
function snap(){var o={};["fpromo","fname","fphone","fdel","faddr","fpay","fcom"].forEach(function(i){var e=document.getElementById(i);if(e)o[i]=e.value});return o}
function restore(o){for(var i in o){var e=document.getElementById(i);if(e)e.value=o[i]}}
function total(){var s=sum();return s-Math.round(s*promo/100)+delivery()}
function money(){var d=delivery();$("#dfee").textContent=d?fmt(d):"бесплатно";$("#dsum").textContent=fmt(total());var lines=Object.keys(cart).map(function(k){return byId(k).n+" × "+cart[k]}).join("\n");$("#tg").href="https://t.me/share/url?url=%20&text="+encodeURIComponent("Заказ CHOY MAZZA\n"+lines+"\nИтого: "+fmt(total()))}
function openCart(){view="cart";renderCart();$("#drawer").classList.add("on");$("#shade").classList.add("on")}
function closeAll(){$("#drawer").classList.remove("on");$("#modal").classList.remove("on");$("#shade").classList.remove("on")}
document.addEventListener("click",function(e){var t=e.target.closest("button,a");if(!t)return;var d=t.dataset;
if(d.a){add(d.a,1);if(!$("#drawer").classList.contains("on")&&!t.closest(".modal")){}}
if(d.m)add(d.m,-1);
if(d.t){tab=d.t;ani=true;renderTabs();renderGrid()}
if(d.info)openInfo(d.info);
if(d.n){boxN=+d.n;slots=slots.slice(0,boxN);document.querySelectorAll("#seg .chip").forEach(function(c){c.classList.toggle("on",c===t)});renderBox()}
if(d.bx&&slots.length<boxN){slots.push(d.bx);renderBox()}
if(d.rm!==undefined){slots.splice(+d.rm,1);renderBox()}
if(d.l){document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b===t)});document.documentElement.lang=d.l;document.querySelectorAll("[data-i]").forEach(function(n){var v=T[d.l][n.dataset.i];if(v)n.textContent=v});var em=document.querySelector(".hero h1");if(d.l==="ru")em.innerHTML="Ресторанный фруктовый чай дома — <em>просто залейте кипятком</em>";else em.innerHTML="Restoran darajasidagi mevali choy — <em>shunchaki qaynoq suv quying</em>"}
if(t.id==="bgo"){slots.forEach(function(id){cart[id]=(cart[id]||0)+1});slots=[];upd();renderBox();openCart()}
if(t.id==="hcart"||t.id==="mcart")openCart();
if(t.id==="apromo"){var c=$("#fpromo").value.trim().toUpperCase();promo=c==="MAZZA10"?10:0;$("#perr").textContent=promo?"Промокод применён: −10%":"Промокод не найден";renderCart();$("#perr").textContent=promo?"Промокод применён: −10%":"Промокод не найден"}
if(d.close!==undefined||t.id==="dx"){closeAll()}
if(d.a&&t.closest(".modal")){openCart()}
});
$("#shade").addEventListener("click",closeAll);
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll()});
document.addEventListener("change",function(e){if(e.target.id==="fdel"){$("#faddr").style.display=e.target.value==="pick"?"none":"";money()}});
document.addEventListener("submit",function(e){e.preventDefault();var f=e.target;
if(f.id==="chk"){var ph=$("#fphone").value;if(ph.replace(/\D/g,"").length<9){$("#perr").textContent="Проверьте номер телефона";return}
var no=Math.floor(1000+Math.random()*9000),lines=Object.keys(cart).map(function(k){return byId(k).n+" × "+cart[k]});var tt=fmt(total());cart={};view="thanks";upd();
$("#dbody").innerHTML='<div style="text-align:center;display:flex;flex-direction:column;gap:14px;align-items:center"><div style="width:84px;height:84px;border-radius:50%;background:var(--green);color:var(--onGreen);display:flex;align-items:center;justify-content:center;font-size:42px" aria-hidden="true">✓</div><h2 style="margin:0;font-size:30px">Спасибо за заказ!</h2><div class="tag">Заказ № '+no+' • статус: передан менеджеру</div><div class="card" style="width:100%;text-align:left"><b>Состав</b><p class="tag" style="margin:6px 0">'+lines.join("<br>")+'</p><div class="tot"><span>Итого</span><b>'+tt+'</b></div></div><a class="btn" style="min-height:52px;width:100%;display:flex;align-items:center;justify-content:center;text-decoration:none" target="_blank" rel="noopener" href="https://t.me/share/url?url=%20&text='+encodeURIComponent("Мой заказ CHOY MAZZA №"+no)+'">Следить за заказом в Telegram</a><div class="card" style="width:100%;background:var(--sand);text-align:left"><b>Бонус на следующий заказ</b><p class="tag" style="margin:6px 0">Промокод MAZZA10 даёт −10%. Отметьте CHOY MAZZA в сторис Instagram — получите ещё бонус.</p></div></div>';return}
var ok=f.querySelector(".ok");if(ok){ok.textContent=f.dataset.ok;f.querySelectorAll("input").forEach(function(i){i.value=""})}});
document.addEventListener("input",function(e){if(e.target.id==="fphone"){var d=e.target.value.replace(/\D/g,"");if(d.indexOf("998")===0)d=d.slice(3);d=d.slice(0,9);var o="+998";if(d.length)o+=" ("+d.slice(0,2);if(d.length>=2)o+=") ";if(d.length>2)o+=d.slice(2,5);if(d.length>5)o+="-"+d.slice(5,7);if(d.length>7)o+="-"+d.slice(7,9);e.target.value=o}});
renderTabs();renderBox();upd();

var RV=[["Малика А.","Ташкент","mango","Заказала на пробу — теперь беру каждую неделю. Манго маракуйя пахнет как свежий фрукт, а не как сироп. Залила кипятком — и через две минуты целый чайник на всю семью."],
["Дилшод Р.","Ташкент","sea","Облепиховый с имбирём выручает в холодные вечера. Согревает, вкус настоящий, чувствуются ягоды. Мяту сверху оставляю для красоты."],
["Анастасия К.","Ташкент","lemon","Это просто магия! Опустила пакетик ан чан — и чай на глазах поменял цвет. Дети в восторге, теперь просят только лимонный."],
["Азиза Т.","Самарканд","rasp","Малиновый со льдом — наш летний хит. Ягод много, сладость мягкая. Брусника и жимолость сверху — приятный сюрприз."],
["Рустам Ш.","Владелец кофейни, Ташкент","mango","Добавили в меню три фруктовых чая. Бариста готовит за полминуты, вкус всегда одинаковый, свежие ягоды больше не списываем."],
["Нилуфар М.","Ташкент","rasp","Взяли набор из четырёх вкусов в офис. Команда пробовала разные чаи за обедом — разобрали за два дня. Коробка красивая, вышел отличный подарок."],
["Тимур Б.","Чирчик","sea","Доставили быстро, баночки аккуратно упакованы. Облепиха — моё открытие, теперь беру двойную порцию."],
["Камилла Ю.","Ташкент","lemon","Лимонный с лаймом по утрам бодрит не хуже кофе. Никакой химии во вкусе — только цитрус и лёгкая сладость."]];
var STAR='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z"/></svg>';
(function(){var tr=$("#rvtrack"),dots=$("#rvdots"),paused=false,pages=1;
tr.innerHTML=RV.map(function(r){var f=byId(r[2]);return '<article class="card rvs" style="--c1:'+f.c1+';--c2:'+f.c2+'"><div class="stars" role="img" aria-label="5 из 5">'+STAR+STAR+STAR+STAR+STAR+'</div><span class="fl">'+f.n+'</span><p>'+r[3]+'</p><div class="who"><div class="av" aria-hidden="true">'+r[0].charAt(0)+'</div><div><b>'+r[0]+'</b><span>'+r[1]+'</span></div></div></article>'}).join("");
var sl=tr.children;function step(){return sl.length>1?sl[1].offsetLeft-sl[0].offsetLeft:tr.clientWidth}
function idx(){return Math.min(pages-1,Math.round(tr.scrollLeft/step()))}
function go(i){tr.scrollTo({left:Math.max(0,Math.min(i,pages-1))*step(),behavior:"smooth"})}
function mark(){var i=idx();[].forEach.call(dots.children,function(d,k){d.classList.toggle("on",k===i)})}
function build(){var per=Math.max(1,Math.round(tr.clientWidth/step()));pages=Math.max(1,sl.length-per+1);var h="";for(var i=0;i<pages;i++)h+='<button aria-label="Отзыв '+(i+1)+'"></button>';dots.innerHTML=h;mark()}
function next(){go(idx()>=pages-1?0:idx()+1)}
function prev(){go(idx()<=0?pages-1:idx()-1)}
$("#rvnext").addEventListener("click",next);$("#rvprev").addEventListener("click",prev);
dots.addEventListener("click",function(e){var b=e.target.closest("button");if(b)go([].indexOf.call(dots.children,b))});
tr.addEventListener("scroll",mark);window.addEventListener("resize",build);
tr.addEventListener("keydown",function(e){if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")prev()});
var sec=$("#reviews");["mouseenter","focusin","touchstart"].forEach(function(n){sec.addEventListener(n,function(){paused=true})});["mouseleave","focusout","touchend"].forEach(function(n){sec.addEventListener(n,function(){paused=false})});
var vis=true;if("IntersectionObserver" in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(sec);
if(!window.matchMedia("(prefers-reduced-motion:reduce)").matches)setInterval(function(){if(!paused&&vis&&!document.hidden)next()},5200);
build()})();
(function(){if(!("IntersectionObserver" in window))return;var els=document.querySelectorAll(".vals .card,.steps .card,.reviews .card,.box,.b2b,.lead,main h2,details");var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.classList.add("in");io.unobserve(t);setTimeout(function(){t.classList.remove("rev","in");t.style.transitionDelay=""},1100)}})},{threshold:.1});els.forEach(function(el,i){el.classList.add("rev");el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)})})();
