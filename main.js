// SPA Router Logic
const routes = {
    'home': document.querySelector('header.hero'),
    'about': document.querySelector('#about'),
    'skills': document.querySelector('#skills'),
    'projects': document.querySelector('#projects'),
    'resume': document.querySelector('#resume'),
    'hobbies': document.querySelector('#hobbies'),
    'movies': document.querySelector('#movies'),
    'contact': document.querySelector('#contact')
};

function navigate() {
    const hash = window.location.hash.replace('#', '') || 'home';

    // Deactivate all sections
    Object.values(routes).forEach(section => {
        if (section) {
            section.classList.remove('active');
            section.style.display = 'none';
        }
    });

    // Activate target section
    const target = routes[hash];
    if (target) {
        target.style.display = (target.tagName === 'HEADER') ? 'flex' : 'block';
        // Force reflow for transition
        target.offsetHeight;
        target.classList.add('active');
    }

    // Update Nav Active State
    document.querySelectorAll('.nav-links a').forEach(link => {
        const route = link.getAttribute('href').replace('#', '');
        link.style.opacity = (route === hash) ? '1' : '0.6';
        link.style.color = (route === hash) ? 'var(--accent-color)' : '#1d1d1f';
    });
}

window.addEventListener('hashchange', navigate);
window.addEventListener('load', navigate);

// Navbar Effect
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        nav.style.background = 'rgba(255, 255, 255, 0.85)';
    } else {
        nav.style.background = 'rgba(255, 255, 255, 0.5)';
    }
});

// Mobile Nav Toggle
const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileNavToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
}

// Close mobile nav when link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileNavToggle.querySelector('i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
    });
});

// Typewriter Effect
const typingName = document.getElementById('typing-name');
if (typingName) {
    const text = "Shreyash Gupta";
    let i = 0;
    typingName.textContent = ''; // Clear initial text

    function typeWriter() {
        if (i < text.length) {
            typingName.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 150);
        } else {
            // Optional: Remove cursor after typing
            typingName.style.borderRight = 'none';
        }
    }

    // Start typing when section is active
    const homeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(typeWriter, 500); // Small delay before starting
                homeObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    homeObserver.observe(document.querySelector('header.hero'));
}

// Profile Hover
const profileImg = document.querySelector('.profile-img-container');


if (profileImg) {
    profileImg.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = profileImg.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        profileImg.style.transform = `perspective(1000px) rotateX(${y * 15}deg) rotateY(${-x * 15}deg) scale(1.05)`;
    });
    profileImg.addEventListener('mouseleave', () => {
        profileImg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
}
