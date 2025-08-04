import React, { useEffect } from 'react';

const Confetti = ({ onComplete }) => {
  useEffect(() => {
    // Create confetti pieces
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'celebration-overlay';
    document.body.appendChild(confettiContainer);

    const colors = ['#ff6b6b', '#4ecdc4', '#ffd93d', '#6bcf7f', '#ff8c42', '#c44569'];
    
    for (let i = 0; i < 50; i++) {
      const confettiPiece = document.createElement('div');
      confettiPiece.className = 'confetti';
      confettiPiece.style.left = Math.random() * 100 + '%';
      confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confettiPiece.style.animationDelay = Math.random() * 2 + 's';
      confettiPiece.style.animationDuration = (2 + Math.random() * 2) + 's';
      confettiContainer.appendChild(confettiPiece);
    }

    const cleanup = setTimeout(() => {
      document.body.removeChild(confettiContainer);
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(cleanup);
      if (document.body.contains(confettiContainer)) {
        document.body.removeChild(confettiContainer);
      }
    };
  }, [onComplete]);

  return null;
};

export default Confetti;