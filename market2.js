  const products = [
            { 
                id: 1, 
                name: "Samsung S26 Ultra", 
                price: 15000000, 
                oldPrice: 17000000,
                img: "https://www.ixbt.com/img/n1/news/2021/11/5/samsung-s22-ultra-rose_large.png",
                badge: "Yangi"
            },
            { 
                id: 2, 
                name: "Samsung A56 Pro", 
                price: 12500000, 
                oldPrice: 14000000,
                img: "https://avatars.mds.yandex.net/get-mpic/1749547/2a00000195867bbde1a3525e86a99c3120eb/orig",
                badge: "Chegirma"
            },
            { 
                id: 3, 
                name: "Samsung S21 Ultra", 
                price: 2500000, 
                oldPrice: 3000000,
                img: "https://static.re-store.ru/upload/resize_cache/iblock/ad9/100500_800_140cd750bba9870f18aada2478b24840a/psns9st0400bgkpk1obodsvr6qtl65pk.png",
                badge: "Ommabop"
            },
            { 
                id: 4, 
                name: "Samsung S24 Ultra", 
                price: 14000000, 
                oldPrice: 16000000,
                img: "https://avatars.mds.yandex.net/get-mpic/5272194/img_id5762543328245193156.jpeg/orig",
                badge: "Yangi"
            },
            { 
                id: 5, 
                name: "Samsung Galaxy S22 Ultra", 
                price: 11000000, 
                oldPrice: null,
                img: "https://i.ytimg.com/vi/l3RyWY_PXTw/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-DoACuAiKAgwIABABGGUgSihRMA8=&amp;rs=AOn4CLCA0uVxL_3NR8GpAIMD9TBU2UQr5w",
                badge: null
            },
            { 
                id: 6, 
                name: "Samsung Galaxy A21", 
                price: 6500000, 
                oldPrice: 7500000,
                img: "https://images.samsung.com/is/image/samsung/assets/ru/smartphones-buying-guide/smartphones-best-cameras/00-samsung-cover-1440x788.jpg?$1440_N_JPG$",
                badge: "Chegirma"
            },
            { 
                id: 7, 
                name: "Samsung Galaxy S23", 
                price: 3200000, 
                oldPrice: null,
                img: "https://ir.ozone.ru/s3/multimedia-1/6613104637.jpg",
                badge: null
            },
            { 
                id: 8, 
                name: "Samsung Galaxy S23 Ultra", 
                price: 6800000, 
                oldPrice: 7500000,
                img: "https://cdn.citilink.ru/-wwxiWDI-UHQAAqhTHjF8W3kZdFYhXYquavNUd5HLTY/enlarge:1/gravity:sm/height:601/resizing_type:fit/width:1300/plain/journal/3e9fcdd6-d67b-4bdb-ba2f-c580dc8cbc39.jpg",
                badge: "Chegirma"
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