const products = [
  {id:1,name:'Aero Chrono',price:249.00,desc:'Stainless steel case with leather strap.',img:'https://picsum.photos/seed/watch1/400/300'},
  {id:2,name:'Ocean Dive',price:329.00,desc:'Water resistant diver watch, 200m.',img:'https://picsum.photos/seed/watch2/400/300'},
  {id:3,name:'Classic Slim',price:179.00,desc:'Minimalist slim profile for everyday wear.',img:'https://picsum.photos/seed/watch3/400/300'},
  {id:4,name:'Pilot Pro',price:399.00,desc:'Pilot styling with luminous hands.',img:'https://picsum.photos/seed/watch4/400/300'},
  {id:5,name:'Urban Luxe',price:289.00,desc:'Polished finish and sapphire glass.',img:'https://picsum.photos/seed/watch5/400/300'},
  {id:6,name:'Heritage',price:499.00,desc:'Automatic movement and exhibition caseback.',img:'https://picsum.photos/seed/watch6/400/300'}
];

const $ = sel => document.querySelector(sel);
const productsEl = $('#products');
const modal = $('#productModal');
const modalBody = $('#modalBody');
const modalClose = $('#modalClose');
const cartBtn = $('#cartBtn');
const cartDrawer = $('#cartDrawer');
const closeCart = $('#closeCart');
const cartItemsEl = $('#cartItems');
const cartCount = $('#cartCount');
const cartTotal = $('#cartTotal');
const searchInput = $('#search');
const sortSelect = $('#sortSelect');

let cart = JSON.parse(localStorage.getItem('cart')||'{}');

function saveCart(){localStorage.setItem('cart',JSON.stringify(cart));renderCart();}

function renderProducts(list){
  productsEl.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('article');card.className='product';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <div class="muted">${p.desc}</div>
      <div class="meta">
        <div class="price">$${p.price.toFixed(2)}</div>
        <div>
          <button class="btn" data-id="${p.id}">View</button>
          <button class="btn primary" data-add="${p.id}">Add</button>
        </div>
      </div>`;
    productsEl.appendChild(card);
  });
}

function openModal(product){
  modalBody.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <img src="${product.img}" style="width:100%;border-radius:8px">
      <div>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <p class="price">$${product.price.toFixed(2)}</p>
        <div style="margin-top:1rem">
          <button class="btn primary" id="modalAdd" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    </div>`;
  modal.classList.remove('hidden');
}

function closeModal(){modal.classList.add('hidden');modalBody.innerHTML='';}

function addToCart(id, qty=1){
  const p = products.find(x=>x.id==id); if(!p) return;
  if(!cart[id]) cart[id]= {id:p.id,name:p.name,price:p.price,img:p.img,qty:0};
  cart[id].qty += qty; saveCart();
}

function removeFromCart(id){delete cart[id];saveCart();}

function changeQty(id, qty){
  if(!cart[id]) return; cart[id].qty = qty; if(cart[id].qty<=0) delete cart[id]; saveCart();
}

function renderCart(){
  cartItemsEl.innerHTML='';
  const ids = Object.keys(cart);
  let total=0, count=0;
  ids.forEach(id=>{
    const it = cart[id];
    total += it.price*it.qty; count += it.qty;
    const el = document.createElement('div'); el.className='cart-item';
    el.innerHTML = `
      <img src="${it.img}" alt="${it.name}">
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between"><strong>${it.name}</strong><span>$${(it.price*it.qty).toFixed(2)}</span></div>
        <div style="margin-top:.4rem;display:flex;gap:.5rem;align-items:center">
          <button class="btn" data-dec="${it.id}">-</button>
          <div>${it.qty}</div>
          <button class="btn" data-inc="${it.id}">+</button>
          <button class="btn" data-rem="${it.id}">Remove</button>
        </div>
      </div>`;
    cartItemsEl.appendChild(el);
  });
  cartCount.textContent = count;
  cartTotal.textContent = total.toFixed(2);
}

// events
productsEl.addEventListener('click', e=>{
  const idView = e.target.dataset.id; const idAdd = e.target.dataset.add;
  if(idView){ const p = products.find(x=>x.id==idView); openModal(p); }
  if(idAdd){ addToCart(Number(idAdd)); }
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });

document.addEventListener('click', e=>{
  if(e.target.id==='modalAdd'){ addToCart(Number(e.target.dataset.id)); closeModal(); }
  if(e.target.dataset.inc){ changeQty(e.target.dataset.inc, cart[e.target.dataset.inc].qty+1); }
  if(e.target.dataset.dec){ changeQty(e.target.dataset.dec, cart[e.target.dataset.dec].qty-1); }
  if(e.target.dataset.rem){ removeFromCart(e.target.dataset.rem); }
});

cartBtn.addEventListener('click', ()=>cartDrawer.classList.toggle('hidden'));
closeCart.addEventListener('click', ()=>cartDrawer.classList.add('hidden'));

searchInput.addEventListener('input', ()=>{
  const q = searchInput.value.toLowerCase();
  renderProducts(products.filter(p=>p.name.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)));
});

sortSelect.addEventListener('change', ()=>{
  const v = sortSelect.value; let arr = [...products];
  if(v==='price-asc') arr.sort((a,b)=>a.price-b.price);
  if(v==='price-desc') arr.sort((a,b)=>b.price-a.price);
  if(v==='name-asc') arr.sort((a,b)=>a.name.localeCompare(b.name));
  renderProducts(arr);
});

// checkout placeholder
$('#checkoutBtn').addEventListener('click', ()=>{
  if(Object.keys(cart).length===0){ alert('Cart is empty'); return; }
  alert('Checkout placeholder — implement payment integration for production.');
});

// init
document.getElementById('year').textContent = new Date().getFullYear();
renderProducts(products);
renderCart();
