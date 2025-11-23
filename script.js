// Celebration button functionality
const celebrateBtn = document.getElementById('celebrateBtn');
const confettiContainer = document.getElementById('confettiContainer');

// **PUT YOUR LINK HERE**
const redirectLink = 'https://www.youtube.com/watch?v=bJi8SWxFJcg'; // Replace with your actual link

celebrateBtn.addEventListener('click', () => {
    createConfetti();
    playBirthdaySong();
    
    // Hide button
    celebrateBtn.style.display = 'none';
    
    // Redirect to link in same tab after 5 seconds
    setTimeout(() => {
        window.location.href = redirectLink;
    }, 5000);
});

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#fd79a8', '#fdcb6e', '#e17055'];
    const confettiCount = 150;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, 3500);
        }, i * 20);
    }
}

// Play birthday song (visual effect)
function playBirthdaySong() {
    celebrateBtn.textContent = '🎉 Celebrating! 🎉';
    celebrateBtn.style.animation = 'pulse 0.5s ease-in-out 3';
    
    setTimeout(() => {
        celebrateBtn.textContent = 'Click thử đi hay lắm 🎉';
    }, 3000);
}

// Auto-celebrate on page load after a delay
window.addEventListener('load', () => {
    setTimeout(() => {
        createConfetti();
    }, 1500);
});

// Add sparkle effect on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '20px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkle 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkle {
        0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
        }
        50% {
            opacity: 1;
            transform: scale(1.2) rotate(180deg);
        }
        100% {
            opacity: 0;
            transform: scale(0) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);
