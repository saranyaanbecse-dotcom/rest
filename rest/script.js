// Select elements from the DOM
const hamburger = document.getElementById('hamburger-btn');
const navMenu = document.getElementById('navMenu');

// Add click event listener to the hamburger button
hamburger.addEventListener('click', () => {
    // Toggle the 'active' class on the navigation menu
    navMenu.classList.toggle('active');
    
    // Toggle the aria-expanded attribute for accessibility
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true' || false;
    hamburger.setAttribute('aria-expanded', !isExpanded);
});

// Optional: Close the menu when a link is clicked (useful for single-page sites)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});


 let index = 0;
const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;

document.querySelector('.next').addEventListener('click', () => {
  index = (index + 1) % totalSlides;
  updateSlide();
});

document.querySelector('.prev').addEventListener('click', () => {
  index = (index - 1 + totalSlides) % totalSlides;
  updateSlide();
});

function updateSlide() {
  slides.style.transform = `translateX(${-index * 600}px)`; 
}

// Auto slide (optional)
setInterval(() => {
  index = (index + 1) % totalSlides;
  updateSlide();
}, 3000);
