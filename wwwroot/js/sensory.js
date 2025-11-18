// Sensory Game - Color Recognition
let sensoryScore = 0;
let sensoryRound = 1;
const maxRounds = 5;
let targetColorValue;

const colorMap = {
    'red': '#FF6B6B',
    'blue': '#4ECDC4',
    'green': '#95E1D3',
    'yellow': '#F7DC6F',
    'purple': '#BB8FCE',
    'orange': '#F8B739'
};

document.addEventListener('DOMContentLoaded', function() {
    loadNewRound();
    
    const colorButtons = document.querySelectorAll('.color-btn');
    colorButtons.forEach(btn => {
        const color = btn.getAttribute('data-color');
        btn.style.backgroundColor = colorMap[color];
        btn.onclick = function() { checkColor(color); };
    });
});

function loadNewRound() {
    const colors = Object.keys(colorMap);
    targetColorValue = colors[Math.floor(Math.random() * colors.length)];
    
    const targetColor = document.getElementById('targetColor');
    targetColor.style.backgroundColor = colorMap[targetColorValue];
    
    document.getElementById('sensoryRound').textContent = sensoryRound;
}

function checkColor(selectedColor) {
    if (selectedColor === targetColorValue) {
        sensoryScore++;
        sensoryRound++;
        document.getElementById('sensoryScore').textContent = sensoryScore;
        
        playSuccessSound();
        
        if (sensoryRound > maxRounds) {
            completeSensoryGame();
        } else {
            loadNewRound();
        }
    } else {
        playErrorSound();
        shake(document.querySelector('.color-options'));
    }
}

function completeSensoryGame() {
    location.href = '/Game/LevelComplete?gameType=Sensory&score=' + sensoryScore + '&maxScore=' + maxRounds;
}

function playSuccessSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

function playErrorSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    
    oscillator.frequency.value = 300;
    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

function shake(element) {
    element.classList.add('shake');
    setTimeout(() => {
        element.classList.remove('shake');
    }, 500);
}
