const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),box=$('#box')
const types=['ყველა','საყურე','ბეჭედი','სამაჯური'],colors=['ყველა ფერი','ვარდისფერი','ფირუზისფერი','თეთრი','შავი','ოქროსფერი','ვერცხლისფერი','წითელი','ფერადი']
const data=[
[14,'Rose Eye',1,1,'559138','თვალის ფორმის ვარდისფერი საყურე ოქროსფერი სხივებით. სცადე სადა, შავ კაბასთან.',1],
[17,'Aqua Bloom',2,2,'559126','ფირუზისფერი ყვავილი მკვეთრი კონტურით. განსაკუთრებით უხდება ღია ჯინსსა და ცისფერ ნაქსოვ სვიტერს.',0],
[15,'Blanc',1,3,'559150','თეთრი გული და შავ-თეთრი ჩარჩო. მოუხდება როგორც პერანგს, ისე რბილ ნაქსოვ ზედას.',0],
[27,'Pop Cuff',3,8,'191542','ფართო ვერცხლისფერი სამაჯური ვარდისფერი და ცისფერი დეტალებით. ატარე მოკლე სახელოსთან.',1],
[16,'Azure',1,2,'559144','ფირუზისფერი ოვალი გრაფიკული ჩარჩოთი. შეუხამე ცისფერ ტონებს ან კონტრასტულ თეთრ ზედას.',0],
[10,'Rouge',2,7,'268098','წითელი ბეჭედი კონტრასტული ჩარჩოთი. ფოტოზე მარჯვენა მხარეს ჩანს, ცისფერი ყვავილის გვერდით.',1],
[26,'Lagune',1,2,'268126','თვალის ფორმის საყურე ფირუზისფერი ცენტრითა და ოქროსფერი დეტალებით. თმა აიწიე, რომ კონტური კარგად გამოჩნდეს.',1],
[18,'Noir',1,4,'352618','შავი ოვალი ჭადრაკისებრი ჩარჩოთი. თეთრ პერანგს მკაფიო აქცენტს მატებს.',1],
[11,'Confetti',2,8,'141558','ფერადი მრგვალი დეტალებით გაფორმებული ბეჭდები ფოტოს მარჯვენა მხარეს. შეარჩიე ერთი ტონი ან რამდენიმე ერთად.',1],
[27,'Soleil',2,5,'191542','ოქროსფერი მრგვალი ბეჭედი ფოტოს მარჯვენა კიდეში. უხდება თბილ, მიწისფერ ტონებს.',0],
[20,'Citron',1,5,'352612','ცენტრიდან მარჯვნივ მდებარე ყვითელი მოდელი შავ-თეთრი ჩარჩოთი. შეუხამე მუქ ლურჯს.',1],
].map(([img,n,t,c,id,d,s],i)=>({img,n,t,c,id:'https://www.facebook.com/photo/?fbid=12221'+(img===10||img===11?'6':'5')+id+'608186',d,s,i}))
const heart='<svg viewBox="0 0 24 24"><path d="M12 21S2 15 2 8.4C2 2.6 9 1 12 6 15 1 22 2.6 22 8.4 22 15 12 21 12 21Z"/></svg>'
let fav=JSON.parse(localStorage.bizuFav||'[]'),prices=JSON.parse(localStorage.bizuPrice||'{}'),type=0,color=0,order=0,max=0
const wa='https://wa.me/995595886633',money=p=>prices[p.i]?prices[p.i]+' ₾ · შენახული ფასი':'ფასის გაგება ↗',photo=p=>'<img src="'+p.img+'.jpg" alt="'+types[p.t]+' '+p.n+'">'
function counter(){$('#likes').innerHTML=heart+(fav.length?'<sup>'+fav.length+'</sup>':'')}
function toggle(i){fav=fav.includes(i)?fav.filter(j=>j!==i):[...fav,i];localStorage.bizuFav=JSON.stringify(fav);counter();if(location.hash==='#saved')grid();else document.querySelectorAll('[data-i="'+i+'"]').forEach(el=>{el.classList.toggle('yes',fav.includes(i));el.setAttribute('aria-pressed',fav.includes(i))})}
function like(p,detail=false){return '<button class="'+(detail?'pill':'heart')+(fav.includes(p.i)?' yes':'')+'" data-i="'+p.i+'" aria-label="რჩეულები" aria-pressed="'+fav.includes(p.i)+'" onclick="toggle('+p.i+')">'+heart+(detail?' რჩეულები':'')+'</button>'}
const ask=p=>wa+'?text='+encodeURIComponent('გამარჯობა, მაინტერესებს ამ ფოტოზე გამოსახული სამკაული ('+colors[p.c]+' '+types[p.t]+'). რა ღირს და გაქვთ თუ არა მარაგში? '+p.id)
function cards(list){return list.map(p=>`<article><a href="#item-${p.i}"><div class="pic">${photo(p)}</div><h3>${p.n}</h3><div class="caption">${types[p.t]} · ${colors[p.c]}</div></a>${like(p)}<a class="caption" href="${prices[p.i]?'#item-'+p.i:ask(p)}"><span>${money(p)}</span></a></article>`).join('')}
function reset(){type=color=max=order=0;render()}
function grid(){
let arr=data.filter(p=>(location.hash!=='#saved'||fav.includes(p.i))&&(!type||p.t===type)&&(!color||p.c===color||(color===6&&p.img===27&&p.t===3))&&(!max||prices[p.i]<=max))
if(order)arr.sort((a,b)=>!prices[a.i]?!prices[b.i]?0:1:!prices[b.i]?-1:order*(prices[a.i]-prices[b.i]))
$('#count').textContent='('+arr.length+')'
$('#tabs').innerHTML=types.map((t,i)=>'<button class="'+(type===i?'on':'')+'" onclick="type='+i+';grid()">'+t+'</button>').join('')
$('#f').textContent='ფილტრები'+(color?' · '+colors[color]:'')+(max?' · '+max+' ₾':'')
$('#results').innerHTML=arr.length?cards(arr):'<div class="empty">'+(location.hash==='#saved'&&!fav.length?'რჩეულებში დასამატებლად დააჭირე გულს.<br><a class="under" href="#all">კოლექციის ნახვა</a>':'შესაბამისი მოდელი ვერ მოიძებნა.<br><button class="under" onclick="reset()">ფილტრების გასუფთავება</button>')+'</div>'
$('#note').textContent=order||max?'დალაგება და ბიუჯეტის ფილტრი იყენებს შენ მიერ პროდუქტის გვერდზე შენახულ ფასებს. '+(max?'უცნობი ფასები გამოტოვებულია.':'უცნობი ფასები სიის ბოლოშია.'):''
}
function modal(html){box.innerHTML=html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function options(a,k=0){return a.map((n,i)=>'<option value="'+i+'" '+(i===k?'selected':'')+'>'+n+'</option>').join('')}
const budget=v=>'<label>მაქსიმალური ფასი (₾)<input id="budget" type="number" min="1" placeholder="შეზღუდვის გარეშე" value="'+(v||'')+'"></label><p class="caption">ბიუჯეტით ძიება მოიცავს მხოლოდ შენახულ ფასებს.</p>'
function filters(){modal(`<h2>ფილტრები</h2><form onsubmit="event.preventDefault();color=+$('#color').value;max=+$('#budget').value;dlg.close();grid()"><label>ფერი<select id="color">${options(colors,color)}</select></label>${budget(max)}<div class="actions"><button class="btn">ჩვენება</button><button type="button" onclick="dlg.close();reset()">გასუფთავება</button></div></form>`)}
function hit(p){return `<a class="hit" href="#item-${p.i}" onclick="dlg.close()">${photo(p)}<div><strong>${p.n}</strong>${types[p.t]} · ${colors[p.c]}</div></a>`}
function searchBox(){modal('<h2>ძიება</h2><input id="query" autofocus placeholder="სახელი, ფერი ან სამკაული"><div id="hits"></div>');let q=$('#query');q.oninput=()=>$('#hits').innerHTML=data.filter(p=>q.value.toLowerCase().trim().split(/\s+/).every(w=>[p.n,types[p.t],colors[p.c],p.d].join(' ').toLowerCase().includes(w))).map(hit).join('')||'ვერ მოიძებნა';q.oninput()}
function guide(){modal(`<small>✧ BIZU STYLIST</small><h2>რა მოგიხდება?</h2><p>შევარჩევ მოდელებს შენი გემოვნებისა და რჩეულების მიხედვით.</p><form onsubmit="event.preventDefault();recommend()"><label>რას ეძებ?<select id="kind">${options(types)}</select></label><label>სასურველი ფერი<select id="tone">${options(colors)}</select></label><label>სტილი<select id="style">${options(['ნებისმიერი','ყოველდღიური','სადღესასწაულო'])}</select></label>${budget()}<button class="btn">შემირჩიე <b>→</b></button></form>`)}
function affinity(a,b){return +(a.t===b.t)*2+ +(a.c===b.c)*3+ +(a.s===b.s)}
function recommend(){
let t=+$('#kind').value,c=+$('#tone').value,s=+$('#style').value,b=+$('#budget').value
let score=p=>(c&&p.c===c?10:0)+(s&&s===p.s+1?4:0)+fav.reduce((v,i)=>v+affinity(p,data[i]),0)/(fav.length||1)
let arr=data.filter(p=>(!t||t===p.t)&&(!b||prices[p.i]<=b)).sort((a,b)=>score(b)-score(a)).slice(0,3)
modal('<h2>შენთვის შერჩეული</h2><p>'+(arr.length?((c&&arr[0].c!==c?'ამ ფერში მოდელი ვერ მოიძებნა. სხვა ფერებიც სცადე. ':'')+arr[0].d):'ამ ბიუჯეტში შენახული ფასი ვერ ვიპოვე. სცადე თანხის მითითების გარეშე.')+'</p>'+arr.map(hit).join('')+'<button class="under" onclick="guide()">თავიდან შერჩევა</button>')}
function price(i){modal(`<h2>ფასის შენახვა</h2><p>ჩაწერე მაღაზიასთან დაზუსტებული ფასი. თანხა მხოლოდ ამ ბრაუზერში შეინახება. წასაშლელად დატოვე ცარიელი.</p><form onsubmit="event.preventDefault();savePrice(${i})"><input id="amount" aria-label="ფასი ლარში" type="number" step=".01" min=".01" value="${prices[i]||''}" placeholder="₾"><button class="btn">შენახვა</button></form>`)}
function savePrice(i){let v=+$('#amount').value;if(v)prices[i]=v;else delete prices[i];localStorage.bizuPrice=JSON.stringify(prices);dlg.close();render()}
const back='<a class="back" href="#all">← კოლექცია</a>'
function render(){
dlg.close();let r=location.hash.slice(1),p=data.find(x=>r==='item-'+x.i);document.title='BIZU · '+(p?.n||'ქართული სამკაულები')
if(p){main.innerHTML=`<section class="wrap">${back}<div class="split"><img class="feature" style="object-fit:contain" src="${p.img}.jpg" alt="${p.n}"><div class="story"><small>BIZU / ${types[p.t]}</small><h1>${p.n}</h1>${colors[p.c]} · ${p.s?'სადღესასწაულო':'ყოველდღიური'}<p>${p.d}</p><div class="actions"><a class="btn" href="${ask(p)}">ფასი და მარაგი · WhatsApp ↗</a>${like(p,true)}</div><button class="under" onclick="price(${p.i})">${prices[p.i]?money(p.i)+' · შეცვლა':'მაღაზიისგან მიღებული ფასის შენახვა'}</button><a href="${p.id}">ორიგინალი ფოტო · Facebook ↗</a><a href="tel:+995595886633">დარეკვა · 595 88 66 33</a></div></div></section><section class="wrap"><div class="row"><h2>შეიძლება მოგეწონოს</h2></div><div class="grid">${cards(data.filter(a=>a!==p).sort((a,b)=>affinity(p,b)-affinity(p,a)).slice(0,4))}</div></section>`;return}
if(['contact','about'].includes(r)){main.innerHTML=`<section class="wrap">${back}<div class="split"><img class="feature" src="${r==='about'?11:19}.jpg" alt="BIZU"><div class="story"><small>TBILISI · GEORGIA</small>${r==='about'?`<h1>BIZU</h1><p>ქართული ხელნაკეთი სამკაულების ბრენდის იდეა პარიზში მოგზაურობისას დაიბადა. სალომე კაპანაძისა და ანუშკა ხაჩიძის კოლექციებში მკვეთრი ფერები და გრაფიკული ფორმები ერთმანეთს ხვდება.</p><p>თვალის ფორმის საყურე თუ ფირუზისფერი ყვავილი? დაიწყე იმ ფერით, რომელსაც ხშირად ატარებ.</p><button class="btn" onclick="guide()">✧ შემირჩიე სამკაული</button><a href="#contact">სად გვიპოვი →</a>`:`<h2>კონტაქტი</h2><a href="https://www.google.com/maps/search/?api=1&query=Galleria+Tbilisi">გალერია თბილისი · I სართული ↗</a><a href="tel:+995595886633">+995 595 88 66 33</a><a href="mailto:info@bizucollection.com">info@bizucollection.com</a><a href="${wa}">WhatsApp ↗</a><a href="https://m.me/bizujewelry">Messenger ↗</a><a href="https://www.instagram.com/bizu.collection/">Instagram · @bizu.collection ↗</a>`}</div></div></section>`;return}
main.innerHTML=(r?'':`<section class="hero"><small>BIZU JEWELRY</small><h1>Color <i>Diary</i></h1><p>ქართული ხელნაკეთი სამკაულები</p><div class="actions"><a href="#all" class="btn">ნახე კოლექცია <b>→</b></a><button class="under" onclick="guide()">✧ შემირჩიე სამკაული</button></div></section>`)+`<section class="wrap"><div class="row"><h2>${r==='saved'?'რჩეულები':'კოლექცია'} <em id="count"></em></h2><div class="tools"><button onclick="filters()"><svg viewBox="0 0 24 24"><path d="M2 7h6m4 0h10M2 17h12m4 0h4"/><circle cx="10" cy="7" r="2"/><circle cx="16" cy="17" r="2"/></svg><span id="f"></span></button><select aria-label="დალაგება" onchange="order=+this.value;grid()"><option value="0">დალაგება</option><option value="1">ფასი ↑ ზრდადობით</option><option value="-1">ფასი ↓ კლებადობით</option></select></div></div><div class="filters" id="tabs"></div><p class="note" id="note"></p><div class="grid" id="results"></div><p class="note caption">კონცეფციის დემო · მოდელების სახელები პირობითია. კატალოგის ფოტოები — BIZU. მთავარი ბანერი შექმნილია AI-ით. ფასი და მარაგი დააზუსტე მაღაზიასთან.</p></section>`
$('.tools select').value=order;grid()
}
onhashchange=()=>{render();scrollTo(0,0)};counter();render()
