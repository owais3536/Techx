'use strict';

/**
 * navbar toggle
 */

const navbar = document.querySelector('[data-navbar]');
const navbarToggleBtn = document.querySelector('[data-nav-toggle-btn]');
const navbarLinks = document.querySelectorAll('[data-navbar-link]');

navbarToggleBtn.addEventListener('click', function() {
    navbar.classList.toggle('active');
    this.classList.toggle('active');
});

for(let i = 0; i < navbarLinks.length; i++) {
    navbarLinks[i].addEventListener('click', function() {
        navbar.classList.toggle('active');
        navbarToggleBtn.classList.toggle('active');
    });
}

/**
 * header
 */

const header = document.querySelector('[data-header]');
const backTopBtn = document.querySelector('[data-back-top-btn]');

window.addEventListener('scroll', function() {
    if (window.scrollY >= 100) {
        header.classList.add('active');
        backTopBtn.classList.add('active');
    }else {
        header.classList.remove('active');
        backTopBtn.classList.remove('active');
    }
})
