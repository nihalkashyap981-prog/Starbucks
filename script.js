// 1. Smooth Scroll Animation (Cards aur Content fade in)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
        }
    });
}, { threshold: 0.1 }); // 10% dikhte hi animate hoga

// Saare elements ko select karein jinko animate karna hai
const hiddenElements = document.querySelectorAll('.fade-in, .slide-up');
hiddenElements.forEach((el) => observer.observe(el));


// 2. Cinematic Image Effect (Images pulsing slowly like a video)
document.addEventListener("DOMContentLoaded", function() {
    const images = document.querySelectorAll('.img-container img');
    
    // Har image par ek smooth breathing/zoom effect lagayein
    images.forEach((img, index) => {
        // Thoda delay daal rahe hain taaki sabhi images ek saath zoom na hon
        setTimeout(() => {
            img.style.animation = `cinematicZoom 10s infinite alternate ease-in-out`;
        }, index * 500); // Har image 0.5 second ke gap se start hogi
    });
});

console.log("Brew & Bean website loaded successfully with Animations!");
