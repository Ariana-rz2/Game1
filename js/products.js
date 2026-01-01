// اسکریپت صفحه محصولات
document.addEventListener('DOMContentLoaded', function() {
    // فیلتر محصولات
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const sortSelect = document.getElementById('sortProducts');
    
    // فیلتر محصولات بر اساس دسته‌بندی
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // آپدیت دکمه فعال
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // نمایش/مخفی کردن محصولات
            productCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // مرتب‌سازی محصولات
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            const productsContainer = document.getElementById('productsContainer');
            const products = Array.from(productCards);
            
            // منطق مرتب‌سازی
            products.sort((a, b) => {
                if (sortValue === 'price-low') {
                    const priceA = parseFloat(a.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
                    const priceB = parseFloat(b.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
                    return priceA - priceB;
                } else if (sortValue === 'price-high') {
                    const priceA = parseFloat(a.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
                    const priceB = parseFloat(b.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
                    return priceB - priceA;
                } else if (sortValue === 'popular') {
                    const ratingA = parseFloat(a.querySelector('.product-rating span').textContent);
                    const ratingB = parseFloat(b.querySelector('.product-rating span').textContent);
                    return ratingB - ratingA;
                }
                return 0;
            });
            
            // چیدمان مجدد محصولات
            products.forEach(product => {
                productsContainer.appendChild(product);
            });
        });
    }
    
    // سبد خرید
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartClose = document.getElementById('cartClose');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // به‌روزرسانی نمایش سبد خرید
    function updateCartDisplay() {
        // تعداد آیتم‌ها
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = `(${totalItems})`;
        
        // محتوای سبد خرید
        cartItems.innerHTML = '';
        
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-cart"></i>
                    <p>سبد خرید شما خالی است</p>
                </div>
            `;
            cartTotal.textContent = '۰ تومان';
            return;
        }
        
        // محاسبه مجموع
        let total = 0;
        
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">${item.price.toLocaleString()} تومان</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn minus" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn plus" data-index="${index}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${index}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(cartItem);
        });
        
        cartTotal.textContent = `${total.toLocaleString()} تومان`;
        
        // اضافه کردن رویدادها برای دکمه‌های کمیت و حذف
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const isPlus = this.classList.contains('plus');
                
                if (isPlus) {
                    cart[index].quantity++;
                } else if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                }
                
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                cart.splice(index, 1);
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
            });
        });
    }
    
    // باز کردن سبد خرید
    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // بستن سبد خرید
    function closeCart() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // افزودن محصول به سبد خرید
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-title').textContent;
            const productPrice = parseInt(productCard.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
            const productImage = productCard.querySelector('.product-image img').src;
            
            // بررسی وجود محصول در سبد
            const existingItemIndex = cart.findIndex(item => item.id === productId);
            
            if (existingItemIndex >= 0) {
                cart[existingItemIndex].quantity++;
            } else {
                cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    image: productImage,
                    quantity: 1
                });
            }
            
            // ذخیره در localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // به‌روزرسانی نمایش
            updateCartDisplay();
            
            // باز کردن سبد خرید
            openCart();
            
            // نمایش پیام موفقیت
            showNotification(`${productName} به سبد خرید اضافه شد`, 'success');
        });
    });
    
    // رویدادهای سبد خرید
    if (cartClose) cartClose.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    
    // دکمه تسویه حساب
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length === 0) {
                showNotification('سبد خرید شما خالی است', 'error');
                return;
            }
            
            showNotification('در حال انتقال به صفحه پرداخت...', 'info');
            setTimeout(() => {
                alert('این یک دمو است! در نسخه کامل، به صفحه پرداخت هدایت می‌شوید.');
            }, 1000);
        });
    }
    
    // علاقه‌مندی محصولات
    const wishlistButtons = document.querySelectorAll('.product-wishlist');
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    wishlistButtons.forEach(button => {
        const productId = button.closest('.product-card').querySelector('.add-to-cart').getAttribute('data-product');
        
        // بررسی وجود محصول در علاقه‌مندی‌ها
        if (wishlist.includes(productId)) {
            button.innerHTML = '<i class="fas fa-heart"></i>';
        }
        
        button.addEventListener('click', function() {
            if (wishlist.includes(productId)) {
                // حذف از علاقه‌مندی‌ها
                wishlist = wishlist.filter(id => id !== productId);
                this.innerHTML = '<i class="far fa-heart"></i>';
                showNotification('از علاقه‌مندی‌ها حذف شد', 'info');
            } else {
                // افزودن به علاقه‌مندی‌ها
                wishlist.push(productId);
                this.innerHTML = '<i class="fas fa-heart"></i>';
                showNotification('به علاقه‌مندی‌ها اضافه شد', 'success');
            }
            
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        });
    });
    
    // نمایش جزئیات محصول
    const detailButtons = document.querySelectorAll('.product-details');
    
    detailButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-title').textContent;
            
           
            alert(`جزئیات محصول ${productName}\n\nاین یک دمو است! در نسخه کامل، modal با جزئیات کامل محصول نمایش داده می‌شود.`);
        });
    });
    
    // به‌روزرسانی اولیه نمایش سبد خرید
    updateCartDisplay();
});