let candleBlown = false;

const flame = document.getElementById('flame');
const candle = document.getElementById('candle');
const instruction = document.getElementById('instruction');
const blowBtn = document.getElementById('blowBtn');
const resetBtn = document.getElementById('resetBtn');
const confettiContainer = document.getElementById('confetti');

function blowOutCandle() {
    if (candleBlown) return;
    
    candleBlown = true;
    flame.classList.add('extinguished');
    blowBtn.style.display = 'none';
    
    setTimeout(() => {
        flame.style.display = 'none';
        instruction.textContent = '🎉 Happy Birthday Conor! 🎉';
        resetBtn.style.display = 'block';
        createConfetti();
    }, 500);
}

function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#a8e6cf'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.opacity = '1';
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

function resetCandle() {
    candleBlown = false;
    flame.classList.remove('extinguished');
    flame.style.display = 'block';
    instruction.textContent = 'Click the button to blow out the candle! 🎂';
    blowBtn.style.display = 'block';
    resetBtn.style.display = 'none';
    
    // Clear confetti
    confettiContainer.innerHTML = '';
}

blowBtn.addEventListener('click', blowOutCandle);
resetBtn.addEventListener('click', resetCandle);
