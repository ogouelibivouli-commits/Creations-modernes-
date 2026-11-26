const money = n => new Intl.NumberFormat("fr-FR").format(n) + " FCFA";
const fallbackProducts = [
  {id:1,name:"Vase décoratif",description:"Vase élégant pour salon et salle à manger.",price_xaf:15000,image_url:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80"},
  {id:2,name:"Lampe de table",description:"Éclairage doux pour une ambiance chaleureuse.",price_xaf:28000,image_url:"https://images.unsplash.com/photo-1507300550804-7e1b7b9a9a9b?auto=format&fit=crop&w=900&q=80"},
  {id:3,name:"Coussin design",description:"Coussin décoratif au style contemporain.",price_xaf:8500,image_url:"https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80"}
];
let products = [], cart = [];
const $ = s => document.querySelector(s);
function renderProducts(){
  $("#products").innerHTML = products.map(p => `<article class="product-card"><img src="${p.image_url || fallbackProducts[0].image_url}" alt="${p.name}" loading="lazy"><div class="product-info"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description || "")}</p><div class="product-bottom"><span class="price">${money(Number(p.price_xaf))}</span><button class="add-button" data-add="${p.id}">Ajouter au panier</button></div></div></article>`).join("");
  $("#product-count").textContent = products.length + " articles";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderCart(){
  $("#cart-count").textContent = cart.reduce((n,x)=>n+x.qty,0);
  $("#cart-items").innerHTML = cart.length ? cart.map(x=>`<div class="cart-line"><span>${escapeHtml(x.name)} × ${x.qty}<br><b>${money(x.price_xaf*x.qty)}</b></span><span><button data-remove="${x.id}">Retirer</button></span></div>`).join("") : '<p class="muted">Votre panier est vide.</p>';
  $("#cart-total").textContent = money(cart.reduce((n,x)=>n+x.price_xaf*x.qty,0));
}
function openCart(){document.body.classList.add("cart-open");}
function closeCart(){document.body.classList.remove("cart-open");}
$("#products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>String(x.id)===b.dataset.add);if(!p)return;const line=cart.find(x=>x.id===p.id);line?line.qty++:cart.push({...p,qty:1});renderCart();openCart();});
$("#cart-items").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>String(x.id)!==b.dataset.remove);renderCart();});
$("#open-cart").addEventListener("click",openCart);$("#close-cart").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkout-form").addEventListener("submit",async e=>{
  e.preventDefault();const msg=$("#checkout-message");if(!cart.length){msg.textContent="Ajoutez d'abord un article à votre panier.";return;}
  const f=new FormData(e.currentTarget);const payload={customer_name:f.get("customer_name"),phone:f.get("phone"),city:f.get("city"),address:f.get("address"),payment_method:f.get("payment_method"),items:cart.map(x=>({product_id:x.id,name:x.name,quantity:x.qty,unit_price_xaf:x.price_xaf})),total_xaf:cart.reduce((n,x)=>n+x.price_xaf*x.qty,0)};
  msg.textContent="Envoi de votre commande…";
  try{const r=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw new Error(data.error||"Impossible d'envoyer la commande.");msg.textContent="Commande enregistrée (n° "+data.order_id+"). Nous vous contacterons pour confirmer le paiement et la livraison.";cart=[];renderCart();e.currentTarget.reset();}
  catch(err){msg.textContent=err.message+" Vous pouvez aussi nous contacter sur WhatsApp.";}
});
async function init(){try{const r=await fetch("/api/products");if(!r.ok)throw new Error();const d=await r.json();products=d.products?.length?d.products:fallbackProducts;}catch{products=fallbackProducts;}renderProducts();renderCart();}
init();