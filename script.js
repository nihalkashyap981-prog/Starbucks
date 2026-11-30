// Scroll Animation using Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
});

// Saare elements ko select karein jinko animate karna hai
const hiddenElements = document.querySelectorAll('.fade-in, .slide-up');
hiddenElements.forEach((el) => observer.observe(el));

// Console message
console.log("Brew & Bean website loaded successfully!");
