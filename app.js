const products=[
{id:1,name:'Floral Heart Keepsake',category:'Keepsakes',price:899,desc:'A delicate heart filled with preserved floral beauty.',symbol:'♡',tag:'BESTSELLER'},
{id:2,name:'Pressed Flower Pendant',category:'Jewellery',price:699,desc:'Wear a little piece of nature, handcrafted in resin.',symbol:'✿',tag:'HANDMADE'},
{id:3,name:'Bloom Resin Coaster Set',category:'Home Decor',price:499,desc:'A graceful floral touch for your favourite spaces.',symbol:'❀',tag:'POPULAR'},
{id:4,name:'Memory Photo Frame',category:'Keepsakes',price:1299,desc:'Turn a favourite photograph into a lasting keepsake.',symbol:'▧',tag:'PERSONALISED'},
{id:5,name:'Botanical Trinket Tray',category:'Home Decor',price:1099,desc:'A one-of-a-kind tray with delicate botanical details.',symbol:'❋',tag:'NEW'},
{id:6,name:'Personalised Name Keychain',category:'Gifts',price:349,desc:'A thoughtful little gift made specially for you.',symbol:'✧',tag:'CUSTOM'},
{id:7,name:'Floral Bookmark',category:'Gifts',price:299,desc:'A lovely companion for every book lover.',symbol:'❦',tag:'GIFT IDEA'},
{id:8,name:'Resin Jewellery Set',category:'Jewellery',price:1499,desc:'A coordinated handmade set for special moments.',symbol:'◇',tag:'LIMITED'}
];

const WHATSAPP_NUMBER='919689326185';

const rates={INR:1,USD:0.012,GBP:0.0095,EUR:0.011,AED:0.044,CAD:0.016,AUD:0.018};
const symbols={INR:'₹',USD:'$',GBP:'£',EUR:'€',AED:'د.إ',CAD:'C$',AUD:'A$'};

const $=id=>document.getElementById(id);

let currency=localStorage.getItem('dreamy_currency')||'INR';
let cart=JSON.parse(localStorage.getItem('dreamy_cart')||'[]');
let stamps=Number(localStorage.getItem('dreamy_stamps')||0);

function money(n){
return symbols[currency]+(n*rates[currency]).toLocaleString(undefined,{
minimumFractionDigits:currency==='INR'?0:2,
maximumFractionDigits:2
});
}

function save(){
localStorage.setItem('dreamy_cart',JSON.stringify(cart));
localStorage.setItem('dreamy_currency',currency);
}

// WHATSAPP ORDER SYSTEM
function sendWhatsAppOrder(items){
if(!items.length){
alert('Please add a product first.');
return;
}

let total=0;

let message='Hello Dreamy Resin Creations! ♡\n';
message+='I would like to place an order.\n\n';
message+='My Order Details:\n\n';

items.forEach(item=>{
const p=products.find(x=>x.id===item.id);
if(!p)return;

const subtotal=p.price*item.qty;
total+=subtotal;

message+=`Product: ${p.name}\n`;
message+=`Quantity: ${item.qty}\n`;
message+=`Price: ${money(p.price)}\n`;
message+=`Subtotal: ${money(subtotal)}\n\n`;
});

message+=`Total: ${money(total)}\n\n`;
message+='Please confirm availability, shipping charges and final order details.\n';
message+='Thank you!';

const url='https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(message);

window.open(url,'_blank','noopener,noreferrer');
}

// SINGLE PRODUCT ORDER
function orderSingleProduct(id){
const p=products.find(x=>x.id===id);
if(!p)return;

sendWhatsAppOrder([{id:p.id,qty:1}]);
}

function renderProducts(){
let q=$('search').value.toLowerCase();
let cat=$('category').value;

let list=products.filter(p=>
(cat==='all'||p.category.toLowerCase()===cat.toLowerCase())&&
(p.name+' '+p.desc).toLowerCase().includes(q)
);

$('productGrid').innerHTML=list.map(p=>`
<article class="product-card">
<div class="product-art">
<span class="tag">${p.tag}</span>
<span class="art-symbol">${p.symbol}</span>
</div>
<div class="product-info">
<h3>${p.name}</h3>
<p>${p.desc}</p>
<div class="product-bottom">
<span class="price">${money(p.price)}</span>
<button class="add-btn" data-add="${p.id}">＋ Add to bag</button>
<button class="add-btn" data-wa-order="${p.id}">💬 Order on WhatsApp</button>
</div>
</div>
</article>
`).join('')||'<p>No creations found. Try another search.</p>';

document.querySelectorAll('[data-add]').forEach(b=>{
b.onclick=()=>add(Number(b.dataset.add));
});

document.querySelectorAll('[data-wa-order]').forEach(b=>{
b.onclick=()=>orderSingleProduct(Number(b.dataset.waOrder));
});
}

function add(id){
let item=cart.find(x=>x.id===id);

if(item)item.qty++;
else cart.push({id,qty:1});

save();
renderCart();
openDrawer('cartDrawer');
}

function renderCart(){
let count=cart.reduce((a,x)=>a+x.qty,0);
$('cartCount').textContent=count;

$('cartItems').innerHTML=cart.length?
cart.map(x=>{
let p=products.find(y=>y.id===x.id);
return `
<div class="cart-row">
<div>
<b>${p.name}</b>
<small>${money(p.price)} × ${x.qty}</small>
</div>
<div>
<b>${money(p.price*x.qty)}</b><br>
<button class="remove" data-remove="${p.id}">Remove</button>
</div>
</div>`;
}).join(''):
'<div class="empty">Your bag is waiting for something lovely. ♡</div>';

let total=cart.reduce((a,x)=>a+products.find(p=>p.id===x.id).price*x.qty,0);
$('cartTotal').textContent=money(total);

document.querySelectorAll('[data-remove]').forEach(b=>{
b.onclick=()=>{
cart=cart.filter(x=>x.id!==Number(b.dataset.remove));
save();
renderCart();
};
});

// Cart checkout now opens WhatsApp
$('checkoutBtn').textContent='💬 Order on WhatsApp';
$('checkoutBtn').onclick=()=>{
if(!cart.length){
alert('Your bag is empty.');
return;
}
sendWhatsAppOrder(cart);
};
}

function updateStamps(){
stamps=Math.min(6,stamps);
$('stampCount').textContent=stamps;

$('rewardStatus').textContent=stamps>=6?
'You have unlocked a reward! Contact the store to redeem it.':
`${6-stamps} more eligible purchase stamp${6-stamps===1?'':'s'} to unlock your reward.`;

['stampPreview','stampLarge'].forEach(id=>{
if($(id)){
$(id).innerHTML=Array.from({length:6},(_,i)=>
`<i class="${i<stamps?'filled':''}">${i===5?'★':'✿'}</i>`
).join('');
}
});
}

function openDrawer(id){
$('overlay').classList.add('show');
$(id).classList.add('open');
}

function closeAll(){
$('overlay').classList.remove('show');
document.querySelectorAll('.drawer').forEach(d=>d.classList.remove('open'));
$('checkoutModal').classList.remove('show');
}

$('currency').value=currency;

$('currency').onchange=e=>{
currency=e.target.value;
save();
renderProducts();
renderCart();
};

$('search').oninput=renderProducts;
$('category').onchange=renderProducts;

$('cartOpen').onclick=()=>openDrawer('cartDrawer');

$('rewardsOpen').onclick=$('rewardsOpen2').onclick=()=>{
openDrawer('rewardsDrawer');
};

$('overlay').onclick=closeAll;

document.querySelectorAll('[data-close]').forEach(b=>{
b.onclick=closeAll;
});

$('checkoutBtn').onclick=()=>{
if(!cart.length)return alert('Your bag is empty.');
sendWhatsAppOrder(cart);
};

$('checkoutForm').onsubmit=e=>{
e.preventDefault();
alert('Demo checkout is not active. Please use WhatsApp ordering.');
};

$('contactForm').onsubmit=e=>{
e.preventDefault();
$('formMessage').textContent='Thank you! Please contact us on WhatsApp for your enquiry.';
};

$('menuBtn').onclick=()=>{
$('mainNav').classList.toggle('show');
};

$('language').onchange=e=>{
if(e.target.value==='hi'){
alert('Hindi interface is planned for the next language pack. English is currently the complete interface.');
e.target.value='en';
}
};

$('year').textContent=new Date().getFullYear();

renderProducts();
renderCart();
updateStamps();

// HERO SLIDER
(()=>{
const root=document.querySelector('.hero-slider');
if(!root)return;

const slides=[...root.querySelectorAll('.hero-slide')];
const dots=[...root.querySelectorAll('.slider-dots button')];

const prev=root.querySelector('.slider-arrow.prev');
const next=root.querySelector('.slider-arrow.next');

if(!slides.length)return;

const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const DELAY=6000;

let current=0,timer=null,startX=0,startY=0,tracking=false;

function fit(){
const img=slides[current].querySelector('img');
if(img&&img.offsetHeight)root.style.height=img.offsetHeight+'px';
}

function show(i){
current=(i+slides.length)%slides.length;

slides.forEach((s,n)=>{
const on=n===current;
s.classList.toggle('active',on);
s.setAttribute('aria-hidden',on?'false':'true');
});

dots.forEach((d,n)=>{
const on=n===current;
d.classList.toggle('active',on);
if(on)d.setAttribute('aria-current','true');
else d.removeAttribute('aria-current');
});

fit();
}

function stop(){
if(timer){
clearInterval(timer);
timer=null;
}
}

function start(){
stop();
if(!reduced&&!document.hidden){
timer=setInterval(()=>show(current+1),DELAY);
}
}

function go(i){
show(i);
start();
}

prev?.addEventListener('click',()=>go(current-1));
next?.addEventListener('click',()=>go(current+1));

dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));

root.addEventListener('mouseenter',stop);
root.addEventListener('mouseleave',start);
root.addEventListener('focusin',stop);
root.addEventListener('focusout',start);

root.addEventListener('touchstart',e=>{
const t=e.changedTouches[0];
startX=t.clientX;
startY=t.clientY;
tracking=true;
stop();
},{passive:true});

root.addEventListener('touchend',e=>{
if(!tracking)return;
tracking=false;
const t=e.changedTouches[0];
const dx=t.clientX-startX;
const dy=t.clientY-startY;

if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){
show(current+(dx<0?1:-1));
}
start();
},{passive:true});

root.addEventListener('touchcancel',()=>{
tracking=false;
start();
},{passive:true});

document.addEventListener('visibilitychange',()=>{
document.hidden?stop():start();
});

slides.forEach(s=>s.querySelector('img')?.addEventListener('load',fit));

if('ResizeObserver'in window){
new ResizeObserver(fit).observe(root);
}else{
window.addEventListener('resize',fit);
}

show(0);
start();
})();

if('serviceWorker'in navigator){
window.addEventListener('load',()=>{
navigator.serviceWorker.register('/sw.js').catch(()=>{});
});
}
