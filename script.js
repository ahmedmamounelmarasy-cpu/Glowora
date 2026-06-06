const products = [
    { id: 1, name: 'أحمر شفاه مات', category: 'lipstick', categoryName: 'أحمر الشفاه', description: 'أحمر شفاه طويل الأمد بتركيبة مات ناعمة', price: 250, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#F7B6C8', '#D4AF37', '#1C1C1C', '#F5E6E0'] },
    { id: 2, name: 'كريم أساس طبيعي', category: 'foundation', categoryName: 'كريم أساس', description: 'كريم أساس يمنحك إطلالة طبيعية ومشرقة', price: 450, image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#F5E6E0', '#E8D5CE', '#D9C5BC', '#C9B4A9'] },
    { id: 3, name: 'لوحة أظلال عيون', category: 'eyeshadow', categoryName: 'أظلال العيون', description: 'لوحة أظلال عيون ب18 لونًا متنوعًا', price: 380, image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#F7B6C8', '#D4AF37', '#1C1C1C', '#F5E6E0'] },
    { id: 4, name: 'ماسكارا فولوم', category: 'mascara', categoryName: 'ماسكارا', description: 'ماسكارا تضاعف حجم الرموش بشكل طبيعي', price: 200, image: 'https://images.unsplash.com/photo-1631730163920-4b033585d960?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#1C1C1C', '#2D2D2D', '#3D3D3D'] },
    { id: 5, name: 'أحمر شفاه لامع', category: 'lipstick', categoryName: 'أحمر الشفاه', description: 'أحمر شفاه بلمسة لامعة وغنية بالترطيب', price: 280, image: 'https://images.unsplash.com/photo-1631214524020-9e279a6198d3?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#F7B6C8', '#D4AF37', '#1C1C1C'] },
    { id: 6, name: 'كريم أساس كامل', category: 'foundation', categoryName: 'كريم أساس', description: 'كريم أساس عالي التغطية وطويل الأمد', price: 520, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#F5E6E0', '#E8D5CE', '#D9C5BC', '#C9B4A9'] },
    { id: 7, name: 'أظلال عيون ميتاليك', category: 'eyeshadow', categoryName: 'أظلال العيون', description: 'أظلال عيون بلمسة ميتاليك مذهلة', price: 320, image: 'https://images.unsplash.com/photo-1590156876447-9183b92efc40?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#D4AF37', '#F7B6C8', '#1C1C1C'] },
    { id: 8, name: 'ماسكارا واتر بروف', category: 'mascara', categoryName: 'ماسكارا', description: 'ماسكارا مضادة للماء وثابت طويل', price: 230, image: 'https://images.unsplash.com/photo-1634252582996-4e243738b946?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#1C1C1C', '#2D2D2D'] },
    { id: 9, name: 'بلاشر طبيعي', category: 'blush', categoryName: 'بلاشر', description: 'بلاشر يعطي خدودك لونًا طبيعيًا ومشرقًا', price: 190, image: 'https://images.unsplash.com/photo-1522335789770-fe7790f6a125?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#F7B6C8', '#E89AB1', '#F5E6E0'] },
    { id: 10, name: 'بودرة مثبتة', category: 'powder', categoryName: 'بودرة', description: 'بودرة مثبتة تثابت مكياجك طوال اليوم', price: 260, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#F5E6E0', '#E8D5CE'] },
    { id: 11, name: 'آي لينر مائي', category: 'eyeliner', categoryName: 'آي لينر', description: 'آي لينر مائي سهل التطبيق وثابت طويل', price: 210, image: 'https://images.unsplash.com/photo-1617898361517-1631e652b855?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#1C1C1C', '#2D2D2D'] },
    { id: 12, name: 'تنت شفاه', category: 'lipstick', categoryName: 'أحمر الشفاه', description: 'تنت شفاه طويل الأمد بلون طبيعي', price: 180, image: 'https://images.unsplash.com/photo-1616137466211-f939a425e539?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#F7B6C8', '#D4AF37'] },
    { id: 13, name: 'كونسيلر عالي التغطية', category: 'foundation', categoryName: 'كريم أساس', description: 'كونسيلر يخفي العيوب والهالات السوداء', price: 300, image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#F5E6E0', '#E8D5CE', '#D9C5BC'] },
    { id: 14, name: 'بودرة برونز', category: 'bronzer', categoryName: 'برونزر', description: 'بودرة برونز تعطي وجنتك توهجًا صحيًا', price: 240, image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#D4AF37', '#C9A22E'] },
    { id: 15, name: 'ماسكارا لانثينغ', category: 'mascara', categoryName: 'ماسكارا', description: 'ماسكارا تطيل الرموش بشكل طبيعي', price: 220, image: 'https://images.unsplash.com/photo-1597223558027-0e4e072d7cbe?w=600&auto=format&fit=crop', rating: 5, isNew: true, shades: ['#1C1C1C'] },
    { id: 16, name: 'بالم شفاه مرطب', category: 'lipstick', categoryName: 'أحمر الشفاه', description: 'بالم شفاه مرطب يحمي الشفاه من الجفاف', price: 120, image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&auto=format&fit=crop', rating: 4, isNew: false, shades: ['#F5E6E0', '#F7B6C8'] }
];

let cart = [];
let wishlist = [];
let orders = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    const savedCart = localStorage.getItem('glowora_cart');
    if (savedCart) cart = JSON.parse(savedCart);
    
    const savedWishlist = localStorage.getItem('glowora_wishlist');
    if (savedWishlist) wishlist = JSON.parse(savedWishlist);
    
    const savedOrders = localStorage.getItem('glowora_orders');
    if (savedOrders) orders = JSON.parse(savedOrders);
    
    setTimeout(() => {
        document.getElementById('loadingScreen').classList.add('hidden');
    }, 2000);
    
    renderProducts(products, 'productsGrid');
    renderNewArrivals();
    updateCart();
    updateWishlist();
    setupEventListeners();
    setupScrollAnimations();
});

function renderProducts(productList, containerId) {
    const grid = document.getElementById(containerId);
    grid.innerHTML = productList.map((product, index) => `
        <div class="product-card scroll-reveal" data-id="${product.id}" style="animation-delay: ${index * 0.1}s">
            ${product.isNew ? '<span class="product-badge">جديد</span>' : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
                <div class="product-quick-actions">
                    <button onclick="openProductModal(${product.id})" title="عرض سريع">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button onclick="toggleWishlist(${product.id})" title="إضافة للمفضلة">
                        <i class="${wishlist.find(p => p.id === product.id) ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button onclick="addToCart(${product.id})" title="إضافة للسلة">
                        <i class="fas fa-shopping-bag"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.categoryName}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    ${Array(5).fill().map((_, i) => '<i class="fas fa-star"></i>').join('')}
                    <span>(${product.rating})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">${product.price} ج.م</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-plus"></i>
                        إضافة
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function renderNewArrivals() {
    const newArrivals = products.filter(p => p.isNew);
    renderProducts(newArrivals, 'newArrivalsGrid');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showNotification('تم إضافة المنتج للسلة');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotalPrice');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;
    cartTotal.textContent = totalPrice + ' ج.م';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">السلة فارغة</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${item.price} ج.م</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    localStorage.setItem('glowora_cart', JSON.stringify(cart));
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const index = wishlist.findIndex(item => item.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification('تم إزالة المنتج من المفضلة');
    } else {
        wishlist.push(product);
        showNotification('تم إضافة المنتج للمفضلة');
    }
    
    updateWishlist();
    renderProducts(getFilteredProducts(), 'productsGrid');
    renderNewArrivals();
}

function updateWishlist() {
    const wishlistCount = document.getElementById('wishlistCount');
    const wishlistItems = document.getElementById('wishlistItems');

    wishlistCount.textContent = wishlist.length;

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="empty-wishlist">المفضلة فارغة</p>';
    } else {
        wishlistItems.innerHTML = wishlist.map(item => `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">
                </div>
                <div class="wishlist-item-details">
                    <div class="wishlist-item-name">${item.name}</div>
                    <div class="wishlist-item-price">${item.price} ج.م</div>
                </div>
                <button class="wishlist-item-remove" onclick="toggleWishlist(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    localStorage.setItem('glowora_wishlist', JSON.stringify(wishlist));
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover;">
        </div>
        <div class="modal-info">
            <div class="modal-category">${product.categoryName}</div>
            <h2 class="modal-name">${product.name}</h2>
            <div class="modal-rating">
                <div class="stars">
                    ${Array(5).fill().map((_, i) => '<i class="fas fa-star"></i>').join('')}
                </div>
                <span>(${product.rating})</span>
            </div>
            <div class="modal-price">${product.price} ج.م</div>
            <p class="modal-description">${product.description}</p>
            <div class="shade-selector">
                <h4>اختر اللون:</h4>
                <div class="shades">
                    ${product.shades.map((shade, i) => `
                        <div class="shade ${i === 0 ? 'selected' : ''}" style="background-color: ${shade}" onclick="selectShade(this)"></div>
                    `).join('')}
                </div>
            </div>
            <div class="modal-actions">
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}); closeProductModal();">
                    <i class="fas fa-shopping-bag"></i>
                    إضافة للسلة
                </button>
                <button class="wishlist-btn-modal" onclick="toggleWishlist(${product.id})">
                    <i class="${wishlist.find(p => p.id === product.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
        </div>
    `;

    modal.classList.add('active');
}

function selectShade(element) {
    document.querySelectorAll('.shade').forEach(s => s.classList.remove('selected'));
    element.classList.add('selected');
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('active');
}

function getFilteredProducts() {
    let filtered = products;
    
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    
    return filtered.sort((a, b) => b.rating - a.rating);
}

function applyFilters() {
    renderProducts(getFilteredProducts(), 'productsGrid');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #D4AF37 0%, #C9A22E 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 700;
        animation: slideInLeft 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

function setupEventListeners() {
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('navLinks').classList.toggle('active');
    });
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            applyFilters();
        });
    });
    
    document.getElementById('searchBtn').addEventListener('click', () => {
        document.getElementById('searchModal').classList.add('active');
        document.getElementById('searchInput').focus();
    });
    
    document.getElementById('searchClose').addEventListener('click', () => {
        document.getElementById('searchModal').classList.remove('active');
    });
    
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const results = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
        const resultsContainer = document.getElementById('searchResults');

        if (query && results.length) {
            resultsContainer.innerHTML = results.map(p => `
                <div class="search-result-item" onclick="openProductModal(${p.id}); document.getElementById('searchModal').classList.remove('active');">
                    <img src="${p.image}" alt="${p.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 8px;">
                    <span>${p.name} - ${p.price} ج.م</span>
                </div>
            `).join('');
        } else {
            resultsContainer.innerHTML = '';
        }
    });
    
    document.getElementById('cartBtn').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.add('active');
    });
    
    document.getElementById('cartClose').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('active');
    });
    
    document.getElementById('cartOverlay').addEventListener('click', () => {
        document.getElementById('cartSidebar').classList.remove('active');
    });
    
    document.getElementById('wishlistBtn').addEventListener('click', () => {
        document.getElementById('wishlistSidebar').classList.add('active');
    });
    
    document.getElementById('wishlistClose').addEventListener('click', () => {
        document.getElementById('wishlistSidebar').classList.remove('active');
    });
    
    document.getElementById('wishlistOverlay').addEventListener('click', () => {
        document.getElementById('wishlistSidebar').classList.remove('active');
    });
    
    document.getElementById('modalClose').addEventListener('click', closeProductModal);
    document.getElementById('modalOverlay').addEventListener('click', closeProductModal);
    
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length > 0) {
            openCheckout();
        } else {
            showNotification('السلة فارغة!');
        }
    });

    document.getElementById('checkoutClose').addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('active');
    });

    document.getElementById('checkoutOverlay').addEventListener('click', () => {
        document.getElementById('checkoutModal').classList.remove('active');
    });

    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
        e.preventDefault();
        placeOrder();
    });

    document.getElementById('orderHistoryLink').addEventListener('click', (e) => {
        e.preventDefault();
        openOrderHistory();
    });
    
    document.getElementById('orderHistoryClose').addEventListener('click', () => {
        document.getElementById('orderHistoryModal').classList.remove('active');
    });
    
    document.getElementById('orderHistoryOverlay').addEventListener('click', () => {
        document.getElementById('orderHistoryModal').classList.remove('active');
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.getElementById('navLinks').classList.remove('active');
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function openCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotalPrice = document.getElementById('checkoutTotalPrice');

    checkoutItems.innerHTML = cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-icon">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 10px;">
            </div>
            <div class="checkout-item-details">
                <div class="checkout-item-name">${item.name}</div>
                <div class="checkout-item-price-qty">
                    <span>${item.price} ج.م</span>
                    <span>× ${item.quantity}</span>
                </div>
            </div>
        </div>
    `).join('');

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    checkoutTotalPrice.textContent = totalPrice + ' ج.م';

    checkoutModal.classList.add('active');
}

function placeOrder() {
    const name = document.getElementById('checkoutName').value;
    const phone = document.getElementById('checkoutPhone').value;
    const address = document.getElementById('checkoutAddress').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    
    const order = {
        id: 'ORDER-' + Date.now(),
        customer: { name, phone, address },
        items: [...cart],
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        paymentMethod: paymentMethod,
        date: new Date().toLocaleString('ar-EG'),
        status: 'pending'
    };
    
    orders.unshift(order);
    localStorage.setItem('glowora_orders', JSON.stringify(orders));
    
    showNotification('تم تأكيد الطلب بنجاح! سنتصل بك قريبًا!');
    
    cart = [];
    updateCart();
    
    document.getElementById('checkoutModal').classList.remove('active');
    document.getElementById('cartSidebar').classList.remove('active');
    
    document.getElementById('checkoutForm').reset();
}

function openOrderHistory() {
    const orderHistoryModal = document.getElementById('orderHistoryModal');
    const orderHistoryBody = document.getElementById('orderHistoryBody');

    if (orders.length === 0) {
        orderHistoryBody.innerHTML = `
            <div class="empty-orders">
                <i class="fas fa-box-open"></i>
                <h3>لا توجد طلبات بعد</h3>
                <p>قومي بإجراء طلبك الأول الآن!</p>
            </div>
        `;
    } else {
        orderHistoryBody.innerHTML = orders.map(order => {
            let paymentIcon = 'fa-money-bill-wave';
            let paymentLabel = 'الدفع عند الاستلام';
            if (order.paymentMethod === 'card') {
                paymentIcon = 'fa-credit-card';
                paymentLabel = 'بطاقة ائتمان / خصم';
            } else if (order.paymentMethod === 'wallet') {
                paymentIcon = 'fa-wallet';
                paymentLabel = 'محفظة إلكترونية';
            }

            let statusLabel = 'قيد الانتظار';
            let statusClass = 'status-pending';
            if (order.status === 'processing') {
                statusLabel = 'تجهيز الطلب';
                statusClass = 'status-processing';
            } else if (order.status === 'out-for-delivery') {
                statusLabel = 'خرج للتوصيل';
                statusClass = 'status-out-for-delivery';
            } else if (order.status === 'delivered') {
                statusLabel = 'تم التسليم';
                statusClass = 'status-delivered';
            }

            return `
                <div class="order-item">
                    <div class="order-header">
                        <div class="order-number">${order.id}</div>
                        <div class="order-date">${order.date}</div>
                    </div>
                    <div class="order-customer-info">
                        <div><i class="fas fa-user"></i> ${order.customer.name}</div>
                        <div><i class="fas fa-phone"></i> ${order.customer.phone}</div>
                        <div><i class="fas fa-map-marker-alt"></i> ${order.customer.address}</div>
                    </div>
                    <div class="order-items">
                        <h4>المنتجات</h4>
                        ${order.items.map(item => `
                            <div class="order-product-item">
                                <div class="order-product-icon">
                                    <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 12px;">
                                </div>
                                <div class="order-product-details">
                                    <div class="order-product-name">${item.name}</div>
                                    <div class="order-product-qty-price">
                                        <span>× ${item.quantity}</span>
                                        <span>${item.price} ج.م</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="order-footer">
                        <div class="order-payment-method">
                            <i class="fas ${paymentIcon}"></i>
                            <span>${paymentLabel}</span>
                        </div>
                        <span class="status-badge ${statusClass}">${statusLabel}</span>
                        <div class="order-total">${order.total} ج.م</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    orderHistoryModal.classList.add('active');
}

function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.scroll-reveal, .category-card, .testimonial-card').forEach(el => {
        observer.observe(el);
    });
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInLeft {
        from { opacity: 0; transform: translateX(100px); }
        to { opacity: 1; transform: translateX(0); }
    }
    @keyframes slideOutRight {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(100px); }
    }
`;
document.head.appendChild(style);
