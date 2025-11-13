// Массив поддерживающих сообщений
const messages = [
    "Ты сильнее, чем думаешь!",
    "Ты заслуживаешь всего самого лучшего!",
    "Твоя улыбка - самое ценное!",
    "Ты справишься с любыми трудностями!",
    "Ты невероятно талантлива!",
    "Мир стал лучше с тобой в нём!",
    "Ты вдохновляешь окружающих!",
    "Твоё сердце полно доброты!",
    "Каждый день с тобой - это подарок!",
    "Ты делаешь этот мир прекраснее!"
];

// Создание плавающих сердечек
function createHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartSymbols = ['❤️', '💖', '💕', '💗', '💓', '💞'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
            
            heartsContainer.appendChild(heart);
            
            // Удаление сердечка после анимации
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }, i * 400);
    }
}

// Смена сообщения
function changeMessage() {
    const messageElement = document.getElementById('mainMessage');
    let currentIndex = 0;
    
    setInterval(() => {
        currentIndex = (currentIndex + 1) % messages.length;
        messageElement.style.opacity = '0';
        
        setTimeout(() => {
            messageElement.textContent = messages[currentIndex];
            messageElement.style.opacity = '1';
        }, 500);
        
    }, 3000);
}

// Анимация объятий
function setupHugButton() {
    const hugBtn = document.getElementById('hugBtn');
    
    hugBtn.addEventListener('click', function() {
        // Анимация кнопки
        this.style.transform = 'scale(0.95)';
        this.textContent = 'Обнимаю крепко-крепко! 🤗';
        
        // Создание дополнительных сердечек
        createSpecialHearts();
        
        // Восстановление кнопки
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        setTimeout(() => {
            this.textContent = 'Отправить ещё одно объятие 🤗';
        }, 2000);
    });
}

// Специальные сердечки для объятий
function createSpecialHearts() {
    const heartsContainer = document.querySelector('.floating-hearts');
    const heartSymbols = ['❤️', '💖', '🤗'];
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = '3s';
            heart.style.fontSize = '25px';
            heart.style.zIndex = '10';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 3000);
        }, i * 100);
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    createHearts();
    changeMessage();
    setupHugButton();
    
    // Продолжаем создавать сердечки
    setInterval(createHearts, 3000);
    
    // Добавляем интерактивность сообщениям поддержки
    const supportMessages = document.querySelectorAll('.support-messages p');
    supportMessages.forEach((msg, index) => {
        msg.style.animationDelay = (index * 0.2) + 's';
    });
});

// Добавляем эффект параллакса для фона
document.addEventListener('mousemove', function(e) {
    const card = document.querySelector('.card');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});