// Variables globales
let currentScreen = 1;
const music = document.getElementById('bgMusic');

// Crear pétalos cayendo
function createPetals() {
    const container = document.getElementById('petalsContainer');
    const petalCount = 25;

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.className = 'petal';
        
        petal.style.left = Math.random() * 100 + '%';
        
        const size = Math.random() * 6 + 5;
        petal.style.width = size + 'px';
        petal.style.height = size + 'px';
        
        const duration = Math.random() * 12 + 12;
        petal.style.animationDuration = duration + 's';
        
        petal.style.animationDelay = Math.random() * 6 + 's';
        
        container.appendChild(petal);
    }
}

// Cambiar de pantalla
function goToScreen(screenNumber) {
    const currentScreenElement = document.getElementById(`screen${currentScreen}`);
    currentScreenElement.classList.remove('active');
    
    setTimeout(() => {
        currentScreen = screenNumber;
        const newScreenElement = document.getElementById(`screen${screenNumber}`);
        newScreenElement.classList.add('active');
        
        if (screenNumber === 3) {
            createHeartsExplosion();
        }
    }, 300);
}

// Mover el botón "No" dentro del área visible
function moveButton() {
    const btnNo = document.getElementById('btnNo');
    const questionContent = document.querySelector('.question-content');
    
    if (!questionContent) return;
    
    // Obtener dimensiones del contenedor de la pregunta
    const containerRect = questionContent.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    
    // Calcular límites dentro del contenedor (con márgenes)
    const margin = 20;
    const minX = containerRect.left + margin;
    const maxX = containerRect.right - btnRect.width - margin;
    const minY = containerRect.top + 120; // Debajo de la pregunta
    const maxY = containerRect.bottom - btnRect.height - 80; // Arriba del hint
    
    // Generar posición aleatoria dentro de los límites
    let newX = minX + Math.random() * (maxX - minX);
    let newY = minY + Math.random() * (maxY - minY);
    
    // Verificar distancia con el botón "Sí"
    const btnYes = document.querySelector('.btn-yes');
    if (btnYes) {
        const yesRect = btnYes.getBoundingClientRect();
        const yesCenterX = yesRect.left + yesRect.width / 2;
        const yesCenterY = yesRect.top + yesRect.height / 2;
        const newCenterX = newX + btnRect.width / 2;
        const newCenterY = newY + btnRect.height / 2;
        
        const distance = Math.sqrt(
            Math.pow(newCenterX - yesCenterX, 2) + 
            Math.pow(newCenterY - yesCenterY, 2)
        );
        
        // Si está muy cerca del botón "Sí", intentar de nuevo
        if (distance < 140) {
            // Mover al lado opuesto
            if (newX < yesCenterX) {
                newX = Math.max(minX, yesCenterX - 200);
            } else {
                newX = Math.min(maxX, yesCenterX + 100);
            }
        }
    }
    
    // Aplicar posición
    btnNo.style.position = 'fixed';
    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';
    btnNo.style.zIndex = '5';
    
    // Cambiar texto
    const funnyTexts = [
        "No 😢",
        "Hazlo por nuestro perruno",
        "Piénsale bieeen 😭",
        "Ándale pues 💕",
        "No seas así 😔",
        "Por favooor ",
        "Noooo 😭"
    ];
    
    btnNo.textContent = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
    
    // Animación
    btnNo.style.transition = 'all 0.25s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    btnNo.style.transform = 'scale(0.85) rotate(-5deg)';
    
    setTimeout(() => {
        btnNo.style.transform = 'scale(1) rotate(0deg)';
    }, 150);
}

// Aceptar la propuesta
function acceptProposal() {
    goToScreen(3);
}

// Crear explosión de corazones
function createHeartsExplosion() {
    const container = document.getElementById('heartsExplosion');
    const heartCount = 25;
    const hearts = ['💕', '💖', '💗', '💝', '💞', '🌸', '🌺'];
    
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        heart.style.left = '50%';
        heart.style.top = '50%';
        
        const angle = (Math.PI * 2 * i) / heartCount;
        const distance = Math.random() * 250 + 150;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        heart.style.setProperty('--tx', tx + 'px');
        heart.style.setProperty('--ty', ty + 'px');
        
        heart.style.animationDelay = Math.random() * 0.2 + 's';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}

// Inicializar al cargar la página
window.addEventListener('load', () => {
    createPetals();
    
    // Intentar reproducir música automáticamente
    const playMusic = () => {
        music.play().catch(() => {
            // Si falla, intentar nuevamente con la primera interacción del usuario
            document.addEventListener('click', () => {
                music.play();
            }, { once: true });
        });
    };
    
    playMusic();
});

// Prevenir que el botón "No" se salga de la pantalla
window.addEventListener('resize', () => {
    const btnNo = document.getElementById('btnNo');
    if (btnNo.style.position === 'fixed') {
        const btnRect = btnNo.getBoundingClientRect();
        
        if (btnRect.right > window.innerWidth) {
            btnNo.style.left = (window.innerWidth - btnRect.width - 20) + 'px';
        }
        if (btnRect.bottom > window.innerHeight) {
            btnNo.style.top = (window.innerHeight - btnRect.height - 20) + 'px';
        }
        if (btnRect.left < 0) {
            btnNo.style.left = '20px';
        }
        if (btnRect.top < 0) {
            btnNo.style.top = '20px';
        }
    }
});