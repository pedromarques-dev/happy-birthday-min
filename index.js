// Countdown Logic
function updateCountdown() {
    const birthdayDate = new Date('March 29, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const duration = birthdayDate - now;

    if (duration > 0) {
        const days = Math.floor(duration / (1000 * 60 * 60 * 24));
        const hours = Math.floor((duration % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((duration % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    } else {
        // Birthday has arrived!
        document.querySelector('.countdown-section h2').innerText = "FELIZ ANIVERSÁRIO, YASMIN! 🎉";
        document.querySelector('.countdown-grid').style.display = 'none';
    }
}

// Initial call and set interval
updateCountdown();
setInterval(updateCountdown, 1000);

// Floating Hearts Logic
function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.innerHTML = '❤️';

    const size = Math.random() * 20 + 10;
    heart.style.fontSize = `${size}px`;

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create hearts periodically - not too many to keep it elegant
setInterval(createHeart, 800);

// Intersection Observer for Reveal Effects
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial styles and observe
document.querySelectorAll('.photo-card, .letter-card, .countdown-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    observer.observe(el);
});

// Dynamic Greeting based on time
