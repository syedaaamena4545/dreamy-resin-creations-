 const $=id=>document.getElementById(id);
const WHATSAPP_NUMBER='919689326185';

// ===== PRODUCTS: yahan apne products add karo =====
// category dropdown ke naam jaisi hi likhna:
// Resin Jewellery | Resin Home Decor | Wall Clocks | Wedding & Nikah Gifts
// Rose Preservation | Personalised Gifts | Keychains
const products=[
{id:1,
 name:'Green & White Resin Wall Clock',
 category:'Wall Clocks',
 price:1799,
 desc:'Beautiful handmade Green & White Resin Wall Clock 💚 Size: 12 inches. Elegant silver embellishments, Roman numeral design. Perfect for home decor & gifting. Shipping charges extra.',
 images:[
  'https://ik.imagekit.io/hcidzzuvm/IMG_20261211_161104.png?tr=w-600,q-80',
  'https://ik.imagekit.io/hcidzzuvm/IMG_20261211_161008.jpg?tr=w-600,q-80'
 ],
 tag:'Handmade',
 customizable:false},
// naya product: upar wali entry copy karke id badlo (2,3,...), aur ek image ho toh images mein ek hi URL rakho
];

let cart=JSON.parse(localStorage.getItem('dreamy_cart')||'[]');
let currency=localStorage.getItem('dreamy_currency')||'INR';
let stamps=Number(localStorage.getItem('dreamy_stamps')||0);

const RATES={INR:1,USD:0.012,GBP:0.0095,EUR:0.011,AED:0.044,CAD:0.017,AUD:0.018};
const SYMBOLS={INR:'₹',USD:'$',GBP:'£',EUR:'€',AED:'AED ',CAD:'CA$',AUD:'A$'};
function money(inr){
const v=inr*(RATES[currency]||1);
return (SYMBOLS[currency]||'₹')+(currency==='INR'?Math.round(v):v.toFixed(2));
}

function save(){
localStorage.setItem('dreamy_cart',JSON.stringify(cart));
localStorage.setItem('dreamy_currency',currency);
}

// WHATSAPP ORDER SYSTEM
function sendWhatsAppOrder(items){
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

// PAYMENT (gateway approve hone ke baad yahan code jodna hai)
const PAYMENT_ENABLED=false;

function startPayment(items){
// Abhi gateway nahi hai, isliye WhatsApp par jaata hai.
// Razorpay ready hone par yahan payment ka code aayega.
sendWhatsAppOrder(items);
}

// CUSTOM PRODUCT ORDER (WhatsApp)
function orderCustomProduct(id){
const p=products.find(x=>x.id===id);
if(!p)return;
let m='Hello Dreamy Resin Creations! ♡\n';
m+='I would like to customize this product:\n\n';
m+=`Product: ${p.name}\n`;
m+=`Price: ${money(p.price)}\n\n`;
m+='My customization details (name / photo / colours / flowers / other):\n';
window.open('https://wa.me/'+WHATSAPP_NUMBER+'?text='+encodeURIComponent(m),'_blank','noopener,noreferrer');
}

// CHECKOUT: ready-made ek saath, custom alag
function checkoutCart(){
if(!cart.length)return alert('Your bag is empty.');
const ready=cart.filter(x=>!products.find(p=>p.id===x.id).customizable);
const custom=cart.filter(x=>products.find(p=>p.id===x.id).customizable);
if(ready.length)startPayment(ready);
custom.forEach(x=>orderCustomProduct(x.id));
}

// SINGLE PRODUCT ORDER
function orderSingleProduct(id){
const p=products.find(x=>x.id===id);
if(!p)return;

sendWhatsAppOrder([{id:p.id,qty:1}]);
}

// PRODUCT DETAIL VIEW (Meesho jaisa)
function closeProduct(){
const m=document.getElementById('pModal');
if(m)m.remove();
document.body.style.overflow='';
}

function openProduct(id){
const p=products.find(x=>x.id===id);
if(!p)return;
closeProduct();
const imgs=p.images||[p.image];
let i=0;

const m=document.createElement('div');
m.id='pModal';
m.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:10000;display:flex;align-items:flex-end;justify-content:center';
const arrow='position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.85);font-size:24px;cursor:pointer;';
m.innerHTML=`
<div style="background:#fff;width:100%;max-width:520px;max-height:92vh;overflow:auto;border-radius:18px 18px 0 0;position:relative">
<button id="pmClose" aria-label="Close" style="position:absolute;top:10px;right:10px;z-index:2;width:36px;height:36px;border:0;border-radius:50%;background:#fff;font-size:24px;cursor:pointer">×</button>
<div style="position:relative;background:#f5f5f5">
<img id="pmMain" src="${imgs[0]}" alt="${p.name}" style="width:100%;max-height:60vh;object-fit:contain;display:block">
${imgs.length>1?`<button id="pmPrev" aria-label="Previous photo" style="${arrow}left:8px">‹</button><button id="pmNext" aria-label="Next photo" style="${arrow}right:8px">›</button>`:''}
</div>
${imgs.length>1?`<div style="display:flex;gap:8px;padding:10px 14px">${imgs.map((u,n)=>`<img data-pm="${n}" src="${u}" alt="Photo ${n+1}" style="width:56px;height:56px;object-fit:cover;border-radius:8px;border:2px solid #ddd;cursor:pointer">`).join('')}</div>`:''}
<div style="padding:6px 16px 18px">
<h3 style="margin:6px 0">${p.name}</h3>
<div style="font-size:22px;font-weight:700;margin-bottom:8px">${money(p.price)}</div>
<p style="line-height:1.5">${p.desc}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
${p.customizable
?`<button class="button primary" id="pmCustom" style="flex:1">💬 Customize on WhatsApp</button>`
:`<button class="button" id="pmAdd" style="flex:1">＋ Add to bag</button><button class="button primary" id="pmPay" style="flex:1">Pay now</button>`}
</div>
</div>
</div>`;
document.body.appendChild(m);
document.body.style.overflow='hidden';

const main=m.querySelector('#pmMain');
function show(n){
i=(n+imgs.length)%imgs.length;
main.src=imgs[i];
m.querySelectorAll('[data-pm]').forEach(t=>{
t.style.borderColor=Number(t.dataset.pm)===i?'#6b2147':'#ddd';
});
}
show(0);

m.querySelectorAll('[data-pm]').forEach(t=>{t.onclick=()=>show(Number(t.dataset.pm));});
m.querySelector('#pmPrev')?.addEventListener('click',()=>show(i-1));
m.querySelector('#pmNext')?.addEventListener('click',()=>show(i+1));

let sx=0;
main.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;},{passive:true});
main.addEventListener('touchend',e=>{
const dx=e.changedTouches[0].clientX-sx;
if(Math.abs(dx)>40&&imgs.length>1)show(i+(dx<0?1:-1));
},{passive:true});

m.querySelector('#pmClose').onclick=closeProduct;
m.addEventListener('click',e=>{if(e.target===m)closeProduct();});
m.querySelector('#pmAdd')?.addEventListener('click',()=>{closeProduct();add(p.id);});
m.querySelector('#pmPay')?.addEventListener('click',()=>{startPayment([{id:p.id,qty:1}]);});
m.querySelector('#pmCustom')?.addEventListener('click',()=>orderCustomProduct(p.id));
}

document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProduct();});

function renderProducts(){
let q=$('search').value.toLowerCase();
let cat=$('category').value;

let list=products.filter(p=>
(cat==='all'||p.category.toLowerCase()===cat.toLowerCase())&&
(p.name+' '+p.desc).toLowerCase().includes(q)
);

$('productGrid').innerHTML=list.map(p=>`
<article class="product-card">
<div class="product-art" style="position:relative">
${p.tag?`<span class="tag">${p.tag}</span>`:''}
${(()=>{const imgs=p.images||[p.image];return `<img id="main-${p.id}" data-open="${p.id}" src="${imgs[0]}" alt="${p.name}" loading="lazy" style="width:100%;height:100%;object-fit:cover;cursor:pointer">`+(imgs.length>1?`<div style="position:absolute;left:8px;bottom:8px;display:flex;gap:6px">${imgs.map((u,i)=>`<img data-thumb="${p.id}" data-i="${i}" src="${u}" alt="Photo ${i+1}" style="width:40px;height:40px;object-fit:cover;border-radius:8px;border:2px solid #fff;cursor:pointer">`).join('')}</div>`:'');})()}
</div>
<div class="product-info">
<h3 data-open="${p.id}" style="cursor:pointer">${p.name}</h3>
<p>${p.desc}</p>
<div class="product-bottom">
<span class="price">${money(p.price)}</span>
${p.customizable
?`<button class="add-btn" data-custom="${p.id}">💬 Customize on WhatsApp</button>`
:`<button class="add-btn" data-add="${p.id}">＋ Add to bag</button>
<button class="add-btn" data-pay="${p.id}">Pay now</button>`}
</div>
</div>
</article>
`).join('')||'<p>No creations found. Try another search.</p>';

document.querySelectorAll('[data-add]').forEach(b=>{
b.onclick=()=>add(Number(b.dataset.add));
});

document.querySelectorAll('[data-open]').forEach(el=>{
el.onclick=()=>openProduct(Number(el.dataset.open));
});

document.querySelectorAll('[data-thumb]').forEach(t=>{
t.onclick=()=>{
const p=products.find(x=>x.id===Number(t.dataset.thumb));
const imgs=p.images||[p.image];
$('main-'+p.id).src=imgs[Number(t.dataset.i)];
};
});

document.querySelectorAll('[data-pay]').forEach(b=>{
b.onclick=()=>startPayment([{id:Number(b.dataset.pay),qty:1}]);
});

document.querySelectorAll('[data-custom]').forEach(b=>{
b.onclick=()=>orderCustomProduct(Number(b.dataset.custom));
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
cart=cart.filter(x=>products.some(p=>p.id===x.id));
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

$('checkoutBtn').textContent=PAYMENT_ENABLED?'Pay now':'💬 Order on WhatsApp';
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

$('checkoutBtn').onclick=checkoutCart;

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
