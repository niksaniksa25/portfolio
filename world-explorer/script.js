const order=['Japan','Italy','Brazil','Georgia','France','Egypt','Australia','Canada','Peru','Switzerland','Morocco','United States'];

const countries=[
{name:'საქართველო',en:'Georgia',flag:'🇬🇪',continent:'აზია',capital:'თბილისი',population:3.7,area:69700,language:'ქართული',currency:'ლარი',fact:'საქართველო ცნობილია ღვინის წარმოების მრავალათასწლოვანი ტრადიციით.',lat:42.3,lon:43.4,img:'photo-1524492412937-b28074a5d7da'},
{name:'იაპონია',en:'Japan',flag:'🇯🇵',continent:'აზია',capital:'ტოკიო',population:123.7,area:377975,language:'იაპონური',currency:'იენი',fact:'იაპონია ათასობით კუნძულისგან შედგება და ცნობილია საკურას ყვავილობით.',lat:36.2,lon:138.3,img:'photo-1493976040374-85c8e12f0c0e'},
{name:'საფრანგეთი',en:'France',flag:'🇫🇷',continent:'ევროპა',capital:'პარიზი',population:68.6,area:551695,language:'ფრანგული',currency:'ევრო',fact:'პარიზის ეიფელის კოშკი 1889 წელს გაიხსნა.',lat:46.6,lon:2.2,img:'photo-1502602898657-3e91760cbb34'},
{name:'იტალია',en:'Italy',flag:'🇮🇹',continent:'ევროპა',capital:'რომი',population:58.9,area:301340,language:'იტალიური',currency:'ევრო',fact:'რომის კოლიზეუმი თითქმის ორი ათასი წლის ისტორიის მქონეა.',lat:41.9,lon:12.6,img:'photo-1552832230-c0197dd311b5'},
{name:'შვეიცარია',en:'Switzerland',flag:'🇨🇭',continent:'ევროპა',capital:'ბერნი',population:9,area:41285,language:'გერმანული, ფრანგული და სხვ.',currency:'ფრანკი',fact:'შვეიცარიაში ალპების ულამაზესი მწვერვალებია.',lat:46.8,lon:8.2,img:'photo-1530122037265-a5f1f91d3b99'},
{name:'აშშ',en:'United States',flag:'🇺🇸',continent:'ჩრდ. ამერიკა',capital:'ვაშინგტონი',population:340,area:9833517,language:'ინგლისური (ძირითადად)',currency:'დოლარი',fact:'გრანდ-კანიონი მსოფლიოს ერთ-ერთი ყველაზე ცნობილი ბუნებრივი ღირსშესანიშნაობაა.',lat:39.8,lon:-98.6,img:'photo-1485738422979-f5c462d49f74'},
{name:'კანადა',en:'Canada',flag:'🇨🇦',continent:'ჩრდ. ამერიკა',capital:'ოტავა',population:41.5,area:9984670,language:'ინგლისური, ფრანგული',currency:'კანადური დოლარი',fact:'კანადას მსოფლიოში ერთ-ერთი ყველაზე გრძელი სანაპირო ზოლი აქვს.',lat:56.1,lon:-106.3,img:'photo-1503614472-8c93d56e92ce'},
{name:'ბრაზილია',en:'Brazil',flag:'🇧🇷',continent:'სამხ. ამერიკა',capital:'ბრაზილია',population:212.6,area:8515767,language:'პორტუგალიური',currency:'რეალი',fact:'ამაზონის ტროპიკული ტყის დიდი ნაწილი ბრაზილიაში მდებარეობს.',lat:-14.2,lon:-51.9,img:'photo-1483729558449-99ef09a8c325'},
{name:'პერუ',en:'Peru',flag:'🇵🇪',continent:'სამხ. ამერიკა',capital:'ლიმა',population:34.2,area:1285216,language:'ესპანური და სხვა',currency:'სოლი',fact:'მაჩუ-პიქჩუ ინკების ცნობილი ისტორიული ქალაქია.',lat:-9.2,lon:-75,img:'photo-1526392060635-9d6019884377'},
{name:'ეგვიპტე',en:'Egypt',flag:'🇪🇬',continent:'აფრიკა',capital:'კაირო',population:116.5,area:1002450,language:'არაბული',currency:'ეგვიპტური ფუნტი',fact:'გიზის დიდი პირამიდა უძველესი მსოფლიოს საოცრებებიდან დღემდე შემორჩენილია.',lat:26.8,lon:30.8,img:'photo-1539650116574-75c0c6d73f6e'},
{name:'მაროკო',en:'Morocco',flag:'🇲🇦',continent:'აფრიკა',capital:'რაბათი',population:38.1,area:446550,language:'არაბული, ამაზიღური',currency:'დირჰამი',fact:'მაროკოს ქალაქებში უძველესი ბაზრები და მრავალფეროვანი არქიტექტურაა.',lat:31.8,lon:-7.1,img:'photo-1489749798305-4fea3ae63d43'},
{name:'ავსტრალია',en:'Australia',flag:'🇦🇺',continent:'ოკეანეთი',capital:'კანბერა',population:27.2,area:7692024,language:'ინგლისური (ძირითადად)',currency:'ავსტრალიური დოლარი',fact:'დიდი ბარიერული რიფი მსოფლიოს უდიდესი მარჯნის რიფების სისტემაა.',lat:-25.3,lon:133.8,img:'photo-1506973035872-a4ec16b8e8d9'}];

const $=s=>document.querySelector(s);
const photo=c=>c.en==='Georgia'?'mountains.svg':`https://images.unsplash.com/${c.img}?w=900&q=80`;
let favorites=new Set(JSON.parse(localStorage.getItem('we-favorites')||'[]'));
let continent='ყველა',onlyFavorites=false;

const filterNames=['ყველა','ევროპა','აზია','აფრიკა','ჩრდ. ამერიკა','სამხ. ამერიკა','ოკეანეთი'];


function renderFilters(){$('#filters').innerHTML=filterNames.map(f=>`<button class="${continent===f?'active':''}" data-filter="${f}">${f}</button>`).join('');
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{continent=b.dataset.filter;
renderFilters();
renderCards()})}

function renderCards(){const q=$('#search').value.trim().toLocaleLowerCase();
let items=countries.filter(c=>(continent==='ყველა'||c.continent===continent)&&(!onlyFavorites||favorites.has(c.en))&&[c.name,c.en,c.capital,c.continent].some(v=>v.toLocaleLowerCase().includes(q)));
$('#resultCount').textContent=`ნაპოვნია ${items.length} ქვეყანა`;
$('#favNav').textContent=`${onlyFavorites?'♥ მხოლოდ რჩეულები':'♡ რჩეულები'} (${favorites.size})`;
$('#cards').innerHTML=items.length?items.sort((a,b)=>order.indexOf(a.en)-order.indexOf(b.en)).map(c=>`<article class="country"><div class="photo" style="background-image:url('${photo(c)}'),url('mountains.svg')"><span class="flag">${c.flag}</span><button class="heart ${favorites.has(c.en)?'saved':''}" data-heart="${c.en}" aria-label="რჩეულებში დამატება">${favorites.has(c.en)?'♥':'♡'}</button></div><div class="countryBody"><h3>${c.name}</h3><p>${c.continent} · დედაქალაქი: ${c.capital}</p><div class="countryBottom"><span>🌐 ${c.language}</span><button data-open="${c.en}">აღმოაჩინე ↗</button></div></div></article>`).join(''):'<div class="empty">ქვეყანა ვერ მოიძებნა. სცადე სხვა სიტყვა ან ფილტრი.</div>';
document.querySelectorAll('[data-heart]').forEach(b=>b.onclick=()=>{favorites.has(b.dataset.heart)?favorites.delete(b.dataset.heart):favorites.add(b.dataset.heart);
localStorage.setItem('we-favorites',JSON.stringify([...favorites]));
renderCards()});
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>openDetails(countries.find(c=>c.en===b.dataset.open)))}

function openDetails(c){$('#detailsBody').innerHTML=`<div class="detailImage" style="background-image:url('${photo(c)}'),url('mountains.svg')"></div><div class="detailContent"><h2>${c.flag} ${c.name}</h2><p>${c.fact}</p><div class="detailGrid"><div><small>დედაქალაქი</small><b>${c.capital}</b></div><div><small>მოსახლეობა (დაახლ.)</small><b>${c.population} მლნ</b></div><div><small>ფართობი</small><b>${c.area.toLocaleString('en-US')} კმ²</b></div><div><small>ვალუტა</small><b>${c.currency}</b></div></div><button id="locate" class="quizNext">რუკაზე ნახვა ↗</button></div>`;
$('#locate').onclick=()=>{$('#details').close();
mapTo(c);
location.hash="map"};
$('#details').showModal()};
$('#closeDetails').onclick=()=>$('#details').close();
$('#details').onclick=e=>{if(e.target===$('#details'))$('#details').close()};
$('#search').oninput=renderCards;
$('#favNav').onclick=()=>{onlyFavorites=!onlyFavorites;
continent='ყველა';
$('#search').value='';
renderFilters();
renderCards();
$('#destinations').scrollIntoView({behavior:'smooth'})};


function renderCompare(){const a=countries.find(c=>c.en===$('#countryA').value),b=countries.find(c=>c.en===$('#countryB').value);
$('#comparison').innerHTML=[['დედაქალაქი',a.capital,b.capital],['მოსახლეობა',a.population+' მლნ',b.population+' მლნ'],['ფართობი',a.area.toLocaleString()+' კმ²',b.area.toLocaleString()+' კმ²'],['კონტინენტი',a.continent,b.continent],['ვალუტა',a.currency,b.currency]].map(([label,x,y])=>`<div class="compareRow"><b>${x}</b><span>${label}</span><b>${y}</b></div>`).join('')};
for(const id of ['countryA','countryB']){$('#'+id).innerHTML=countries.map(c=>`<option value="${c.en}">${c.flag} ${c.name}</option>`).join('');
$('#'+id).onchange=renderCompare}$('#countryA').value='Georgia';
$('#countryB').value='Japan';
renderCompare();

const questions=[['რომელია იაპონიის დედაქალაქი?',['ოსაკა','ტოკიო','კიოტო','ნარა'],1],['რომელ ქვეყანაში მდებარეობს კოლიზეუმი?',['საფრანგეთი','ეგვიპტე','იტალია','პერუ'],2],['რომელია კანადის დედაქალაქი?',['ტორონტო','ვანკუვერი','ოტავა','მონრეალი'],2],['რომელ კონტინენტზეა ბრაზილია?',['აფრიკა','აზია','სამხრეთ ამერიკა','ევროპა'],2],['რომელი ქვეყნის ვალუტაა იენი?',['იაპონია','ჩინეთი','საქართველო','მაროკო'],0],['სად მდებარეობს მაჩუ-პიქჩუ?',['პერუ','ეგვიპტე','ავსტრალია','კანადა'],0],['რომელი ქვეყნის დედაქალაქია ბერნი?',['იტალია','შვეიცარია','საფრანგეთი','ავსტრია'],1],['რომელ ქვეყანაშია გიზის პირამიდები?',['მაროკო','ეგვიპტე','პერუ','საფრანგეთი'],1],['რომელია ავსტრალიის დედაქალაქი?',['სიდნეი','მელბურნი','კანბერა','პერტი'],2],['რომელი ენაა ბრაზილიის ოფიციალური ენა?',['ესპანური','ფრანგული','ინგლისური','პორტუგალიური'],3]];
let qi=0,score=0,answered=false;


function renderQuiz(){if(qi>=questions.length){$('#quizBody').innerHTML=`<div class="quizProgress">დასრულებულია!</div><h3>შენი შედეგია ${score} / ${questions.length} 🌍</h3><p>${score>=8?'შესანიშნავია! მსოფლიო კარგად იცი.':score>=5?'კარგი შედეგია! გააგრძელე აღმოჩენა.':'კიდევ სცადე — ყოველი მცდელობა ახალი ცოდნაა.'}</p><button class="quizNext" id="restart">თავიდან დაწყება ↻</button>`;
$('#restart').onclick=()=>{qi=0;
score=0;
renderQuiz()};
return}answered=false;
const [q,answers]=questions[qi];
$('#quizBody').innerHTML=`<div class="quizProgress">კითხვა ${qi+1} / ${questions.length} · ქულა ${score}</div><h3>${q}</h3><div class="answers">${answers.map((a,i)=>`<button data-answer="${i}">${a}</button>`).join('')}</div><div id="feedback" aria-live="polite"></div>`;
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{if(answered)return;
answered=true;
const chosen=+b.dataset.answer,correct=questions[qi][2];
if(chosen===correct)score++;
document.querySelectorAll('[data-answer]').forEach(x=>{x.disabled=true;
if(+x.dataset.answer===correct)x.classList.add('correct');
else if(+x.dataset.answer===chosen)x.classList.add('wrong')});
$('#feedback').innerHTML=`<p>${chosen===correct?'✓ სწორია!':'✕ სწორი პასუხია: '+answers[correct]}</p><button class="quizNext" id="nextQuiz">${qi===questions.length-1?'შედეგის ნახვა':'შემდეგი კითხვა →'}</button>`;
$('#nextQuiz').onclick=()=>{qi++;
renderQuiz()}})}renderQuiz();


function mapTo(c){const delta=7;
const bbox=[c.lon-delta,c.lat-delta,c.lon+delta,c.lat+delta].map(n=>n.toFixed(3)).join('%2C');
$('#mapFrame').src=`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${c.lat}%2C${c.lon}`;
document.querySelectorAll('[data-map]').forEach(b=>b.classList.toggle('active',b.dataset.map===c.en))}$('#mapPins').innerHTML=countries.map(c=>`<button data-map="${c.en}">${c.flag} ${c.name}</button>`).join('');
document.querySelectorAll('[data-map]').forEach(b=>b.onclick=()=>mapTo(countries.find(c=>c.en===b.dataset.map)));
mapTo(countries[0]);
renderFilters();
renderCards();


// ფოტოს შეცვლისას იცვლება წარწერა და პროგრესის ხაზიც.
const slides = [[1,'კიოტო, იაპონია'],[7,'რიო-დე-ჟანეირო, ბრაზილია'],[8,'მაჩუ-პიქჩუ, პერუ'],[3,'რომი, იტალია']];
let current = 0;
function slide(step) {
  current = (current + step + slides.length) % slides.length;
  const [id,label] = slides[current];
  const country = countries[id];
  $('#cover').style.backgroundImage = 'url("'+photo(country).replace('w=900','w=160')+'")';
  $('#place').textContent = '⌖　'+label+'　↗';
  $('#place').onclick = () => openDetails(country);
  $('#count').textContent = '0'+(current+1)+'　/　04';
  $('.track div').style.width = (current+1)*25+'%';
}
$('#prev').onclick = () => slide(-1);
$('#next').onclick = () => slide(1);
$('#random').onclick = () => openDetails(countries[Math.floor(Math.random()*countries.length)]);
$('#menu').onclick = () => $('#navigation').classList.toggle('visible');
$('#navigation').onclick = () => $('#navigation').classList.remove('visible');
slide(0);
