document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize AOS (Animate on Scroll)
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
    });

    // 2. Navbar Scroll Effect (Blur & Darken on scroll)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('nav-scrolled');
            navbar.classList.remove('py-6');
            navbar.classList.add('py-4');
        } else {
            navbar.classList.remove('nav-scrolled');
            navbar.classList.remove('py-4');
            navbar.classList.add('py-6');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const closeBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const openMenu = () => {
        mobileMenu.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden'; // prevent scrolling
    };

    const closeMenu = () => {
        mobileMenu.classList.add('translate-x-full');
        document.body.style.overflow = 'auto'; // allow scrolling
    };

    mobileBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    
    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // 4. Hero Background Crossfade Slider
    const heroBgContainer = document.getElementById('hero-bg-container');
    const heroImages = [
        'https://images.unsplash.com/photo-1546255193-ea40ced7f0b9?auto=format&fit=crop&w=1920&q=80', // Nine Arch Bridge
        'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=1920&q=80', // Surf
        'https://images.unsplash.com/photo-1588096344392-1e9bf4794212?auto=format&fit=crop&w=1920&q=80', // Sigiriya
        'https://images.unsplash.com/photo-1583011388656-dd25164999ab?auto=format&fit=crop&w=1920&q=80'  // Wildlife
    ];

    // Preload & Create slide elements
    heroImages.forEach((src, index) => {
        const slide = document.createElement('div');
        slide.classList.add('hero-slide');
        if (index === 0) slide.classList.add('active');
        slide.style.backgroundImage = `url('${src}')`;
        heroBgContainer.appendChild(slide);
    });

    // Crossfade Logic
    const slides = document.querySelectorAll('.hero-slide');
    let currentSlideIndex = 0;

    setInterval(() => {
        // fade out current
        slides[currentSlideIndex].classList.remove('active');
        
        // update index
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        
        // fade in next
        slides[currentSlideIndex].classList.add('active');
    }, 6000); // Change image every 6 seconds

    // 5. Initialize Swiper for Trending TikTok style slider
    const swiper = new Swiper('.trendingSwiper', {
        slidesPerView: 1.2,
        spaceBetween: 20,
        grabCursor: true,
        navigation: {
            nextEl: '.swiper-btn-next',
            prevEl: '.swiper-btn-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2.2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2.5,
                spaceBetween: 30,
            },
            1024: {
                slidesPerView: 3.5,
                spaceBetween: 40,
            },
        }
    });
});
