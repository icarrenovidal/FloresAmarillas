const button = document.getElementById('loveButton');
const flowers = document.getElementById('flowers');
const message = document.getElementById('message');
const heartContainer = document.getElementById('heartContainer');
const floatingParticles = document.querySelector('.floating-particles');

let activated = false;

// Añadir más partículas flotantes de fondo
function createFloatingParticles() {
    const symbols = ["❀", "❁", "✿", "💮", "🌸"];
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.position = 'absolute';
        particle.style.fontSize = (Math.random() * 20 + 16) + 'px';
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        particle.style.color = i % 2 === 0 ? '#ffd54a' : '#fbc02d';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.animation = `float ${(Math.random() * 10 + 8)}s infinite ease-in-out`;
        particle.style.animationDelay = `-${Math.random() * 10}s`;
        floatingParticles.appendChild(particle);
    }
}

createFloatingParticles();

button.addEventListener('click', () => {
    if (activated) return;
    activated = true;

    // Efecto de confeti inicial
    createConfetti();

    // Ocultar flores y mensaje original con transición
    flowers.style.opacity = '0';
    flowers.style.transition = 'opacity 0.8s ease';
    
    message.style.opacity = '0';
    message.style.transition = 'opacity 0.8s ease';

    setTimeout(() => {
        flowers.style.display = 'none';
        message.textContent = '';
        message.style.opacity = '1';
        
        // Detectar si es dispositivo móvil
        const isMobile = window.innerWidth <= 768;
        
        // Crear mensaje principal
        const heart = document.createElement('div');
        heart.innerHTML = 'Eres mi persona favorita 💖';
        heart.style.fontSize = isMobile ? '1.8rem' : '2.2rem';
        heart.style.opacity = '0';
        heart.style.transition = 'all 1s ease';
        heart.style.marginBottom = '15px';
        heart.style.fontWeight = 'bold';
        heart.style.color = '#5d4037';
        heart.style.textAlign = 'center';
        heartContainer.appendChild(heart);

        // Crear mensaje con fecha especial
        const dateMessage = document.createElement('div');
        dateMessage.innerHTML = 'Juntos desde 18/10/2016 📅';
        dateMessage.style.fontSize = isMobile ? '1.2rem' : '1.5rem';
        dateMessage.style.opacity = '0';
        dateMessage.style.transition = 'all 1.5s ease 0.5s';
        dateMessage.style.marginBottom = '20px';
        dateMessage.style.color = '#7d5d3b';
        dateMessage.style.textAlign = 'center';
        dateMessage.style.lineHeight = '1.4';
        heartContainer.appendChild(dateMessage);

        setTimeout(() => {
            heart.style.opacity = '1';
            heart.style.transform = 'scale(1.05)';
            dateMessage.style.opacity = '1';
        }, 50);

        // Crear brillos animados más dispersos y suaves
        createSparkles();
        
        // Cambiar el texto del botón
        button.innerHTML = '<span class="button-text">¡Gracias por tanto!</span> <span class="button-icon">💝</span>';
        
    }, 800);
});

function createSparkles() {
    const sparkleCount = 25;
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.className = 'heart';
            sparkle.style.left = Math.random() * 90 + 'vw';
            sparkle.style.top = Math.random() * 50 + 'px';
            sparkle.style.fontSize = (Math.random() * 15 + 10) + 'px';
            sparkle.style.opacity = Math.random() * 0.8 + 0.3;
            sparkle.style.animationDuration = (Math.random() * 2 + 2) + 's';
            sparkle.style.animationDelay = (i * 0.1) + 's';
            heartContainer.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 3000);
        }, i * 100);
    }
}

function createConfetti() {
    const colors = ['#ffd54a', '#fbc02d', '#ffeb3b', '#fff59d', '#fffde7'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.width = (Math.random() * 10 + 5) + 'px';
        confetti.style.height = (Math.random() * 10 + 5) + 'px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}