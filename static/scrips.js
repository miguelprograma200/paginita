 // Contador regresivo para la oferta flash
        function updateCountdown() {
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');
            
            let hours = parseInt(hoursEl.textContent);
            let minutes = parseInt(minutesEl.textContent);
            let seconds = parseInt(secondsEl.textContent);
            
            seconds--;
            
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    
                    if (hours < 0) {
                        hours = 23;
                    }
                }
            }
            
            hoursEl.textContent = hours.toString().padStart(2, '0');
            minutesEl.textContent = minutes.toString().padStart(2, '0');
            secondsEl.textContent = seconds.toString().padStart(2, '0');
        }
        
        // Actualizar cada segundo
        setInterval(updateCountdown, 1000);
        
        // Navegación suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Función para agregar al carrito
        function addToCart(productName) {
            alert('¡' + productName + ' agregado al carrito! 🛒');
            
            // Actualizar contador del carrito
            const cartCount = document.querySelector('.cart-count');
            let currentCount = parseInt(cartCount.textContent);
            cartCount.textContent = currentCount + 1;
        }
        
        // Función para suscribirse al newsletter
        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            alert('¡Gracias por suscribirte! Te enviaremos las mejores ofertas a ' + email);
            event.target.reset();
        }


  let cartt = [];
        let cartCount = 0;

        function submitForm(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simulate form submission
            showNotification(`¡Gracias ${name}! Tu mensaje ha sido enviado correctamente. Te responderemos pronto a ${email}`);
            
            // Reset form
            event.target.reset();
        }

        function toggleCart() {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            let cartItems = cart.map(item => `${item.name} - $${item.price}`).join('\n');
            let total = cart.reduce((sum, item) => sum + item.price, 0);
            
            alert(`🛒 Carrito de Compras:\n\n${cartItems}\n\nTotal: $${total}`);
        }

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 1.5rem 2rem;
                border-radius: 12px;
                box-shadow: 0 8px 25px rgba(0,0,0,0.2);
                z-index: 10000;
                font-weight: 600;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 400px;
                line-height: 1.4;
            `;
            notification.innerHTML = `✅ ${message}`;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 5000);
        }

        function toggleFAQ(button) {
            const answer = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                    item.previousElementSibling.querySelector('.faq-icon').textContent = '+';
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            icon.textContent = answer.classList.contains('active') ? '−' : '+';
        }

        function openMap() {
            showNotification('🗺️ Abriendo ubicación en Google Maps...');
            // In a real application, this would open Google Maps
            setTimeout(() => {
                alert('📍 TechStore\nAv. Tecnología 123\nCiudad Tech, CP 12345\nMéxico\n\n¿Te gustaría obtener direcciones?');
            }, 1000);
        }

        // Add smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form validation enhancements
        document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = '#10b981';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3b82f6';
            });
        });




        //productos js 
           // Base de datos de productos
        const products = [
            {
                id: 1,
                name: "MacBook Pro M3",
                category: "laptops",
                price: 1999,
                oldPrice: 2299,
                rating: 4.8,
                reviews: 124,
                image: "💻",
                description: "Potencia profesional con el nuevo chip M3. Perfecta para desarrollo y diseño.",
                badge: "new"
            },
            {
                id: 2,
                name: "iPhone 15 Pro",
                category: "smartphones",
                price: 1199,
                oldPrice: 1299,
                rating: 4.9,
                reviews: 89,
                image: "📱",
                description: "El smartphone más avanzado con cámara profesional y titanio.",
                badge: "sale"
            },
            {
                id: 3,
                name: "AirPods Pro 2",
                category: "audio",
                price: 249,
                oldPrice: 299,
                rating: 4.7,
                reviews: 156,
                image: "🎧",
                description: "Cancelación de ruido adaptativa y audio espacial personalizado.",
                badge: "sale"
            },
            {
                id: 4,
                name: "Gaming Laptop RTX 4080",
                category: "gaming",
                price: 2499,
                oldPrice: null,
                rating: 4.6,
                reviews: 67,
                image: "🎮",
                description: "Máximo rendimiento para gaming con RTX 4080 y 32GB RAM.",
                badge: null
            },
            {
                id: 5,
                name: "Samsung Galaxy S24 Ultra",
                category: "smartphones",
                price: 1299,
                oldPrice: 1399,
                rating: 4.8,
                reviews: 203,
                image: "📱",
                description: "Pantalla Dynamic AMOLED 2X y S Pen integrado para productividad.",
                badge: "new"
            },
            {
                id: 6,
                name: "Sony WH-1000XM5",
                category: "audio",
                price: 399,
                oldPrice: 449,
                rating: 4.9,
                reviews: 312,
                image: "🎧",
                description: "Los mejores auriculares con cancelación de ruido del mercado.",
                badge: "sale"
            },
            {
                id: 7,
                name: "Dell XPS 13 Plus",
                category: "laptops",
                price: 1599,
                oldPrice: null,
                rating: 4.5,
                reviews: 98,
                image: "💻",
                description: "Ultrabook premium con pantalla InfinityEdge y diseño minimalista.",
                badge: null
            },
            {
                id: 8,
                name: "Razer DeathAdder V3",
                category: "gaming",
                price: 89,
                oldPrice: 109,
                rating: 4.7,
                reviews: 445,
                image: "🖱️",
                description: "Mouse gaming ergonómico con sensor Focus Pro 30K.",
                badge: "sale"
            },
            {
                id: 9,
                name: "iPad Pro 12.9",
                category: "accesorios",
                price: 1099,
                oldPrice: null,
                rating: 4.8,
                reviews: 167,
                image: "📱",
                description: "Tablet profesional con chip M2 y pantalla Liquid Retina XDR.",
                badge: "new"
            },
            {
                id: 10,
                name: "Mechanical Keyboard RGB",
                category: "gaming",
                price: 159,
                oldPrice: 199,
                rating: 4.6,
                reviews: 234,
                image: "⌨️",
                description: "Teclado mecánico con switches Cherry MX e iluminación RGB.",
                badge: "sale"
            },
            {
                id: 11,
                name: "Webcam 4K Pro",
                category: "accesorios",
                price: 199,
                oldPrice: null,
                rating: 4.4,
                reviews: 78,
                image: "📹",
                description: "Cámara web 4K con autoenfoque y micrófono integrado.",
                badge: null
            },
            {
                id: 12,
                name: "Wireless Charger Stand",
                category: "accesorios",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 13,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 14,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "laptop2.png",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 15,
                name: "Wireless Charger Stand",
                category: "accesorios",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 16,
                name: "Wireless Charger Stand",
                category: "accesorios",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 17,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },{
                id: 18,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },{
                id: 19,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            },
            {
                id: 20,
                name: "Wireless Charger Stand",
                category: "laptops",
                price: 49,
                oldPrice: 69,
                rating: 4.3,
                reviews: 189,
                image: "🔌",
                description: "Cargador inalámbrico rápido compatible con todos los dispositivos Qi.",
                badge: "sale"
            }


        ];

        let filteredProducts = [...products];
        let cart = [];
        let currentPage = 1;
        const productsPerPage = 8;

        // Renderizar productos
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            const startIndex = (currentPage - 1) * productsPerPage;
            const endIndex = startIndex + productsPerPage;
            const productsToShow = filteredProducts.slice(startIndex, endIndex);
            
            grid.innerHTML = productsToShow.map(product => `
                <div class="product-card" data-category="${product.category}">
                    ${product.badge ? `<div class="product-badge ${product.badge}">${product.badge === 'new' ? 'Nuevo' : product.badge === 'sale' ? 'Oferta' : product.badge}</div>` : ''}
                    <div class="product-image">${product.image}</div>
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-rating">
                            <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5-Math.floor(product.rating))}</span>
                            <span class="rating-text">${product.rating} (${product.reviews} reseñas)</span>
                        </div>
                        <div class="product-footer">
                            <div class="price">
                                <span class="price-current">$${product.price}</span>
                                ${product.oldPrice ? `<span class="price-old">$${product.oldPrice}</span>` : ''}
                            </div>
                            <button class="btn btn-primary btn-small" onclick="addToCart(${product.id})">
                                Agregar
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
            
            updateResultsCount();
        }

        // Filtrar productos
        function filterProducts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const categoryFilter = document.getElementById('categoryFilter').value;
            
            filteredProducts = products.filter(product => {
                const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                                    product.description.toLowerCase().includes(searchTerm);
                const matchesCategory = !categoryFilter || product.category === categoryFilter;
                
                return matchesSearch && matchesCategory;
            });
            
            currentPage = 1;
            renderProducts();
        }

        // Ordenar productos
        function sortProducts() {
            const sortBy = document.getElementById('sortFilter').value;
            
            switch(sortBy) {
                case 'name':
                    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'price-low':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'rating':
                    filteredProducts.sort((a, b) => b.rating - a.rating);
                    break;
            }
            
            renderProducts();
        }

        // Actualizar contador de resultados
        function updateResultsCount() {
            document.getElementById('resultsCount').textContent = 
                `${filteredProducts.length} productos encontrados`;
        }

        // Agregar al carrito
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({...product, quantity: 1});
            }
            
            updateCartUI();
            showCartNotification(product.name);
        }

        // Actualizar UI del carrito
        function updateCartUI() {
            const cartCount = document.getElementById('cartCount');
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; color: #6b7280;">Tu carrito está vacío</p>';
                cartTotal.style.display = 'none';
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <div>
                            <strong>${item.name}</strong><br>
                            <small>Cantidad: ${item.quantity}</small>
                        </div>
                        <div>$${item.price * item.quantity}</div>
                    </div>
                `).join('');
                
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartTotal.textContent = `Total: $${total}`;
                cartTotal.style.display = 'block';
            }
        }

        // Mostrar/ocultar carrito
        function toggleCart() {
            const modal = document.getElementById('cartModal');
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
        }

        // Notificación de producto agregado
        function showCartNotification(productName) {
            alert(`¡${productName} agregado al carrito! 🛒`);
        }

        // Proceder al pago
        function checkout() {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`¡Gracias por tu compra! Total: $${total}`);
            cart = [];
            updateCartUI();
            toggleCart();
        }

        // Cambiar página
        function changePage(direction) {
            const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
            const newPage = currentPage + direction;
            
            if (newPage >= 1 && newPage <= totalPages) {
                currentPage = newPage;
                renderProducts();
            }
        }

        // Cerrar modal al hacer clic fuera
        document.getElementById('cartModal').addEventListener('click', function(e) {
            if (e.target === this) {
                toggleCart();
            }
        });

        // Inicializar página
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
        });


        // contacto
        let carta = [];
        let cartCount1 = 0;

        function submitForm(event) {
            event.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simulate form submission
            showNotification(`¡Gracias ${name}! Tu mensaje ha sido enviado correctamente. Te responderemos pronto a ${email}`);
            
            // Reset form
            event.target.reset();
        }

        function toggleCart() {
            if (cart.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }
            
            let cartItems = cart.map(item => `${item.name} - $${item.price}`).join('\n');
            let total = cart.reduce((sum, item) => sum + item.price, 0);
            
            alert(`🛒 Carrito de Compras:\n\n${cartItems}\n\nTotal: $${total}`);
        }

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
                padding: 1.5rem 2rem;
                border-radius: 12px;
                box-shadow: 0 8px 25px rgba(0,0,0,0.2);
                z-index: 10000;
                font-weight: 600;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                max-width: 400px;
                line-height: 1.4;
            `;
            notification.innerHTML = `✅ ${message}`;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 5000);
        }

        function toggleFAQ(button) {
            const answer = button.nextElementSibling;
            const icon = button.querySelector('.faq-icon');
            
            // Close all other FAQs
            document.querySelectorAll('.faq-answer').forEach(item => {
                if (item !== answer) {
                    item.classList.remove('active');
                    item.previousElementSibling.querySelector('.faq-icon').textContent = '+';
                }
            });
            
            // Toggle current FAQ
            answer.classList.toggle('active');
            icon.textContent = answer.classList.contains('active') ? '−' : '+';
        }

        function openMap() {
            showNotification('🗺️ Abriendo ubicación en Google Maps...');
            // In a real application, this would open Google Maps
            setTimeout(() => {
                alert('📍 TechStore\nAv. Tecnología 123\nCiudad Tech, CP 12345\nMéxico\n\n¿Te gustaría obtener direcciones?');
            }, 1000);
        }

        // Add smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Form validation enhancements
        document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.style.borderColor = '#ef4444';
                } else {
                    this.style.borderColor = '#10b981';
                }
            });
            
            input.addEventListener('focus', function() {
                this.style.borderColor = '#3b82f6';
            });
        });
