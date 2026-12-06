const WHATSAPP_NUMBER = "233536405605";
const money = n => new Intl.NumberFormat("en-GH",{style:"currency",currency:"GHS",maximumFractionDigits:2}).format(n);
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("luxeCart") || "[]");
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
function saveCart(){localStorage.setItem("luxeCart",JSON.stringify(cart));renderCart();}
function getProduct(id){return PRODUCTS.find(p=>p.id===id);}
function normalizeSearch(value){
  return (value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/['’]/g,"").replace(/[^a-z0-9]+/g," ").trim()
    .replace(/\bfragrances?\b/g," ").replace(/\bperfumes?\b/g," ").replace(/\s+/g," ").trim();
}
function renderProducts(){
  const term=normalizeSearch(searchInput.value||"");
  const terms=term.split(" ").filter(Boolean);
  let requestedCategory=activeCategory;
  if(terms.includes("men")) requestedCategory="Men's";
  if(terms.includes("women")||terms.includes("womens")) requestedCategory="Women's";
  let list=PRODUCTS.filter(p=>{
    if(requestedCategory!=="All" && p.category!==requestedCategory) return false;
    if(terms.length===0) return true;
    const haystack=normalizeSearch([p.name,p.brand,p.category,p.description].join(" "));
    return terms.every(t=>haystack.includes(t));
  });
  const sort=document.getElementById("sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);
  if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=list.map(p=>`<article class="product-card">
    <div class="product-image-wrap" data-view="${p.id}">
      ${p.image ? `<img src="${p.image}" alt="${p.brand} ${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.hidden=false">` : ""}
      <div class="product-placeholder" ${p.image ? "hidden" : ""}><span>LUXE BEAUTY GH</span><strong>${p.name}</strong><small>PRODUCT PHOTO TO BE ADDED</small></div>
      <span class="product-tag">${p.tag||p.category}</span>
    </div>
    <div class="product-info"><span class="product-category">${p.brand} · ${p.category}</span><h3>${p.name}</h3><p>${p.size||""}</p><span class="price">${money(p.price)}</span></div>
    <button class="quick-add" data-add="${p.id}">ADD TO BAG +</button></article>`).join("");
  emptyState.hidden=list.length!==0;
  emptyState.innerHTML=list.length===0
    ? `No fragrances match your search. <button type="button" class="clear-search" id="clearSearch">Clear search</button>`
    : "";
}
function addToCart(id,qty=1){const found=cart.find(i=>i.id===id);if(found)found.qty+=qty;else cart.push({id,qty});saveCart();openCart();}
function renderCart(){
  const count=cart.reduce((s,i)=>s+i.qty,0);document.getElementById("cartCount").textContent=count;
  const items=cart.map(i=>({...i,product:getProduct(i.id)})).filter(i=>i.product);
  document.getElementById("cartItems").innerHTML=items.length?items.map(i=>`<div class="cart-row"><img src="${i.product.image}" alt=""><div><h4>${i.product.name}</h4><small>${i.product.brand} · ${money(i.product.price)}</small><div class="qty-controls"><button data-qty="${i.id}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-delta="1">+</button></div></div><button class="remove-item" data-remove="${i.id}" aria-label="Remove ${i.product.name}">×</button></div>`).join(""):'<p class="cart-empty">Your bag is waiting for something special.</p>';
  const total=items.reduce((s,i)=>s+i.product.price*i.qty,0);document.getElementById("cartSubtotal").textContent=money(total);
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartOverlay").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartOverlay").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");}
function showProduct(id){
 const p=getProduct(id);if(!p)return;
 document.getElementById("modalContent").innerHTML=`<div class="modal-layout"><img src="${p.image}" alt="${p.brand} ${p.name}"><div><span class="detail-label">${p.brand} · ${p.category}</span><h2>${p.name}</h2><span class="detail-label">${p.size||""}</span><div class="modal-price">${money(p.price)}</div><p>${p.description}</p><p>Availability and delivery details will be confirmed personally when you order.</p><button class="button button-gold" data-add="${p.id}">ADD TO BAG ↗</button></div></div>`;
 document.getElementById("productModal").classList.add("open");document.getElementById("productModal").setAttribute("aria-hidden","false");
 history.replaceState(null,"",`?product=${encodeURIComponent(id)}`);
}
function closeProduct(){document.getElementById("productModal").classList.remove("open");document.getElementById("productModal").setAttribute("aria-hidden","true");history.replaceState(null,"",location.pathname+location.hash);}
function whatsappOrder(){
 if(!cart.length){alert("Your bag is empty. Add a fragrance first.");return;}
 const lines=cart.map(i=>{const p=getProduct(i.id);return p?`• ${p.name} (${p.brand}) x${i.qty} — ${money(p.price*i.qty)}`:"";}).filter(Boolean);
 const total=cart.reduce((s,i)=>s+(getProduct(i.id)?.price||0)*i.qty,0);
 const msg=`Hello Luxe Beauty GH! I'd like to place an order:\n\n${lines.join("\n")}\n\nSubtotal: ${money(total)}\n\nPlease confirm availability, delivery fee and payment details. Thank you.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
}
document.addEventListener("click",e=>{
 const add=e.target.closest("[data-add]");if(add){e.preventDefault();if(document.getElementById("productModal").classList.contains("open"))closeProduct();addToCart(add.dataset.add);return;}
 const view=e.target.closest("[data-view]");if(view){showProduct(view.dataset.view);return;}
 const filter=e.target.closest("[data-filter]");if(filter){activeCategory=filter.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===filter));renderProducts();return;}
 const categoryLink=e.target.closest("[data-category-link]");if(categoryLink){activeCategory=categoryLink.dataset.categoryLink;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeCategory));renderProducts();return;}
 const qty=e.target.closest("[data-qty]");if(qty){const item=cart.find(i=>i.id===qty.dataset.qty);if(item){item.qty+=Number(qty.dataset.delta);if(item.qty<=0)cart=cart.filter(i=>i.id!==item.id);saveCart();}return;}
 const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(i=>i.id!==remove.dataset.remove);saveCart();return;}
});
searchInput.addEventListener("input",renderProducts);
emptyState.addEventListener("click",e=>{if(e.target.id==="clearSearch"){searchInput.value="";activeCategory="All";document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderProducts();}});
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartOverlay").addEventListener("click",closeCart);
document.getElementById("continueShopping").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",whatsappOrder);
document.getElementById("modalClose").addEventListener("click",closeProduct);
document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")closeProduct();});
document.getElementById("searchFocus").addEventListener("click",()=>{document.getElementById("shop").scrollIntoView();searchInput.focus();});
const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
function setMenu(open){
 mainNav.classList.toggle("show",open);
 menuToggle.setAttribute("aria-expanded",String(open));
 menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu");
 menuToggle.textContent=open?"✕":"☰";
}
menuToggle.addEventListener("click",()=>setMenu(!mainNav.classList.contains("show")));
mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("click",e=>{if(mainNav.classList.contains("show")&&!e.target.closest(".site-header"))setMenu(false);});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mainNav.classList.contains("show")){setMenu(false);menuToggle.focus();}});
window.matchMedia("(min-width:651px)").addEventListener("change",e=>{if(e.matches)setMenu(false);});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
const initialProduct=new URLSearchParams(location.search).get("product");if(initialProduct&&getProduct(initialProduct))showProduct(initialProduct);
