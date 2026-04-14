// Initialize Lucide icons
lucide.createIcons();

// Force scroll to top on reload
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

// Scroll Reveal Effect
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Trigger hero animations immediately on page load
window.addEventListener('load', () => {
    const heroReveals = document.querySelectorAll('.hero .reveal');
    heroReveals.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, i * 120);
    });
});

// ---- CHART LINE ANIMATION ON SCROLL ----
const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const lines = entry.target.querySelectorAll('.chart-line-red, .chart-line-green');
            lines.forEach((line, i) => {
                setTimeout(() => {
                    line.style.transition = 'stroke-dashoffset 3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                    line.style.strokeDashoffset = '0';
                }, i * 500);
            });

            const areas = entry.target.querySelectorAll('.chart-area');
            areas.forEach((area, i) => {
                setTimeout(() => {
                    area.style.opacity = '1';
                }, 1200 + i * 500);
            });

            const dots = entry.target.querySelectorAll('.chart-dots');
            dots.forEach((d, i) => {
                setTimeout(() => {
                    d.style.opacity = '1';
                }, 2200 + i * 300);
            });

            chartObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const chartsWrapper = document.getElementById('chartsWrapper');
if (chartsWrapper) chartObserver.observe(chartsWrapper);

// Navbar Scrolled State
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ---- COUNTER ANIMATION FOR AUTHORITY STATS ----
let statsAnimated = false;
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
        }
    });
}, { threshold: 0.5 });

const authoritySection = document.querySelector('.authority');
if (authoritySection) statsObserver.observe(authoritySection);

function animateStats() {
    const stats = document.querySelectorAll('.stat h3');
    const statsData = [
        { el: stats[0], final: '+200' },
        { el: stats[1], final: '99%' },
        { el: stats[2], final: '3-5 dias' },
        { el: stats[3], final: '24/7' }
    ];

    const numericStats = [
        { el: stats[0], target: 200, prefix: '+', suffix: '' },
        { el: stats[1], target: 99, prefix: '', suffix: '%' },
        { el: stats[3], target: 24, prefix: '', suffix: '/7' }
    ];

    // Animate numeric stats
    numericStats.forEach((stat, i) => {
        if (!stat.el) return;
        let current = 0;
        const increment = stat.target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= stat.target) {
                current = stat.target;
                clearInterval(timer);
            }
            stat.el.textContent = stat.prefix + Math.floor(current) + stat.suffix;
        }, 30 + i * 40);
    });

    // Set non-numeric stat immediately
    if (stats[2]) stats[2].textContent = '3-5 dias';
}

// ---- RIPPLE EFFECT ON BUTTON CLICK ----
document.querySelectorAll('.btn-primary, .btn-secondary, .domain-option').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        `;

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ---- FLOATING PARTICLES IN HERO ----
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        const tx = Math.random() * 100 - 50;
        const ty = Math.random() * 100 - 50;
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(16, 185, 129, 0.4);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatParticle ${5 + Math.random() * 10}s infinite ease-in-out;
            animation-delay: ${Math.random() * 5}s;
            pointer-events: none;
            z-index: 1;
        `;
        hero.appendChild(particle);
    }
}

const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes floatParticle {
        0%, 100% {
            transform: translate(0, 0) scale(1);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5);
        }
    }
`;
document.head.appendChild(particleStyle);

createParticles();

// ---- INTERACTIVE CHART HOVER EFFECT ----
document.querySelectorAll('.chart-box').forEach(chart => {
    chart.addEventListener('mouseenter', () => {
        const line = chart.querySelector('.chart-line-green, .chart-line-red');
        const area = chart.querySelector('.chart-area-green, .chart-area-red');
        if (line) {
            line.style.filter = line.classList.contains('chart-line-green')
                ? 'drop-shadow(0 4px 20px rgba(16, 185, 129, 0.6))'
                : 'drop-shadow(0 4px 20px rgba(239, 68, 68, 0.6))';
            line.style.strokeWidth = '3.5';
        }
        if (area) {
            area.style.opacity = '1';
        }
    });

    chart.addEventListener('mouseleave', () => {
        const line = chart.querySelector('.chart-line-green, .chart-line-red');
        if (line) {
            line.style.filter = '';
            line.style.strokeWidth = '';
        }
    });
});

// ---- NAVBAR ACTIVE LINK HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = '#10b981';
        }
    });
});



// ---- ANIMATED GRADIENT BACKGROUND ON HERO ----
const heroSection = document.querySelector('.hero');
if (heroSection) {
    const gradientOverlay = document.createElement('div');
    gradientOverlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: radial-gradient(ellipse at 50% 50%, rgba(16, 185, 129, 0.05) 0%, transparent 70%);
        animation: pulseGradient 4s ease-in-out infinite;
        pointer-events: none;
        z-index: 0;
    `;
    heroSection.appendChild(gradientOverlay);

    const gradientStyle = document.createElement('style');
    gradientStyle.textContent = `
        @keyframes pulseGradient {
            0%, 100% { opacity: 0.5; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.1); }
        }
    `;
    document.head.appendChild(gradientStyle);
}
