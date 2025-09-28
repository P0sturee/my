const btn = document.getElementById('magicBtn');
const messageArea = document.getElementById('messageArea');
const heartsContainer = document.getElementById('hearts');

const messages = [
    "Você é incrível! 🤍",
    "Seu sorriso ilumina tudo 💖",
    "Pensar em você me deixa feliz 😊",
    "Cada momento com você é especial 💌",
    "Espero que seu dia esteja lindo! 🤍"
];

btn.addEventListener('click', () => {
    // Mostrar mensagem aleatória
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    messageArea.textContent = randomMsg;

    // Criar coração animado
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.width = 20 + Math.random() * 20 + 'px';
    heart.style.height = heart.style.width;
    heart.style.animationDuration = 3 + Math.random() * 2 + 's';
    heartsContainer.appendChild(heart);

    // Remover coração depois da animação
    setTimeout(() => {
        heart.remove();
    }, 4000);
});
