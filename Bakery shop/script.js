 // Global variables
        let currentSlideIndex = 0;
        let cart = [];
        let carouselInterval;

        // DOM elements
        const slides = document.querySelectorAll('.carousel-slide');
        const dots = document.querySelectorAll('.dot');
        const categoryBtns = document.querySelectorAll('.category-btn');
        const productSections = document.querySelectorAll('.product-section');
        const productCards = document.querySelectorAll('.product-card');
        const popupOverlay = document.getElementById('popup-overlay');
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartCount = document.getElementById('cart-count');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        // Product data
        const productData = {
            'espresso': {
                name: 'Classic Espresso',
                price: 3.50,
                description: 'Rich, bold espresso shot made from premium Arabica beans. Perfect for coffee purists who appreciate the authentic taste of expertly roasted coffee.',
                image: 'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'cappuccino': {
                name: 'Creamy Cappuccino',
                price: 4.25,
                description: 'Traditional Italian cappuccino with perfectly steamed milk foam. A harmonious blend of espresso, steamed milk, and velvety foam.',
                image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'latte': {
                name: 'Vanilla Latte',
                price: 4.75,
                description: 'Smooth espresso combined with steamed milk and a hint of vanilla. Comfort in a cup with a sweet, aromatic finish.',
                image: 'https://images.pexels.com/photos/1684151/pexels-photo-1684151.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'mocha': {
                name: 'Chocolate Mocha',
                price: 5.00,
                description: 'Decadent blend of espresso, steamed milk, and rich chocolate. The perfect marriage of coffee and cocoa for chocolate lovers.',
                image: 'Mocha Coffee.jpeg'
            },
            'americano': {
                name: 'Bold Americano',
                price: 3.25,
                description: 'Strong espresso diluted with hot water for a clean, robust coffee experience. Simple yet sophisticated.',
                image: 'Top Coffee Beans for the Perfect Americano Brew.jpeg'
            },
            'macchiato': {
                name: 'Caramel Macchiato',
                price: 4.95,
                description: 'Espresso "marked" with steamed milk and finished with rich caramel drizzle. Sweet indulgence meets coffee perfection.',
                image: 'Ice Caramel Macchiato.jpeg'
            },
            'frappuccino': {
                name: 'Iced Frappuccino',
                price: 5.50,
                description: 'Refreshing blended coffee drink with ice, perfect for warm days. Smooth, cold, and energizing.',
                image: 'Frapphein - espresso, latte, ghiaccio e panna - Injoy!.jpeg'
            },
            'coldBrew': {
                name: 'Cold Brew',
                price: 4.00,
                description: 'Smooth, less acidic coffee brewed slowly with cold water. Naturally sweet with a rich, full-bodied flavor.',
                image: 'https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'affogato': {
                name: 'Affogato',
                price: 5.75,
                description: 'Italian dessert-coffee hybrid featuring vanilla gelato "drowned" in hot espresso. The perfect end to any meal.',
                image: 'Affogato al Caffè.jpeg'
            },
            'cortado': {
                name: 'Cortado',
                price: 4.50,
                description: 'Spanish coffee drink with equal parts espresso and warm milk. Balanced, smooth, and sophisticated.',
                image: 'https://images.pexels.com/photos/3879495/pexels-photo-3879495.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'sourdough': {
                name: 'Artisan Sourdough',
                price: 6.50,
                description: 'Traditional sourdough bread with a perfect crust and tangy flavor. Fermented for 24 hours for optimal taste and texture.',
                image: 'https://images.pexels.com/photos/1586947/pexels-photo-1586947.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'baguette': {
                name: 'French Baguette',
                price: 4.25,
                description: 'Classic French bread with a crispy crust and soft interior. Perfect for sandwiches or enjoying with butter and jam.',
                image: 'Easy To Make French Baguettes.jpeg'
            },
            'wholegrain': {
                name: 'Whole Grain Loaf',
                price: 5.75,
                description: 'Nutritious bread packed with whole grains, seeds, and fiber. Hearty, healthy, and delicious.',
                image: 'Whole Grain Pumpernickel, and a look at our new FAQs page - Artisan Bread in Five Minutes a Day.jpeg'
            },
            'ciabatta': {
                name: 'Italian Ciabatta',
                price: 5.00,
                description: 'Light, airy Italian bread with a crispy crust and large, irregular holes. Perfect for dipping in olive oil.',
                image: 'https://images.pexels.com/photos/1775105/pexels-photo-1775105.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'rye': {
                name: 'Dark Rye Bread',
                price: 6.00,
                description: 'Dense, flavorful rye bread with a distinctive taste. Traditional European-style bread perfect for hearty meals.',
                image: 'Dark Rye.jpeg'
            },
            'focaccia': {
                name: 'Herb Focaccia',
                price: 7.25,
                description: 'Italian flatbread topped with fresh herbs, olive oil, and sea salt. Aromatic and perfect for sharing.',
                image: 'Rosemary Garlic Focaccia Recipe.jpeg'
            },
            'pumpernickel': {
                name: 'Pumpernickel Bread',
                price: 6.75,
                description: 'Dense, dark German bread with a slightly sweet flavor. Rich in nutrients and perfect with strong flavors.',
                image: 'Pumpernickel Poetry_ Aesthetic Bread Bakery Charms.jpeg'
            },
            'challah': {
                name: 'Braided Challah',
                price: 8.50,
                description: 'Traditional Jewish bread with a rich, eggy flavor and beautiful braided appearance. Perfect for special occasions.',
                image: 'Golden Braid Challah.jpeg'
            },
            'chocolate': {
                name: 'Rich Chocolate Cake',
                price: 25.00,
                description: 'Decadent three-layer chocolate cake with rich ganache frosting. Pure chocolate indulgence for special celebrations.',
                image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'vanilla': {
                name: 'Classic Vanilla Cake',
                price: 22.00,
                description: 'Timeless vanilla cake with creamy buttercream frosting. Light, fluffy, and perfect for any celebration.',
                image: 'https://images.pexels.com/photos/3992133/pexels-photo-3992133.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'strawberry': {
                name: 'Fresh Strawberry Cake',
                price: 28.00,
                description: 'Light vanilla sponge layered with fresh strawberries and whipped cream. Summer perfection in every bite.',
                image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'carrot': {
                name: 'Spiced Carrot Cake',
                price: 24.00,
                description: 'Moist carrot cake with warm spices, topped with cream cheese frosting and toasted walnuts.',
                image: 'https://images.pexels.com/photos/2144112/pexels-photo-2144112.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'red-velvet': {
                name: 'Red Velvet Cake',
                price: 26.50,
                description: 'Classic Southern red velvet cake with tangy cream cheese frosting. Rich, smooth, and irresistibly red.',
                image: 'Easy Yet Elegant Red Velvet Cake Decorating Ideas.jpeg'
            },
            'lemon': {
                name: 'Zesty Lemon Cake',
                price: 23.50,
                description: 'Bright, citrusy lemon cake with lemon buttercream frosting. Refreshing and perfect for spring celebrations.',
                image: 'How to Make the Perfect Lemon Drizzle Cake 🍋 – Tangy, Sweet & Easy Recipe!.jpeg'
            },
            'tiramisu': {
                name: 'Italian Tiramisu',
                price: 30.00,
                description: 'Traditional Italian dessert with coffee-soaked ladyfingers and mascarpone cream. Elegantly dusted with cocoa.',
                image: '☕ Tiramisu with a Twist _ Classic Dessert Reinvented 🍰.jpeg'
            },
            'cheesecake': {
                name: 'New York Cheesecake',
                price: 27.00,
                description: 'Rich, creamy cheesecake with a graham cracker crust. Dense, smooth, and absolutely divine.',
                image: 'https://images.pexels.com/photos/2113556/pexels-photo-2113556.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'black-forest': {
                name: 'Black Forest Cake',
                price: 29.00,
                description: 'German chocolate cake layered with cherries and whipped cream. A classic European indulgence.',
                image: 'Forêt Noire Magnifique - purerecette.jpeg'
            },
            'opera': {
                name: 'French Opera Cake',
                price: 32.00,
                description: 'Sophisticated French cake with layers of almond sponge, ganache, and buttercream. Pure elegance.',
                image: 'Opera Cake.jpeg'
            },
            'funfetti': {
                name: 'Celebration Funfetti',
                price: 24.50,
                description: 'Festive vanilla cake filled with colorful sprinkles and topped with rainbow buttercream. Pure joy in cake form.',
                image: 'Bolos de Aniversário Modernos – Tendências e Estilos Sofisticados! ✨.jpeg'
            },
            'coconut': {
                name: 'Tropical Coconut Cake',
                price: 25.50,
                description: 'Light coconut cake with coconut buttercream and toasted coconut flakes. Transport yourself to paradise.',
                image: 'download (2).jpeg'
            },
            'german-chocolate': {
                name: 'German Chocolate Cake',
                price: 28.50,
                description: 'Rich chocolate cake with coconut-pecan frosting. A classic American favorite with German roots.',
                image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'tres-leches': {
                name: 'Tres Leches Cake',
                price: 26.00,
                description: 'Moist sponge cake soaked in three types of milk and topped with whipped cream. Latin American perfection.',
                image: 'Tiramisu tres leches cake  — Truffle&Egg recipes.jpeg'
            },
            'glazed': {
                name: 'Classic Glazed',
                price: 2.50,
                description: 'Our signature glazed donut with a light, fluffy texture and sweet glaze. The perfect morning treat.',
                image: 'https://images.pexels.com/photos/2373520/pexels-photo-2373520.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'chocolate-frosted': {
                name: 'Chocolate Frosted',
                price: 3.00,
                description: 'Fluffy donut topped with rich chocolate frosting. A classic favorite that never goes out of style.',
                image: 'Chocolate Glazed Donuts by Master Baker - My Urban Treats.jpeg'
            },
            'strawberry-frosted': {
                name: 'Strawberry Frosted',
                price: 3.00,
                description: 'Sweet donut with pink strawberry frosting and colorful sprinkles. Fun and delicious.',
                image: 'download (1).jpeg'
            },
            'boston-cream': {
                name: 'Boston Cream',
                price: 3.75,
                description: 'Yeast donut filled with vanilla custard and topped with chocolate glaze. A New England classic.',
                image: 'https://images.pexels.com/photos/3730694/pexels-photo-3730694.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'jelly-filled': {
                name: 'Raspberry Jelly Filled',
                price: 3.25,
                description: 'Light donut filled with sweet raspberry jelly. Bursting with fruity flavor in every bite.',
                image: 'https://images.pexels.com/photos/4686960/pexels-photo-4686960.jpeg?auto=compress&cs=tinysrgb&w=400'
            },
            'old-fashioned': {
                name: 'Old Fashioned',
                price: 2.75,
                description: 'Traditional cake donut with a slightly crispy exterior and tender interior. Timeless simplicity.',
                image: 'Chocolate Frosted Donuts Recipe – A Sweet You Can’t Resist!.jpeg'
            }
        };

        // Initialize the website
        document.addEventListener('DOMContentLoaded', function() {
            if (document.querySelector('.carousel-container')) initializeCarousel();
            if (document.querySelector('.category-btn')) initializeCategoryButtons();
            if (document.querySelector('.product-card')) initializeProductCards();
            initializeNavigation();
            if (document.getElementById('contactForm')) initializeContactForm();
            updateCartDisplay();
        });

        // Carousel functionality
        function initializeCarousel() {
            carouselInterval = setInterval(nextSlide, 5000); // Auto-advance every 5 seconds
        }

        function showSlide(n) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            currentSlideIndex = (n + slides.length) % slides.length;
            
            slides[currentSlideIndex].classList.add('active');
            dots[currentSlideIndex].classList.add('active');
        }

        function nextSlide() {
            showSlide(currentSlideIndex + 1);
        }

        function changeSlide(n) {
            clearInterval(carouselInterval);
            showSlide(currentSlideIndex + n);
            carouselInterval = setInterval(nextSlide, 5000);
        }

        function goToSlide(n) {
            clearInterval(carouselInterval);
            showSlide(n - 1);
            carouselInterval = setInterval(nextSlide, 5000);
        }

        // Category functionality
        function initializeCategoryButtons() {
            categoryBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const category = this.dataset.category;
                    switchCategory(category);
                });
            }); 

        //    // Also handle dropdown menu items
        //      const dropdownItems = document.querySelectorAll('.dropdown-item');
        //      dropdownItems.forEach(item => {
        //          item.addEventListener('click', function(e) {
        //              e.preventDefault();
        //              const category = this.dataset.category;
        //              switchCategory(category);
        //          });
        //      });
        //  }
                

// Handle dropdown menu items
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.dataset.category;
            switchCategory(category);
            scrollToSection(category + '-section');
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Add this new function to handle smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        const sectionPosition = section.getBoundingClientRect().top;
        const offsetPosition = sectionPosition + window.pageYOffset - headerHeight - 20;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

        function switchCategory(category) {
             // Update active category button
             categoryBtns.forEach(btn => {
             btn.classList.remove('active');
                if (btn.dataset.category === category) {
                    btn.classList.add('active');
                 }
            });

             // Show corresponding section
            productSections.forEach(section => {
                section.classList.remove('active');
               if (section.id === category + '-section') {
                     section.classList.add('active');
                 }
             });
        }

        // Product card functionality
        function initializeProductCards() {
            productCards.forEach(card => {
                card.addEventListener('click', function(e) {
                    // Only show popup if not clicking on the button
                    if (!e.target.closest('.add-to-cart-btn')) {
                        const productId = this.dataset.product;
                        showProductPopup(productId);
                    }
                });
            });
        }

        function showProductPopup(productId) {
            const product = productData[productId];
            if (!product) return;

            const popupImage = document.querySelector('.popup-image');
            const popupTitle = document.querySelector('.popup-title');
            const popupDescription = document.querySelector('.popup-description');
            const popupPrice = document.querySelector('.popup-price');
            const popupAddToCart = document.querySelector('.popup-add-to-cart');

            popupImage.src = product.image;
            popupImage.alt = product.name;
            popupTitle.textContent = product.name;
            popupDescription.textContent = product.description;
            popupPrice.textContent = `$${product.price.toFixed(2)}`;

            popupAddToCart.onclick = () => {
                addToCart(productId, product.name, product.price);
                closePopup();
            };

            popupOverlay.classList.add('active');
        }

        function closePopup() {
            popupOverlay.classList.remove('active');
        }

        // Cart functionality
        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }
            
            updateCartDisplay();
            showNotification(`${name} added to cart!`);
        }

        function removeFromCart(id) {
            cart = cart.filter(item => item.id !== id);
            updateCartDisplay();
            renderCartItems();
        }

        function updateCartDisplay() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            cartCount.textContent = totalItems;
            cartTotal.textContent = totalPrice.toFixed(2);
        }

        function renderCartItems() {
            cartItems.innerHTML = '';
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; color: #8E7692; padding: 2rem;">Your cart is empty</p>';
                return;
            }
            
            cart.forEach(item => {
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.quantity}</div>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">×</button>
                `;
                cartItems.appendChild(cartItem);
            });
        }

        function toggleCart() {
            cartSidebar.classList.toggle('active');
            renderCartItems();
        }

        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!');
                return;
            }
            
            showNotification('Thank you for your order! Redirecting to payment...');
            // In a real application, this would redirect to a payment processor
            setTimeout(() => {
                cart = [];
                updateCartDisplay();
                toggleCart();
            }, 2000);
        }

        // Navigation functionality
        function initializeNavigation() {
            // Mobile menu toggle
            hamburger.addEventListener('click', function() {
                navMenu.classList.toggle('active');
                this.classList.toggle('active');
            });

            // Cart link
            const cartLink = document.querySelector('.cart-link');
            if (cartLink) {
                cartLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    toggleCart();
                });
            }

            // Smooth scrolling for nav links
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    if (this.getAttribute('href').startsWith('#')) {
                        e.preventDefault();
                        const targetId = this.getAttribute('href').substring(1);
                         scrollToSection(targetId);
                        
                         if (targetElement) {
                             targetElement.scrollIntoView({ behavior: 'smooth' });
                             navMenu.classList.remove('active');
                             hamburger.classList.remove('active');
                         }
                    }
                });
            });

            // Close popup when clicking outside
            popupOverlay.addEventListener('click', function(e) {
                if (e.target === this) {
                    closePopup();
                }
            });

            // Close cart when clicking outside
            document.addEventListener('click', function(e) {
                if (cartSidebar && !cartSidebar.contains(e.target) && !e.target.closest('.cart-link')) {
                    cartSidebar.classList.remove('active');
                }
            });
        }

        // Contact form functionality
        function initializeContactForm() {
            const contactForm = document.getElementById('contactForm');
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = new FormData(this);
                const name = this.querySelector('input[type="text"]').value;
                const email = this.querySelector('input[type="email"]').value;
                const message = this.querySelector('textarea').value;
                
                if (name && email && message) {
                    showNotification('Thank you for your message! We\'ll get back to you soon.');
                    this.reset();
                } else {
                    showNotification('Please fill in all fields.');
                }
            });
        }

        // Utility functions
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--primary);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                z-index: 3000;
                font-weight: 500;
                transform: translateX(100%);
                transition: transform 0.3s ease;
            `;
            notification.textContent = message;
            document.body.appendChild(notification);
            
            // Animate in
            setTimeout(() => {
                notification.style.transform = 'translateX(0)';
            }, 100);
            
            // Remove after 3 seconds
            setTimeout(() => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        // Add some scroll effects
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.style.background = 'linear-gradient(135deg, rgba(72, 42, 65, 0.95) 0%, rgba(87, 35, 84, 0.95) 100%)';
                navbar.style.backdropFilter = 'blur(10px)';
            } else {
                navbar.style.background = 'linear-gradient(135deg, var(--primary) 0%, var(--dark-purple) 100%)';
                navbar.style.backdropFilter = 'none';
            }
        });

        // Add loading animation
        window.addEventListener('load', function() {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });