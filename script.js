// Initialize AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 1000,
        once: true, // Crucial for mobile so elements don't hide improperly
        offset: 50,
    });
    
    // Refresh AOS once all images/fonts load to fix mobile height miscalculations
    window.addEventListener('load', () => {
        setTimeout(() => AOS.refresh(), 500);
    });
});

// Initialize Swiper.js
const swiper = new Swiper('.mySwiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
        rotate: 20,
        stretch: 0,
        depth: 200,
        modifier: 1,
        slideShadows: true,
    },
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

// Initialize Video Swiper
const videoSwiper = new Swiper('.videoSwiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
        rotate: 20,
        stretch: 0,
        depth: 200,
        modifier: 1,
        slideShadows: true,
    },
    loop: true,
    autoplay: {
        delay: 10000,
        disableOnInteraction: false,
    },
    spaceBetween: 30,
    pagination: {
        el: '.video-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.video-next',
        prevEl: '.video-prev',
    },
    on: {
        init: function () {
            // Give videos a tiny delay then play the first one if possible
            setTimeout(() => {
                const activeSlide = this.slides[this.activeIndex];
                const video = activeSlide.querySelector('video');
                if (video) {
                    video.play().catch(e => console.log('Autoplay blocked:', e));
                }
            }, 500);
        },
        slideChangeTransitionEnd: function () {
            // Pause all videos
            const allVideos = document.querySelectorAll('.videoSwiper video');
            allVideos.forEach(v => {
                v.pause();
                v.currentTime = 0; // Optional: reset to beginning
            });
            
            // Play active slide video
            const activeSlide = this.slides[this.activeIndex];
            const video = activeSlide.querySelector('video');
            if (video) {
                video.play().catch(e => console.log('Autoplay blocked:', e));
            }
        }
    }
});


/* =========================================
   TYPEWRITER EFFECT FOR LOVE LETTER
   ========================================= */
const typewriterElement = document.getElementById('typewriter');
const textToType = typewriterElement.innerHTML.trim();
typewriterElement.innerHTML = ''; // Clear text for animation
let typeIndex = 0;

function typeWriter() {
    if (typeIndex < textToType.length) {
        typewriterElement.innerHTML += textToType.charAt(typeIndex);
        typeIndex++;
        setTimeout(typeWriter, 50); // Typing speed
    }
}

// Trigger typing when section comes into view
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            typeWriter();
            observer.disconnect(); // Only run once
        }
    });
}, { threshold: 0.5 });
observer.observe(document.getElementById('love-letter'));


/* =========================================
   PAGE REFRESH SCROLL
   ========================================= */
// Prevent browser from remembering scroll position so it always starts at the Hero section
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Force scroll to top immediately and after load to beat browser scroll memories
window.scrollTo(0, 0);

window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

window.addEventListener('load', () => {
    // A tiny timeout defeats iOS Safari's stubborn scroll retention
    setTimeout(() => {
        window.scrollTo(0, 0);
    }, 10);
});


/* =========================================
   SURPRISE POPUP LOGIC
   ========================================= */
const finalBtn = document.getElementById('final-btn');
const popupOverlay = document.getElementById('popup-overlay');
const closePopup = document.getElementById('close-popup');
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const successMsg = document.getElementById('success-msg');

// Open Popup
finalBtn.addEventListener('click', () => {
    popupOverlay.classList.remove('hidden');
});

// Close Popup
closePopup.addEventListener('click', () => {
    popupOverlay.classList.add('hidden');
    successMsg.classList.add('hidden');
    btnYes.style.display = 'inline-block';
    
    // Reset the No button back to its usual container and behavior
    btnNo.style.display = 'inline-block';
    btnNo.style.position = 'static';
    btnNo.style.transition = 'all 0.2s';
    document.querySelector('.popup-buttons').appendChild(btnNo);
});

// "Yes" button actions
btnYes.addEventListener('click', () => {
    btnYes.style.display = 'none';
    btnNo.style.display = 'none';
    successMsg.classList.remove('hidden');
    createFloatingHearts();
});

// "Yes, but in blue" button logic (Cute little prank)
function btnRunAway() {
    // If inside the popup, move it to the body so CSS transform doesn't cage it!
    if (this.parentNode !== document.body) {
        const rect = this.getBoundingClientRect();
        this.style.position = 'fixed';
        this.style.left = `${rect.left}px`;
        this.style.top = `${rect.top}px`;
        this.style.zIndex = '9999';
        document.body.appendChild(this);
    }
    
    // Make the "No" button dodge the mouse!
    const maxX = window.innerWidth - this.offsetWidth - 20;
    const maxY = window.innerHeight - this.offsetHeight - 20;
    
    const x = Math.random() * maxX;
    const y = Math.random() * maxY;
    
    // Ensure smooth transition for "chasing" effect
    this.style.transition = 'all 0.3s ease-out';
    this.style.left = `${Math.max(20, x)}px`;
    this.style.top = `${Math.max(20, y)}px`;
}

btnNo.addEventListener('mouseover', btnRunAway);
btnNo.addEventListener('touchstart', function(e) {
    e.preventDefault(); // Prevents click on touchscreen tap
    btnRunAway.call(this);
});

// Function to generate floating hearts
function createFloatingHearts() {
    const heartCount = 30; // Number of hearts to spawn
    
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            const heart = document.createElement('i');
            heart.classList.add('fas', 'fa-heart', 'floating-heart');
            
            // Random horizontal position
            heart.style.left = Math.random() * 100 + 'vw';
            // Start at bottom of screen
            heart.style.top = '100vh';
            
            // Random sizes and colors
            const size = Math.random() * 30 + 10;
            heart.style.fontSize = `${size}px`;
            
            // Varied pinks and reds
            const colors = ['#ff85a2', '#ff4d6d', '#ff003c', '#ffb3c6'];
            heart.style.color = colors[Math.floor(Math.random() * colors.length)];
            
            document.body.appendChild(heart);
            
            // Remove after animation completes to keep DOM clean
            setTimeout(() => {
                heart.remove();
            }, 3000); // 3 seconds matches CSS floatUp animation
            
        }, i * 100); // Stagger the spawn times
    }
}
