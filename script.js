
// =================================
// NEXORA — ACTIVE NAVIGATION
// =================================

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

function setActiveLink(id = '') {
    navLinks.forEach((link) => {
        link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${id}`
        );
    });
}

const observer = new IntersectionObserver((entries) => {
    const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleSections.length > 0) {
        setActiveLink(visibleSections[0].target.id);
    }
}, {
    rootMargin: '-20% 0px -60% 0px',
    threshold: [0, 0.1, 0.25, 0.5]
});

sections.forEach((section) => {
    observer.observe(section);
});

// Set Home as active when the page first opens
setActiveLink('home');

// =================================
// NEXORA — SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(
    '.about-content, .product-card, .service-card, .contact-section'
);

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});

console.log(revealElements.length);