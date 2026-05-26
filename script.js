// ============================================================
// SECURITY PROTECTION — disable inspect / right-click
// ============================================================
(function () {
    // Disable right-click context menu
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    // Disable F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U, Ctrl+Shift+C
    document.addEventListener('keydown', function (e) {
        if (
            e.key === 'F12' ||
            (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key)) ||
            (e.ctrlKey && e.key === 'U') ||
            (e.ctrlKey && e.key === 'S')
        ) {
            e.preventDefault();
            return false;
        }
    });

    // DevTools open detection (size-based)
    var devOpen = false;
    setInterval(function () {
        var widthDiff = window.outerWidth - window.innerWidth > 160;
        var heightDiff = window.outerHeight - window.innerHeight > 160;
        if ((widthDiff || heightDiff) && !devOpen) {
            devOpen = true;
            document.body.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#0a0a0a;color:#e2b96f;font-family:sans-serif;font-size:1.5rem;text-align:center;flex-direction:column;gap:1rem"><svg viewBox="0 0 24 24" fill="none" stroke="#e2b96f" stroke-width="2" width="64" height="64"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><p>&#128274; Access Restricted</p><p style="font-size:1rem;color:#8a8a8a">Developer tools are not allowed on this page.</p><a href="." style="margin-top:1rem;color:#e2b96f;font-size:0.9rem">&#8592; Go Back</a></div>';
        } else if (!widthDiff && !heightDiff) {
            devOpen = false;
        }
    }, 1000);

    // Disable text selection
    document.addEventListener('selectstart', function (e) {
        if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
            e.preventDefault();
        }
    });

    // Disable drag
    document.addEventListener('dragstart', function (e) {
        e.preventDefault();
    });
})();

// ============================================================
// Welcome Screen
// ============================================================
var welcomeScreen = document.getElementById('welcome-screen');
setTimeout(function () {
    if (welcomeScreen) {
        welcomeScreen.style.opacity = '0';
        welcomeScreen.style.transition = 'opacity 0.5s ease';
        setTimeout(function () { welcomeScreen.style.display = 'none'; }, 500);
    }
}, 2500);

// ============================================================
// Mobile Menu
// ============================================================
var mobileToggle = document.getElementById('mobile-toggle');
var navLinks = document.getElementById('nav-links');
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', function () {
        navLinks.classList.toggle('active');
        var isOpen = navLinks.classList.contains('active');
        mobileToggle.innerHTML = isOpen
            ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
            : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    });
    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('active');
            mobileToggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
        });
    });
}

// ============================================================
// Active Nav on Scroll
// ============================================================
var sections = document.querySelectorAll('section');
var navItems = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', function () {
    var current = '';
    sections.forEach(function (section) {
        if (window.pageYOffset >= section.offsetTop - section.clientHeight / 3) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(function (item) {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) item.classList.add('active');
    });
});

// ============================================================
// Scroll Reveal
// ============================================================
var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            if (entry.target.id === 'skills') animateProgressBars();
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('section').forEach(function (section) {
    section.classList.add('hidden-section');
    observer.observe(section);
});

// Card Reveal
var cardObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
            setTimeout(function () {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, 80 * i);
            cardObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.skill-card, .project-card, .photo-package, .about-content').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardObserver.observe(el);
});

// ============================================================
// Progress Bars
// ============================================================
function animateProgressBars() {
    document.querySelectorAll('.progress').forEach(function (bar) {
        bar.style.width = bar.getAttribute('data-progress') + '%';
    });
}

// ============================================================
// Contact Form
// ============================================================
var contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        var btn = document.getElementById('submit-btn');
        var originalHTML = btn.innerHTML;
        btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16" style="animation:spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg> Sending...';
        btn.disabled = true;

        var formData = new FormData(contactForm);
        var object = Object.fromEntries(formData);
        var json = JSON.stringify(object);

        try {
            var response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: json
            });
            var result = await response.json();
            if (result.success) {
                btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!';
                btn.style.background = '#4ade80';
                btn.style.color = '#000';
                contactForm.reset();
            } else {
                throw new Error('Failed');
            }
        } catch (err) {
            btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg> Failed to Send';
            btn.style.background = '#f87171';
            btn.style.color = '#fff';
        }

        setTimeout(function () {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.style.color = '';
            btn.disabled = false;
        }, 3500);
    });
}

// Spin animation
var style = document.createElement('style');
style.textContent = '@keyframes spin { to { transform: rotate(360deg); } }';
document.head.appendChild(style);

// ============================================================
// Typing Effect
// ============================================================
var titleElement = document.querySelector('.title');
var titles = ['Full Stack Developer', 'IT Student', 'Freelance Photographer'];
var titleIndex = 0, charIndex = 0, isDeleting = false, typeSpeed = 100;
function typeEffect() {
    if (!titleElement) return;
    var currentTitle = titles[titleIndex];
    if (isDeleting) {
        titleElement.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        titleElement.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }
    if (!isDeleting && charIndex === currentTitle.length) { isDeleting = true; typeSpeed = 2000; }
    else if (isDeleting && charIndex === 0) { isDeleting = false; titleIndex = (titleIndex + 1) % titles.length; typeSpeed = 500; }
    setTimeout(typeEffect, typeSpeed);
}
setTimeout(typeEffect, 3000);