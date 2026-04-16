   const products = [
    { 
        id: 1, 
        name: "iPhone 15 Pro Max", 
        price: 18000000, 
        oldPrice: 20000000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg",
        badge: "Yangi"
    },
    { 
        id: 2, 
        name: "iPhone 15 Pro", 
        price: 15000000, 
        oldPrice: 17000000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro.jpg",
        badge: "Ommabop"
    },
    { 
        id: 3, 
        name: "iPhone 15", 
        price: 13000000, 
        oldPrice: 14500000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg",
        badge: "Yangi"
    },
    { 
        id: 4, 
        name: "iPhone 17 Pro Max", 
        price: 14000000, 
        oldPrice: 16000000,
        img: "https://10.img.avito.st/image/1/1.3Vj-yra4cbHIY7O0yMXTbLlrc7dAa_O5iG5zs05jebtI.qBk5MOYO4DjyCF5Uti1V9Qlgv10cnz3_ozg7y59Gdas?cqp=2.TSzMy-m0u9ojo94xoNTr4TIkcUBjMu1L_y5Z6Lr-VHA-3xfoRpsvf1jN4IBF36LEO13sxOCjYv9KRoXzpmAFvKTQ",
        badge: "Chegirma"
    },
    { 
        id: 5, 
        name: "iPhone 14 Pro", 
        price: 12500000, 
        oldPrice: null,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro.jpg",
        badge: null
    },
    { 
        id: 6, 
        name: "iPhone 14", 
        price: 11000000, 
        oldPrice: 12500000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg",
        badge: "Chegirma"
    },
    { 
        id: 7, 
        name: "iPhone 13 Pro Max", 
        price: 10000000, 
        oldPrice: 12000000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13-pro-max.jpg",
        badge: "Ommabop"
    },
    { 
        id: 8, 
        name: "iPhone 13", 
        price: 9000000, 
        oldPrice: null,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg",
        badge: null
    },
    { 
        id: 9, 
        name: "iPhone 12", 
        price: 7500000, 
        oldPrice: 8500000,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-12.jpg",
        badge: "Arzon"
    },
    { 
        id: 10, 
        name: "iPhone SE 2022", 
        price: 6000000, 
        oldPrice: null,
        img: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2022.jpg",
        badge: "Mini"
    }
];
        let cart = [];

        // Mahsulotlarni ko'rsatish
        function displayProducts(items) {
            const grid = document.getElementById('productGrid');
            
            if (items.length === 0) {
                grid.innerHTML = '<div class="no-results">😕 Hech narsa topilmadi</div>';
                return;
            }

            grid.innerHTML = items.map((p, index) => `
                <div class="card" style="animation-delay: ${index * 0.1}s">
                    <div class="card-image">
                        <img src="${p.img}" alt="${p.name}" loading="lazy">
                        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
                        <button class="wishlist-btn" onclick="addToWishlist(${p.id})">
                            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="card-content">
                        <h4>${p.name}</h4>
                        <p class="price">
                            ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
                            ${formatPrice(p.price)}
                        </p>
                        <button class="add-to-cart" onclick="addToCart(${p.id})">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                            Savatga qo'shish
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Narx formatlash
        function formatPrice(price) {
            return price.toLocaleString('uz-UZ') + " so'm";
        }

        // Qidiruv funksiyasi
        function searchProduct() {
            const query = document.getElementById('searchInput').value.toLowerCase().trim();
            const filtered = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                formatPrice(p.price).includes(query)
            );
            displayProducts(filtered);
        }

        // Savatga qo'shish
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} savatga qo'shildi!`);
        }

        // Savatni yangilash
        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            // Badge yangilash
            if (totalItems > 0) {
                cartCount.style.display = 'flex';
                cartCount.textContent = totalItems;
            } else {
                cartCount.style.display = 'none';
            }

            // Savat elementlarini ko'rsatish
            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 40px;">Savat bo\'sh</p>';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">${formatPrice(item.price)} x ${item.quantity}</div>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">O'chirish</button>
                    </div>
                `).join('');
            }

            cartTotal.textContent = formatPrice(totalPrice);
        }

        // Savatdan o'chirish
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        // Savatni ochish/yopish
        function toggleCart() {
            document.getElementById('cartSidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }

        // Buyurtma berish
        function checkout() {
            if (cart.length === 0) {
                showToast('Savat bo\'sh!');
                return;
            }
            alert('Buyurtma qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
            cart = [];
            updateCart();
            toggleCart();
        }

        // Toast ko'rsatish
        function showToast(message) {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        // Sevimlilarga qo'shish (demo)
        function addToWishlist(productId) {
            showToast('Sevimlilarga qo\'shildi!');
        }

        // Enter tugmasi bilan qidirish
        document.getElementById('searchInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProduct();
            }
        });

        // Sahifa yuklanganda
        window.onload = function() {
            displayProducts(products);
            updateCart();
        };