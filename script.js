document.addEventListener('DOMContentLoaded', () => {
    let currentSlide = 0;
    const slides = document.querySelectorAll(".slide");
    const header = document.querySelector('header');

    // 1. Slider Functionality
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove("active"));
        
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add("active");
    }

    // Exporting function for HTML buttons
    window.changeSlide = function(step) {
        showSlide(currentSlide + step);
        resetTimer();
    };

    // Auto change every 5 seconds
    let slideTimer = setInterval(() => {
        changeSlide(1);
    }, 5000);

    function resetTimer() {
        clearInterval(slideTimer);
        slideTimer = setInterval(() => {
            changeSlide(1);
        }, 5000);
    }

    // 2. Header Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = "#000000";
            header.style.borderBottom = "1px solid #444";
        } else {
            header.style.backgroundColor = "rgba(18, 18, 18, 0.95)";
            header.style.borderBottom = "1px solid #333";
        }
    });
});

