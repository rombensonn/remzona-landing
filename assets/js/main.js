import { animate, hover, inView, stagger } from './vendor/motion.js';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
    const serviceLinks = document.querySelectorAll('[data-service]');
    const serviceSelect = document.querySelector('select[name="service"]');
    const phoneInput = document.querySelector('input[name="phone"]');
    const mobileCta = document.querySelector('.mobile-cta');
    const revealItems = [
        '.section-head',
        '.center-copy',
        '.service-card',
        '.media-card',
        '.soft-card',
        '.info-tile',
        '.image-tile',
        '.quote-tile',
        '.gallery-card',
        '.steps li',
        '.review-list blockquote',
        '.price-card',
        '.contact-grid > *',
        '.form-layout > *',
        '.faq-item',
    ].join(',');

    serviceLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (!serviceSelect) return;
            serviceSelect.value = link.dataset.service || '';
        });
    });

    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.value = phoneInput.value.replace(/[^\d+\-()\s]/g, '');
        });
    }

    if (mobileCta) {
        const toggleMobileCta = () => {
            mobileCta.classList.toggle('is-visible', window.scrollY > 420);
        };

        toggleMobileCta();
        window.addEventListener('scroll', toggleMobileCta, { passive: true });
    }

    if (prefersReducedMotion) return;

    animate('[data-motion="hero-copy"] > *', { opacity: [0, 1], y: [22, 0] }, {
        duration: .72,
        delay: stagger(.08),
        easing: [.22, 1, .36, 1],
    });

    animate('[data-motion="float-card"]', { opacity: [0, 1], y: [34, 0], scale: [.98, 1] }, {
        duration: .9,
        delay: .18,
        easing: [.22, 1, .36, 1],
    });

    animate('[data-motion="float-card"]', { y: [0, -8, 0] }, {
        duration: 5.5,
        repeat: Infinity,
        easing: 'ease-in-out',
    });

    inView(revealItems, (element) => {
        animate(element, { opacity: [0, 1], y: [34, 0] }, {
            duration: .72,
            easing: [.22, 1, .36, 1],
        });
    }, { margin: '0px 0px -12% 0px' });

    hover('.service-card, .soft-card, .info-tile, .quote-tile, .gallery-card, .steps li, .review-list blockquote, .faq-item', (element) => {
        animate(element, { y: -6, scale: 1.01 }, { duration: .24, easing: 'ease-out' });

        return () => animate(element, { y: 0, scale: 1 }, { duration: .24, easing: 'ease-out' });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const staticForm = document.querySelector('form[data-static-preview="true"]');
    if (!staticForm) return;

    staticForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const existingNotice = staticForm.querySelector('.notice');
        if (existingNotice) existingNotice.remove();
        const notice = document.createElement('div');
        notice.className = 'notice notice--success';
        notice.setAttribute('role', 'status');
        notice.textContent = 'Это демо на GitHub Pages: форма визуально работает, а отправка подключается на PHP-хостинге.';
        staticForm.prepend(notice);
    });
});
