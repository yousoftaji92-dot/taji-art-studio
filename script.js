const products = [
    { id: 1, name: "خودکار ژل فانتزی پاستلی", price: 18000, image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=500" },
    { id: 2, name: "دفتر یادداشت جلد سخت طرح‌دار", price: 55000, image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500" },
    { id: 3, name: "ست مداد رنگی حرفه‌ای ۲۴ رنگ", price: 125000, image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500" },
    { id: 4, name: "ماژیک هایلایتر نئونی (بسته ۴ عددی)", price: 45000, image: "https://images.unsplash.com/photo-15656891572ef-0ce6676151c0?w=500" },
    { id: 5, name: "اتود (مداد نوکی) فلزی مهندسی", price: 85000, image: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500" },
    { id: 6, name: "کیف لوازم‌التحریر پارچه‌ای شیک", price: 95000, image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=500" }
];

let cart = [];
let currentUser = JSON.parse(localStorage.getItem('penland_logged_in')) || null;

// المان‌ها
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const authModal = document.getElementById('authModal');
const openLoginBtn = document.getElementById('openLoginBtn');
const userArea = document.getElementById('userArea');
const cartItemsContainer = document.getElementById('cartItems');
const totalPriceEl = document.getElementById('totalPrice');
const cartCountEl = document.getElementById('cartCount');
const searchInput = document.getElementById('searchInput');

// نمایش محصولات
function displayProducts(items) {
    productGrid.innerHTML = '';
    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div>
                    <h3>${product.name}</h3>
                    <div class="product-price">${product.price.toLocaleString()} تومان</div>
                </div>
                <button class="btn-add" onclick="addToCart(${product.id})">افزودن به سبد خرید</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// مدیریت سبد خرید
window.addToCart = (id) => {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
};

function updateCart() {
    cartCountEl.textContent = cart.length;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="color: #6b7280; text-align: center;">سبد خرید شما خالی است.</p>';
        totalPriceEl.textContent = '0';
        return;
    }

    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price;
        const itemDiv = document.createElement('div');
        itemDiv.style.cssText = "display: flex; justify-content: space-between; margin-bottom: 12px; border-bottom: 1px solid #f3f4f6; padding-bottom: 8px;";
        itemDiv.innerHTML = `<span>${item.name}</span><span style="font-weight: 600;">${item.price.toLocaleString()} تومان</span>`;
        cartItemsContainer.appendChild(itemDiv);
    });
    totalPriceEl.textContent = total.toLocaleString();
}

// ثبت سفارش
document.getElementById('checkoutBtn').onclick = () => {
    if (!currentUser) {
        alert("لطفاً ابتدا وارد حساب کاربری خود شوید!");
        cartModal.style.display = "none";
        authModal.style.display = "block";
        return;
    }
    if (cart.length === 0) {
        alert("سبد خرید شما خالی است!");
        return;
    }

    // ذخیره سفارش در حافظه مرورگر برای کاربر فعلی
    let orders = JSON.parse(localStorage.getItem('penland_orders')) || [];
    const newOrder = {
        user: currentUser.email,
        items: cart,
        total: totalPriceEl.textContent,
        date: new Date().toLocaleDateString('fa-IR')
    };
    orders.push(newOrder);
    localStorage.setItem('penland_orders', JSON.stringify(orders));

    alert(`سفارش شما با موفقیت ثبت شد و در سیستم ذخیره گردید، ${currentUser.name}! 🎉`);
    cart = [];
    updateCart();
    cartModal.style.display = "none";
};

// مدیریت باز و بسته شدن مودال‌ها
cartBtn.onclick = () => cartModal.style.display = "block";
openLoginBtn.onclick = () => authModal.style.display = "block";

document.querySelectorAll('.close').forEach(btn => {
    btn.onclick = () => {
        cartModal.style.display = "none";
        authModal.style.display = "none";
    };
});

// سیستم ورود و ثبت‌نام
const loginFormContainer = document.getElementById('loginFormContainer');
const registerFormContainer = document.getElementById('registerFormContainer');

document.getElementById('switchToRegister').onclick = () => {
    loginFormContainer.style.display = 'none';
    registerFormContainer.style.display = 'block';
};
document.getElementById('switchToLogin').onclick = () => {
    registerFormContainer.style.display = 'none';
    loginFormContainer.style.display = 'block';
};

// ثبت‌نام کاربر جدید
document.getElementById('submitRegister').onclick = () => {
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    if (!name || !email || !password) {
        alert("لطفاً همه فیلدها را پر کنید!");
        return;
    }

    let users = JSON.parse(localStorage.getItem('penland_users')) || [];
    if (users.find(u => u.email === email)) {
        alert("این ایمیل قبلاً ثبت‌نام کرده است!");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('penland_users', JSON.stringify(users));
    alert("ثبت‌نام با موفقیت انجام شد! حالا وارد شوید.");
    registerFormContainer.style.display = 'none';
    loginFormContainer.style.display = 'block';
};

// ورود کاربر
document.getElementById('submitLogin').onclick = () => {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    let users = JSON.parse(localStorage.getItem('penland_users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        currentUser = user;
        localStorage.setItem('penland_logged_in', JSON.stringify(user));
        alert(`خوش آمدید، ${user.name}!`);
        authModal.style.display = "none";
        checkLoginState();
    } else {
        alert("ایمیل یا رمز عبور اشتباه است!");
    }
};

// بررسی وضعیت ورود برای نمایش نام کاربر در هدر
function checkLoginState() {
    if (currentUser) {
        userArea.innerHTML = `<span class="user-welcome">سلام، ${currentUser.name} 👋</span>`;
    }
}

// جستجو
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    const filtered = products.filter(p => p.name.toLowerCase().includes(term));
    displayProducts(filtered);
});

// اجرای اولیه
displayProducts(products);
checkLoginState();
