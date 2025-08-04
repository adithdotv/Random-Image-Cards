import React, { useState } from 'react';

const Card = ({ card, onRemove, onReveal }) => {
  const [isRevealing, setIsRevealing] = useState(false);

  const handleCardClick = (event) => {
    setIsRevealing(true);
    
    // Add delay for animation effect
    setTimeout(() => {
      onReveal(card.imageName, event);
      setIsRevealing(false);
    }, 300);
  };

  const handleRemove = (event) => {
    event.stopPropagation();
    onRemove(card.id);
  };

  return (
    <div 
      className={`card ${isRevealing ? 'revealing' : ''}`} 
      onClick={handleCardClick}
    >
      {card.number}
      <button className="remove-btn" onClick={handleRemove}>
        ×
      </button>
    </div>
  );
};

export default Card;