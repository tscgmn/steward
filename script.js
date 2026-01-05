// ===== Mobile Menu Toggle =====
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');
const header = document.querySelector('.header');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenuBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ===== Header Scroll Effect =====
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add scrolled class when scrolled down
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Smooth Scroll for Anchor Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Intersection Observer for Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animateOnScroll = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(animateOnScroll, observerOptions);

// Observe elements that should animate in
document.querySelectorAll('.report-card, .step, .insight-card, .testimonial-card, .pricing-card, .use-case, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add animate-in styles
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ===== Stagger Animation for Grid Items =====
const staggerGridItems = () => {
    document.querySelectorAll('.reports-grid, .insights-grid, .testimonials-grid, .pricing-grid, .use-cases-grid').forEach(grid => {
        const items = grid.children;
        Array.from(items).forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
        });
    });
};

staggerGridItems();

// ===== Mobile Menu Button Animation =====
if (mobileMenuBtn) {
    const spans = mobileMenuBtn.querySelectorAll('span');

    const addMenuBtnStyles = () => {
        const menuStyle = document.createElement('style');
        menuStyle.textContent = `
            .mobile-menu-btn.active span:nth-child(1) {
                transform: rotate(45deg) translate(5px, 5px);
            }
            .mobile-menu-btn.active span:nth-child(2) {
                opacity: 0;
            }
            .mobile-menu-btn.active span:nth-child(3) {
                transform: rotate(-45deg) translate(6px, -6px);
            }
        `;
        document.head.appendChild(menuStyle);
    };

    addMenuBtnStyles();
}

// ===== Dropdown Menu Accessibility =====
document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const trigger = dropdown.querySelector('.dropdown-trigger');
    const menu = dropdown.querySelector('.dropdown-menu');

    if (trigger && menu) {
        // Keyboard navigation
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                menu.style.opacity = menu.style.opacity === '1' ? '0' : '1';
                menu.style.visibility = menu.style.visibility === 'visible' ? 'hidden' : 'visible';
            }
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                menu.style.opacity = '0';
                menu.style.visibility = 'hidden';
            }
        });
    }
});

// ===== DNA Helix Animation =====
const createDNAAnimation = () => {
    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;

    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.opacity = '0.08';
    heroVisual.innerHTML = '';
    heroVisual.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
        canvas.width = heroVisual.offsetWidth;
        canvas.height = heroVisual.offsetHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    let time = 0;

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#35374E';
        ctx.lineWidth = 2;

        const centerX = canvas.width / 2;
        const amplitude = canvas.width * 0.3;
        const frequency = 0.02;
        const speed = 0.02;

        // Draw helix strands
        for (let strand = 0; strand < 2; strand++) {
            ctx.beginPath();
            for (let y = 0; y < canvas.height; y += 5) {
                const offset = strand * Math.PI;
                const x = centerX + Math.sin(y * frequency + time + offset) * amplitude;
                if (y === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        }

        // Draw connecting rungs
        ctx.lineWidth = 1;
        for (let y = 20; y < canvas.height; y += 40) {
            const x1 = centerX + Math.sin(y * frequency + time) * amplitude;
            const x2 = centerX + Math.sin(y * frequency + time + Math.PI) * amplitude;
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            ctx.stroke();
        }

        time += speed;
        animationId = requestAnimationFrame(animate);
    };

    animate();

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationId);
    });
};

// Initialize DNA animation
createDNAAnimation();

// ===== Pricing Card Hover Effect =====
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        document.querySelectorAll('.pricing-card').forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.7';
            }
        });
    });

    card.addEventListener('mouseleave', function() {
        document.querySelectorAll('.pricing-card').forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ===== Console Easter Egg =====
console.log(`
%c Steward Genomics %c
Know your genes. Know yourself.

"For you created my inmost being;
 you knit me together in my mother's womb."
 — Psalm 139:13
`, 'font-size: 24px; font-family: Georgia, serif; color: #35374E;', '');
