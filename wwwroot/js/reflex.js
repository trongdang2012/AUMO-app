// Reflex Game - Click circles
let reflexScore = 0;
let reflexTime = 30;
let gameActive = false;
let circleTimeout;

function startReflexGame() {
    reflexScore = 0;
    reflexTime = 30;
    gameActive = true;
    
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('endBtn').style.display = 'inline-block';
    document.getElementById('reflexScore').textContent = reflexScore;
    document.getElementById('reflexTime').textContent = reflexTime;
    
    const container = document.getElementById('reflex-container');
    container.innerHTML = '';
    
    generateCircles();
    startCountdown();
}

function generateCircles() {
    if (!gameActive) return;
    
    const container = document.getElementById('reflex-container');
    const circle = document.createElement('div');
    circle.className = 'reflex-circle';
    
    const randomX = Math.random() * (container.clientWidth - 100);
    const randomY = Math.random() * (container.clientHeight - 100);
    
    circle.style.left = randomX + 'px';
    circle.style.top = randomY + 'px';
    circle.style.backgroundColor = getRandomColor();
    
    circle.onclick = function() {
        reflexScore++;
        document.getElementById('reflexScore').textContent = reflexScore;
        this.remove();
        playSuccessSound();
        setTimeout(generateCircles, 300);
    };
    
    container.appendChild(circle);
    
    circleTimeout = setTimeout(() => {
        if (circle.parentNode) {
            circle.remove();
            setTimeout(generateCircles, 500);
        }
    }, 1500);
}

function startCountdown() {
    const countdown = setInterval(() => {
        reflexTime--;
        document.getElementById('reflexTime').textContent = reflexTime;
        
        if (reflexTime <= 0) {
            clearInterval(countdown);
            gameActive = false;
            clearTimeout(circleTimeout);
            completeReflexGame();
        }
    }, 1000);
}

function completeReflexGame() {
    gameActive = false;
    const maxScore = 30;
    location.href = '/Game/LevelComplete?gameType=GrossMotor&score=' + reflexScore + '&maxScore=' + maxScore;
}

function getRandomColor() {
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F'];
    return colors[Math.floor(Math.random() * colors.length)];
}

function playSuccessSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 1000;
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}
