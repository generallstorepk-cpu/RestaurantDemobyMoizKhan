document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Page Loader ---
    const pageLoader = document.querySelector('.page-loader');
    if (pageLoader) {
        window.addEventListener('load', () => {
            pageLoader.classList.add('hidden');
            // Optional: Remove from DOM after transition
            pageLoader.addEventListener('transitionend', () => {
                pageLoader.remove();
            }, { once: true });
        });
    }

    // --- 2. Custom Cursor & Mouse Glow ---
    const customCursor = document.querySelector('.custom-cursor');
    const cursorGlow = document.querySelector('.cursor-glow');

    if (customCursor && cursorGlow) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });

        // Enlarge cursor on interactive elements (links, buttons, cards)
        const interactiveElements = document.querySelectorAll('a, button, .btn, .glassmorphism, .cuisine-card, .menu-item, .signature-dish-card, .review-card, .gallery-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.style.width = '40px';
                customCursor.style.height = '40px';
                cursorGlow.style.width = '80px';
                cursorGlow.style.height = '80px';
                cursorGlow.style.opacity = '0.4';
            });
            el.addEventListener('mouseleave', () => {
                customCursor.style.width = '20px';
                customCursor.style.height = '20px';
                cursorGlow.style.width = '40px';
                cursorGlow.style.height = '40px';
                cursorGlow.style.opacity = '0.2';
            });
        });
    }

    // --- 3. Header Scroll Effect ---
    const mainHeader = document.querySelector('.main-header');
    if (mainHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                mainHeader.classList.add('scrolled');
            } else {
                mainHeader.classList.remove('scrolled');
            }
        });
    }

    // --- 4. Typing Animation (Hero Tagline) ---
    const typingTextElement = document.querySelector('.typing-text');
    const taglineWords = ["Excellence", "Taste", "Luxury", "Ambience"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 150; // Milliseconds per character

    function typeEffect() {
        const currentWord = taglineWords[wordIndex];
        const displayWord = isDeleting ? currentWord.substring(0, charIndex--) : currentWord.substring(0, charIndex++);
        typingTextElement.textContent = displayWord;

        let delta = typingSpeed;
        if (isDeleting) {
            delta /= 2; // Faster deleting
        }

        if (!isDeleting && charIndex === currentWord.length + 1) {
            delta = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === -1) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % taglineWords.length;
            delta = 500; // Pause before typing next word
        }

        setTimeout(typeEffect, delta);
    }

    if (typingTextElement) {
        typeEffect();
    }

    // --- 5. Animated Counters (Hero Stats) ---
    const statNumbers = document.querySelectorAll('.stat-number');
    const animateCount = (element) => {
        const target = parseFloat(element.dataset.target);
        const duration = 2000; // 2 seconds
        let start = 0;
        let increment = 1;
        if (target < 10) increment = 0.1; // For 4.9 rating
        const step = (target / duration) * increment * 10; // Adjust for smooth animation
        
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                clearInterval(timer);
                current = target;
            }
            element.textContent = target % 1 === 0 ? Math.floor(current) : current.toFixed(1);
        }, 10); // Update every 10ms
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => animateCount(num));
                observer.disconnect(); // Only animate once
            }
        });
    }, { threshold: 0.5 }); // When 50% of the element is visible

    const heroStatsSection = document.querySelector('.hero-stats');
    if (heroStatsSection) {
        counterObserver.observe(heroStatsSection);
    }

    // --- 6. Smooth Scrolling for Navigation Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- 7. Image Lazy Loading ---
    const lazyLoadImages = document.querySelectorAll('.lazy-load');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.dataset.src;

                // Handle cinematic background images
                if (img.classList.contains('cinematic-bg')) {
                    img.style.backgroundImage = `url('${src}')`;
                    img.style.setProperty('--bg-image', `url('${src}')`); // Set CSS variable
                } else if (img.classList.contains('cuisine-card')) {
                    // For cuisine cards, apply background image to card-front
                    const cardFront = img.querySelector('.card-front');
                    if (cardFront) {
                        cardFront.style.backgroundImage = `url('${src}')`;
                    }
                } else if (img.classList.contains('signature-dish-card')) {
                    // For signature dish cards, apply background image to pseudo-element
                    img.style.setProperty('--bg-image', `url('${src}')`); // Set CSS variable
                    img.style.backgroundImage = `url('${src}')`; // Fallback for browsers not supporting pseudo-element background-image
                    // Note: CSS pseudo-elements cannot directly use JS variables for background-image, so we'd typically inject a style tag or rely on parent bg
                    // For now, setting on the element itself and using a CSS var for potential :before styling
                    img.querySelector('.signature-dish-card::before')
                }
                else {
                    img.src = src;
                }
                img.classList.add('loaded'); // Add loaded class for fade-in effect
                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '0px 0px 100px 0px' // Load images when they are 100px from viewport
    });

    lazyLoadImages.forEach(img => {
        imageObserver.observe(img);
    });

    // --- 8. 3D Mouse Movement / Parallax for cards ---
    // This is a simplified example. For true 3D perspective, CSS `transform-style: preserve-3d;`
    // and `transform: rotateX(...) rotateY(...)` would be needed, plus dynamic shadow manipulation.

    const cards3D = document.querySelectorAll('.3d-card');
    cards3D.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // X position within the element.
            const y = e.clientY - rect.top;  // Y position within the element.

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * 10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * -10; // Max 10deg rotation

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
            // Optional: Dynamic shadow position can be calculated here
            // e.g., card.style.boxShadow = `calc(${rotateY}px / 2) calc(${rotateX}px / 2) 30px rgba(0,0,0,0.5)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
            // Reset shadow
        });
    });

    // --- 9. 3D Rotating Cuisine Cards ---
    const cuisineCards = document.querySelectorAll('.cuisine-card');
    cuisineCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // --- 10. Gallery Filtering ---
    const filterButtons = document.querySelectorAll('.gallery-filters .btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.dataset.filter;

            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category.includes(filter)) {
                    item.classList.remove('hidden');
                    item.style.display = 'block'; // Ensure visibility for masonry grid
                } else {
                    item.classList.add('hidden');
                    item.style.display = 'none'; // Hide completely for filtering
                }
            });
        });
    });

    // --- 11. Customer Review Slider ---
    const reviewsSlider = document.querySelector('.reviews-slider');
    let reviewScrollInterval;

    function startReviewSlider() {
        if (!reviewsSlider) return;
        reviewScrollInterval = setInterval(() => {
            // Scroll by one card width + gap
            reviewsSlider.scrollBy({
                left: reviewsSlider.children[0].offsetWidth + 32, // Card width + gap (2rem = 32px)
                behavior: 'smooth'
            });

            // If reached end, scroll back to start
            if (reviewsSlider.scrollLeft + reviewsSlider.clientWidth >= reviewsSlider.scrollWidth) {
                setTimeout(() => {
                    reviewsSlider.scrollTo({
                        left: 0,
                        behavior: 'smooth'
                    });
                }, 1000); // Wait a bit before resetting
            }
        }, 4000); // Change review every 4 seconds
    }

    function stopReviewSlider() {
        clearInterval(reviewScrollInterval);
    }

    if (reviewsSlider) {
        startReviewSlider();
        reviewsSlider.addEventListener('mouseenter', stopReviewSlider);
        reviewsSlider.addEventListener('mouseleave', startReviewSlider);
    }

    // --- 12. FAQ Accordion ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.closest('.accordion-item');
            accordionItem.classList.toggle('active');

            const content = header.nextElementSibling;
            if (accordionItem.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                content.style.maxHeight = '0';
            }

            // Close other open accordions
            accordionHeaders.forEach(otherHeader => {
                const otherItem = otherHeader.closest('.accordion-item');
                if (otherItem !== accordionItem && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = '0';
                }
            });
        });
    });


    // --- 13. Back to Top Button ---
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) { // Show button after scrolling 300px
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- 14. Floating Reservation Button ---
    const floatingReservationBtn = document.querySelector('.floating-reservation-btn');
    if (floatingReservationBtn) {
        window.addEventListener('scroll', () => {
            // Show when not in hero section and not near contact/footer
            const heroSection = document.getElementById('hero');
            const contactSection = document.getElementById('contact');
            const footer = document.querySelector('footer');

            const heroRect = heroSection ? heroSection.getBoundingClientRect() : { bottom: 0 };
            const contactRect = contactSection ? contactSection.getBoundingClientRect() : { top: window.innerHeight + 100 };
            const footerRect = footer ? footer.getBoundingClientRect() : { top: window.innerHeight + 100 };

            if (heroRect.bottom < 100 && (contactRect.top > window.innerHeight * 0.8) && (footerRect.top > window.innerHeight * 0.8)) {
                floatingReservationBtn.classList.add('show');
            } else {
                floatingReservationBtn.classList.remove('show');
            }
        });
    }


    // --- ADVANCED FEATURES (Placeholders/Concepts) ---

    // --- 15. Animated Background Particles ---
    function createParticle(container) {
        const particle = document.createElement('div');
        particle.classList.add('floating-element');
        container.appendChild(particle);

        const size = Math.random() * 5 + 3; // 3-8px
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random start position
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}%`;

        // Random animation duration and delay
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`; // 10-20s
        particle.style.animationDelay = `${Math.random() * 5}s`; // 0-5s delay
        particle.style.animationDirection = Math.random() > 0.5 ? 'alternate' : 'alternate-reverse';
        particle.style.animationFillMode = 'both';
        particle.style.opacity = Math.random() * 0.3 + 0.2; // 0.2-0.5 opacity

        // Remove particle after animation ends to prevent accumulation
        particle.addEventListener('animationend', () => particle.remove());
    }

    const sectionsWithParticles = document.querySelectorAll('.hero-section, .why-choose-us-section, .reviews-section, .contact-section');
    sectionsWithParticles.forEach(section => {
        // Create a dedicated particle container to keep them contained within the section's Z-index
        const particleContainer = document.createElement('div');
        particleContainer.style.position = 'absolute';
        particleContainer.style.top = '0';
        particleContainer.style.left = '0';
        particleContainer.style.width = '100%';
        particleContainer.style.height = '100%';
        particleContainer.style.overflow = 'hidden';
        particleContainer.style.pointerEvents = 'none';
        particleContainer.style.zIndex = '0'; // Behind content
        section.prepend(particleContainer); // Add to the beginning of the section

        for (let i = 0; i < 20; i++) { // 20 particles per section
            createParticle(particleContainer);
        }
    });

    // --- 16. Scroll Parallax Effect (for Hero background, already implemented with `background-attachment: fixed;`)
    // For more advanced layered parallax (different speeds for elements), you'd use JS to adjust `transform: translateY()`
    // based on scroll position and element's distance from viewport.
    
    // --- 17. Interactive Shadows / Dynamic Lighting (Concept) ---
    // This would involve calculating light source based on mouse position or time of day
    // and dynamically adjusting CSS `box-shadow` or `filter: drop-shadow()` properties,
    // or even using CSS variables for colors in gradients to simulate light.
    // Example: For `.3d-card` elements, you could calculate shadow spread/offset based on `rotateX`/`rotateY`.

    // --- 18. Smooth Camera-style Transitions (Concept) ---
    // This is very complex and typically involves a 3D rendering library (like Three.js, which is not vanilla JS)
    // or a sophisticated custom JS engine manipulating CSS `perspective`, `transform-origin`, and `transform`
    // properties of entire sections or wrapper elements. It would listen to scroll events
    // and smoothly interpolate camera angles/positions between predefined "scene" points.
    // Given the "pure HTML, CSS, and Vanilla JavaScript" constraint, a full implementation is beyond scope.
    // A simpler approximation could be achieved with scroll-triggered `transform: scale()` and `transform-origin`
    // changes for sections.

    // --- 19. Floating Food Cards (Concept) ---
    // This could be achieved using CSS `animation` for subtle up-down movements (similar to particles)
    // or by combining mouse parallax with `transform: translateZ()` for a true 3D float effect on hover.
    // The `.menu-item` elements have `floating-card` class, which is a hook for this.
    // Example CSS animation:
    // @keyframes floatHover {
    //     0% { transform: translateY(0); }
    //     50% { transform: translateY(-10px); }
    //     100% { transform: translateY(0); }
    // }
    // .floating-card:hover { animation: floatHover 2s ease-in-out infinite; }
    // Or for mouse interaction: integrate with the `.3d-card` mousemove logic.
});