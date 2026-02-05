// Hamburger Menu
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });

        // Header scroll effect and scroll to top button
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            const scrollTop = document.getElementById('scrollTop');
            
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            if (window.scrollY > 300) {
                scrollTop.classList.add('visible');
            } else {
                scrollTop.classList.remove('visible');
            }
        });

        // Scroll to top
        document.getElementById('scrollTop').addEventListener('click', () => {
            window.scrollTo({ 
                top: 0, 
                behavior: 'smooth' 
            });
        });

        // Hero image rotation
const images = [
    'assests/cold coffee.png',
    'assests/oreeshake.png',
    'assests/mojito.png',
    'assests/Cake.png'
];

let currentIndex = 0;
const heroImg = document.getElementById('heroImg');

if (heroImg) {
    setInterval(() => {
        heroImg.style.opacity = '0';
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % images.length;
            heroImg.src = images[currentIndex];
            heroImg.style.opacity = '1';
        }, 500);
    }, 4000);
}

        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Unobserve after animation to improve performance
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Cart counter animation
        const cartIcon = document.querySelector('.cart-icon');
        const cartCount = document.querySelector('.cart-count');

        if (cartIcon && cartCount) {
            cartIcon.addEventListener('click', () => {
                // Animate cart
                cartIcon.style.transform = 'scale(1.2) rotate(10deg)';
                setTimeout(() => {
                    cartIcon.style.transform = '';
                }, 300);
                alert('Cart functionality coming soon!');
            });
        }

        // Order button functionality
        const orderBtn = document.querySelector('.order-btn');
        if (orderBtn) {
            orderBtn.addEventListener('click', () => {
                alert('Online ordering coming soon!');
            });
        }

        // Add click animation for menu cards
        document.querySelectorAll('.menu-card').forEach(card => {
            card.addEventListener('click', function(e) {
                // Don't trigger if clicking on the link
                if (!e.target.closest('.view-menu')) {
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 200);
                }
            });
        });

        // Video play/pause functionality
        const videoContainer = document.querySelector('.video-container');
        const video = document.querySelector('.video-container video');
        const playBtn = document.querySelector('.play-btn');

        if (video && playBtn) {
            playBtn.addEventListener('click', () => {
                if (video.paused) {
                    video.play();
                    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    video.pause();
                    playBtn.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }

        // Newsletter form handling
        const newsletterForm = document.querySelector('.newsletter');
        if (newsletterForm) {
            const newsletterBtn = newsletterForm.querySelector('button');
            const newsletterInput = newsletterForm.querySelector('input');
            
            newsletterBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const email = newsletterInput.value;
                
                if (email && email.includes('@')) {
                    // Success animation
                    newsletterBtn.innerHTML = '<i class="fas fa-check"></i>';
                    newsletterBtn.style.background = 'linear-gradient(135deg, #7CB342, #00B4D8)';
                    newsletterInput.value = '';
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        newsletterBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                        newsletterBtn.style.background = '';
                    }, 2000);
                } else {
                    // Error animation
                    newsletterInput.style.borderColor = '#F72585';
                    setTimeout(() => {
                        newsletterInput.style.borderColor = '';
                    }, 1000);
                }
            });
        }

        // Prevent default on empty links
        document.querySelectorAll('a[href="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
            });
        });

        // Performance optimization: Lazy load images
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                            imageObserver.unobserve(img);
                        }
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // Add parallax effect to hero section
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const heroImage = document.querySelector('.hero-image');
                    const heroText = document.querySelector('.hero-text');
                    
                    if (heroImage && scrolled < window.innerHeight) {
                        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                    
                    if (heroText && scrolled < window.innerHeight) {
                        heroText.style.transform = `translateY(${scrolled * 0.1}px)`;
                    }
                    
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Animate stats on scroll
        const statNumbers = document.querySelectorAll('.stat-number');
        let statsAnimated = false;

        const animateStats = () => {
            if (statsAnimated) return;
            
            statNumbers.forEach(stat => {
                const finalValue = stat.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                const duration = 2000;
                const increment = numericValue / (duration / 16);
                let currentValue = 0;

                const updateStat = () => {
                    currentValue += increment;
                    if (currentValue < numericValue) {
                        stat.textContent = Math.floor(currentValue) + (finalValue.includes('+') ? '+' : '');
                        requestAnimationFrame(updateStat);
                    } else {
                        stat.textContent = finalValue;
                    }
                };

                updateStat();
            });
            
            statsAnimated = true;
        };

        // Trigger stats animation when they come into view
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }, { threshold: 0.5 });

        const aboutStats = document.querySelector('.about-stats');
        if (aboutStats) {
            statsObserver.observe(aboutStats);
        }

        console.log('Beanova Coffee - Website Loaded Successfully! ☕');