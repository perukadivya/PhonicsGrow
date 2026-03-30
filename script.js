// ============================================
// PhonicsGrow - Main JavaScript
// ============================================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Mobile nav toggle ---
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile nav on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// --- Scroll animations (Intersection Observer) ---
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animations for grid items
            const siblings = entry.target.parentElement.querySelectorAll('.animate-on-scroll');
            const siblingIndex = Array.from(siblings).indexOf(entry.target);

            setTimeout(() => {
                entry.target.classList.add('visible');
            }, siblingIndex * 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

animateElements.forEach(el => observer.observe(el));

// --- Form submission to Google Sheets ---
const signupForm = document.getElementById('signupForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

// ========================================
// GOOGLE SHEETS INTEGRATION
// ========================================
// To connect this form to Google Sheets:
//
// 1. Go to https://docs.google.com/spreadsheets and create a new spreadsheet
// 2. Name it "PhonicsGrow Signups"
// 3. Add headers in Row 1: Timestamp | Parent Name | Child Name | Child Age | Phone | Email | Program | Message
// 4. Go to Extensions > Apps Script
// 5. Replace the code with the code from google-apps-script.js in this folder
// 6. Deploy > New deployment > Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 7. Copy the Web App URL and paste it below:
//
const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbw19hFV0qp4AxyX8nIuQZc4Z0AgwX88ah1xAoB_KXuVMimGihYsqtT9yQT0bQ9Ld9X3GQ/exec'; // <-- PASTE YOUR GOOGLE APPS SCRIPT WEB APP URL HERE

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    submitBtn.disabled = true;

    // Collect form data
    const formData = {
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        parentName: document.getElementById('parentName').value,
        childName: document.getElementById('childName').value,
        childAge: document.getElementById('childAge').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        program: document.getElementById('program').value,
        message: document.getElementById('message').value
    };

    try {
        if (GOOGLE_SHEET_URL) {
            // Submit to Google Sheets
            await fetch(GOOGLE_SHEET_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
        } else {
            // If no Google Sheet URL is configured, just simulate
            console.log('Form data (Google Sheet URL not configured):', formData);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }

        // Show success message
        signupForm.style.display = 'none';
        formSuccess.style.display = 'block';

    } catch (error) {
        console.error('Form submission error:', error);
        alert('Sorry, there was an error. Please try calling/WhatsApp instead.');
    } finally {
        // Reset button
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
    }
});

// --- Smooth scroll for anchor links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// --- Counter animation for stats ---
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    function updateCounter() {
        start += increment;
        if (start >= target) {
            element.textContent = target + (element.dataset.suffix || '');
            return;
        }
        element.textContent = Math.floor(start) + (element.dataset.suffix || '');
        requestAnimationFrame(updateCounter);
    }

    updateCounter();
}

// --- Parallax effect on hero shapes ---
document.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    shapes.forEach((shape, i) => {
        const speed = (i + 1) * 10;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

console.log('✦ PhonicsGrow website loaded successfully!');
