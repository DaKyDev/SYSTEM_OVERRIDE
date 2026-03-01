// --- Custom Cursor Logic ---
const cursor = document.querySelector('.custom-cursor');
const follower = document.querySelector('.cursor-follower');
const hoverElements = document.querySelectorAll('a, button, .hover-glitch');

document.addEventListener('mousemove', (e) => {
    // Immediate cursor update
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
    });
    
    // Smooth follower update
    gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: "power3.out"
    });
});

hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        follower.classList.add('hover-state');
    });
    el.addEventListener('mouseleave', () => {
        follower.classList.remove('hover-state');
    });
});

// --- Mouse Parallax Effect ---
document.addEventListener("mousemove", parallax);
function parallax(e) {
    const layers = document.querySelectorAll('.parallax-layer');
    layers.forEach(layer => {
        const speed = parseFloat(layer.getAttribute('data-speed'));
        // calculate movement distance based on center of screen
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        
        gsap.to(layer, {
            x: x,
            y: y,
            duration: 1.5,
            ease: "power2.out"
        });
    });
}

// --- Matrix Digital Rain Canvas ---
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 90s Grunge meets Matrix characters
const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%^&*()_+{}|:"<>?~`日ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ';
const letters = chars.split('');

const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) {
    drops[x] = 1;
}

function drawMatrix() {
    // Translucent black background to create trail
    ctx.fillStyle = 'rgba(5, 5, 5, 0.08)'; // Slightly more opaque to make it darker
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = fontSize + 'px "Share Tech Mono"';

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        
        // Randomly make some characters colored to add glitch/cyber factor
        let rand = Math.random();
        if (rand > 0.99) {
            ctx.fillStyle = '#ff003c'; // Cyber pink
        } else if (rand > 0.97) {
            ctx.fillStyle = '#fff'; // White flash
        } else if (rand > 0.95) {
            ctx.fillStyle = '#00f0ff'; // Cyber cyan
        } else {
            ctx.fillStyle = '#00ff41'; // Standard Matrix green
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        // Reset drop to top randomly
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 33); // ~30 fps

// Handle Window Resize for Canvas
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// --- Entry Animations via GSAP ---
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    // Hide initially
    gsap.set('.cyber-nav, .sub-headline, .headline, .description, .hero-actions', { opacity: 0, y: 30 });
    gsap.set('.hero-images img', { opacity: 0, scale: 1.05 });

    tl.to('.cyber-nav', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' })
      .to('.sub-headline', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('.headline', { opacity: 1, y: 0, duration: 0.8, ease: 'back.out(1.5)' }, '-=0.6')
      .to('.description', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('.hero-images img', { 
          opacity: 1, 
          scale: 1, 
          duration: 1.5, 
          stagger: 0.2, 
          ease: 'power3.out', 
          clearProps: "all" // clear GSAP styles to allow parallax to take over properly
      }, '-=1');
      
    // Quick glitch flash on load on the headline
    setTimeout(() => {
        gsap.to('.headline', {
            x: () => Math.random() * 10 - 5,
            y: () => Math.random() * 10 - 5,
            opacity: 0.8,
            duration: 0.05,
            repeat: 5,
            yoyo: true,
            onComplete: () => gsap.set('.headline', {x: 0, y: 0, opacity: 1})
        });
    }, 1500);
});
