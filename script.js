// ===== اللغة =====
const langBtn = document.getElementById('lang-btn');
let isEnglish = false;

if(langBtn){
  langBtn.addEventListener('click', () => {
    isEnglish = !isEnglish;
    document.documentElement.lang = isEnglish ? 'en' : 'ar';
    
    document.querySelectorAll('h2').forEach(h2 => {
      if(isEnglish) h2.innerText = h2.innerText.includes('منتجات') ? 'Our Products' : 'Your Cart';
      else h2.innerText = h2.innerText.includes('Products') ? 'منتجاتنا' : 'سلة مشترياتك';
    });
    
    document.querySelectorAll('.btn').forEach(btn => {
      if(isEnglish) btn.innerText = btn.innerText.includes('تسوق') ? 'Shop Now' : 'Checkout';
      else btn.innerText = btn.innerText.includes('Shop') ? 'تسوق الآن' : 'إتمام الدفع';
    });
  });
}

// ===== المنتجات =====
const products = [
  { id: 1, nameAr: " baraa prodect ", nameEn: "Product 1", price: 25 },
  { id: 2, nameAr: " babaa prodect ", nameEn: "Product 2", price: 75 },
  { id: 3, nameAr: " baraa prodect ", nameEn: "Product 3", price: 125 },
  { id: 4, nameAr: " baraa product ", nameEn: "Product 3", price: 150 }
];

// عرض المنتجات
const productList = document.getElementById('product-list');
if(productList){
  products.forEach(prod => {
    const div = document.createElement('div');
    div.classList.add('product-item');
    div.innerHTML = `
      <h3>${isEnglish ? prod.nameEn : prod.nameAr}</h3>
      <p>Price: ${prod.price}$</p>
      <button onclick="addToCart(${prod.id})">${isEnglish ? 'Add to Cart' : 'أضف إلى السلة'}</button>
    `;
    productList.appendChild(div);
  });
}

// ===== سلة المشتريات =====
let cart = [];

function addToCart(id){
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart(){
  const cartItems = document.getElementById('cart-items');
  const totalPrice = document.getElementById('total-price');
  if(cartItems && totalPrice){
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
      total += item.price;
      const div = document.createElement('div');
      div.innerText = `${isEnglish ? item.nameEn : item.nameAr} - $${item.price}`;
      cartItems.appendChild(div);
    });
    totalPrice.innerText = `${isEnglish ? 'Total:' : 'المجموع:'} $${total}`;
  }
}
