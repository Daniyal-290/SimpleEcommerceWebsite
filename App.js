
const handleSignup = (event) => {
    event.preventDefault();

    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(user => user.email === email)) {
        showToast('Email already registered!', 'danger');
        return;
    }

    const newUser = {
        name,
        email,
        password,
        id: Date.now()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    localStorage.setItem('currentUser', JSON.stringify(newUser));

    window.location.href = 'home.html';
};

const handleLogin = (event) => {
    event.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'home.html';
    } else {
        showToast('Invalid email or password', 'danger');
    }
};

const showToast = (message, type = 'danger') => {
    const toastEl = document.getElementById('authToast');
    const toastBody = document.getElementById('toastMessage');

    toastEl.className = `toast align-items-center text-white bg-${type} border-0`;
    toastBody.textContent = message;

    const toast = new bootstrap.Toast(toastEl);
    toast.show();
};

if (document.getElementById('signupForm')) {
    document.getElementById('signupForm').addEventListener('submit', handleSignup);
}

if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
}

const checkAuth = () => {
    if (!localStorage.getItem('currentUser')) {
        window.location.href = 'index.html';
    }
};

const logout = () => {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
};

const getCart = () => {
    return JSON.parse(localStorage.getItem('cart')) || [];
};

const updateCartCount = () => {
    const cart = getCart();
    const countBadge = document.getElementById('cartCount');
    if (countBadge) {
        countBadge.textContent = cart.length;
    }
};

const handleSearch = (event) => {
    event.preventDefault();
    const query = document.getElementById('searchInput').value.toLowerCase();
    if (window.location.pathname.includes('men.html') || window.location.pathname.includes('women.html')) {
        renderProducts(currentCategory, query);
    } else {
        alert('Please go to Men or Women page to search products.');
        window.location.href = 'men.html';
    }
};

const products = [
    {
        id: 1,
        name: "Classic Denim Jacket",
        price: 89.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Premium Cotton T-Shirt",
        price: 29.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Casual Sneakers",
        price: 120.00,
        category: "Men",
        image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Slim Fit Chinos",
        price: 59.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Classic Hoodie",
        price: 54.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Formal Blazer",
        price: 159.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Polo Shirt",
        price: 39.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Leather Boots",
        price: 189.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        name: "Athletic Joggers",
        price: 44.99,
        category: "Men",
        image: "https://hips.hearstapps.com/hmg-prod/images/mhl-sweatpants-reigning-champ-855-lead-67ed8dd51dcf5.jpg?crop=0.502xw:1.00xh;0.250xw,0&resize=1120:*"
    },
    {
        id: 10,
        name: "Luxury Watch",
        price: 299.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        name: "Aviator Sunglasses",
        price: 79.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        name: "Leather Wallet",
        price: 49.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13,
        name: "Summer Shorts",
        price: 34.99,
        category: "Men",
        image: "https://deal20one.com/wp-content/uploads/2026/01/pack-of-4-solid-sky-blue-coconut-2-.jpg"
    },
    {
        id: 14,
        name: "Knit Sweater",
        price: 69.99,
        category: "Men",
        image: "https://kiton.com/cdn/shop/files/UMK0519K325_1.jpg?v=1752490920&width=1344"
    },
    {
        id: 15,
        name: "Leather Belt",
        price: 39.99,
        category: "Men",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },

    {
        id: 16,
        name: "Floral Summer Dress",
        price: 79.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 17,
        name: "Elegant Blouse",
        price: 49.99,
        category: "Women",
        image: "data:image/jpeg;base64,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"
    },
    {
        id: 18,
        name: "High Waist Jeans",
        price: 69.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 19,
        name: "Leather Handbag",
        price: 149.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 20,
        name: "Stiletto Heels",
        price: 129.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 21,
        name: "Pleated Midi Skirt",
        price: 59.99,
        category: "Women",
        image: "https://anninc.scene7.com/is/image/AN/603998_1680?$pdpzoom$"
    },
    {
        id: 22,
        name: "Cozy Cardigan",
        price: 64.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 23,
        name: "Rose Gold Watch",
        price: 199.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 24,
        name: "White Sneakers",
        price: 89.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 25,
        name: "Pearl Necklace",
        price: 89.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 26,
        name: "Designer Sunglasses",
        price: 119.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 27,
        name: "Silk Scarf",
        price: 44.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 28,
        name: "Tailored Blazer",
        price: 139.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 29,
        name: "Ankle Boots",
        price: 159.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 30,
        name: "Cashmere Sweater",
        price: 109.99,
        category: "Women",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
];

const renderProducts = (category, searchQuery = '') => {
    const container = document.getElementById('productContainer');
    if (!container) return;
    let filteredProducts = products.filter(product => product.category === category);

    if (searchQuery) {
        filteredProducts = filteredProducts.filter(product =>
            product.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = '<div class="col-12 text-center text-muted">No products found.</div>';
        return;
    }

    const htmlContent = filteredProducts.map(product => `
        <div class="col-md-6 col-lg-3 mb-4">
            <div class="product-card h-100 d-flex flex-column animate__animated animate__fadeIn">
                <div class="product-image-container">
                    <img src="${product.image}" class="product-image" alt="${product.name}">
                </div>
                <div class="p-3 d-flex flex-column flex-grow-1">
                    <h5 class="fw-bold mb-1">${product.name}</h5>
                    <p class="text-primary fw-bold mb-3">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-primary w-100 mt-auto" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus me-2"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    container.innerHTML = htmlContent;
};

const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cart = getCart();
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));

    updateCartCount();
    alert(`${product.name} added to cart!`);
};

const removeFromCart = (index) => {
    const cart = getCart();
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
};

const renderCart = () => {
    const container = document.getElementById('cartContainer');
    const totalEl = document.getElementById('cartTotal');
    if (!container) return;

    const cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <p class="h4 text-muted">Your cart is empty</p>
                <a href="home.html" class="btn btn-secondary mt-3">Start Shopping</a>
            </div>
        `;
        if (totalEl) totalEl.textContent = '0.00';
        return;
    }

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" class="cart-item-image" alt="${item.name}">
            <div class="flex-grow-1">
                <h5 class="fw-bold mb-1">${item.name}</h5>
                <p class="text-secondary mb-0">$${item.price.toFixed(2)}</p>
            </div>
            <button class="btn btn-outline-danger btn-sm" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    if (totalEl) totalEl.textContent = total.toFixed(2);
};

if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
}
