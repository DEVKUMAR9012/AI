// Simple confetti effect for celebrations
export const createConfetti = () => {
  const confettiCount = 50;
  const confetti = [];
  const colors = ['#0ea5e9', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

  for (let i = 0; i < confettiCount; i++) {
    const confettiPiece = document.createElement('div');
    confettiPiece.style.position = 'fixed';
    confettiPiece.style.width = '10px';
    confettiPiece.style.height = '10px';
    confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confettiPiece.style.left = `${Math.random() * 100}vw`;
    confettiPiece.style.top = '-10px';
    confettiPiece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confettiPiece.style.pointerEvents = 'none';
    confettiPiece.style.zIndex = '9999';
    confettiPiece.style.opacity = '0.9';
    
    document.body.appendChild(confettiPiece);
    confetti.push(confettiPiece);

    const animation = confettiPiece.animate(
      [
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { 
          transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 720}deg)`, 
          opacity: 0 
        }
      ],
      {
        duration: 3000 + Math.random() * 2000,
        easing: 'cubic-bezier(0.5, 0, 0.5, 1)'
      }
    );

    animation.onfinish = () => {
      confettiPiece.remove();
    };
  }

  return confetti;
};
