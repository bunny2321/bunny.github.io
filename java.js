const messages = [
    "ты сильнее, чем думаешь!",
    "ты заслуживаешь всего самого лучшего!",
    "твоя улыбка - самое ценное!",
    "ты справишься с любыми трудностями!",
    "ты невероятно талантлива!",
    "мир стал лучше с тобой в нём!",
    "ты вдохновляешь окружающих!",
    "твоё сердце полно доброты!",
    "каждый день с тобой - это подарок!",
    "ты делаешь этот мир прекраснее!"
];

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
            
            setTimeout(() => {
                heart.remove();
            }, 6000);
        }, i * 400);
    }
}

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

function setupToggleSupportButton() {
    const toggleBtn = document.getElementById('toggleSupportBtn');
    const messagesBlock = document.getElementById('supportMessagesBlock');
    
    toggleBtn.addEventListener('click', function() {
        const isVisible = messagesBlock.classList.toggle('is-visible');
        
        if (isVisible) {
            this.textContent = 'скрыть сообщения 👆';
        } else {
            this.textContent = 'показать ещё приятности 👇';
        }
    });
}

function setupAccordion() {
    const headers = document.querySelectorAll('.accordion-header');
    
    headers.forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.getAttribute('data-target');
            const targetContent = document.getElementById(targetId);
            
            if (targetContent) {
                if (targetContent.classList.contains('is-active')) {
                    targetContent.classList.remove('is-active');
                } else {
                    document.querySelectorAll('.accordion-content.is-active').forEach(content => {
                        content.classList.remove('is-active');
                    });
                    
                    targetContent.classList.add('is-active');
                }
            }
        });
    });
}

function setupHugButton() {
    const hugBtn = document.getElementById('hugBtn');
    
    hugBtn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        this.textContent = 'обнимаю крепко крепко 🤗';
        
        createSpecialHearts();
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        setTimeout(() => {
            this.textContent = 'отправить ещё одно объятие 🤗';
        }, 2000);
    });
}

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

document.addEventListener('DOMContentLoaded', function() {
    createHearts();
    changeMessage();
    setupHugButton();
    setupToggleSupportButton(); 
    setupAccordion();
    
    setInterval(createHearts, 3000);
});

document.addEventListener('mousemove', function(e) {
    if (window.innerWidth > 600) {
        const card = document.querySelector('.card');
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    }
});
