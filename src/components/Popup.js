import React, { useState, useEffect } from 'react';

const Popup = ({ imageName, onClose }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  
  // Construct the image path - images should be placed in public/images folder
  const imagePath = `/images/${imageName}`;

  useEffect(() => {
    // Trigger celebration after image loads
    if (isLoaded) {
      setTimeout(() => {
        setShowCelebration(true);
      }, 200);
    }
  }, [isLoaded]);

  const handleImageLoad = () => {
    setIsLoaded(true);
  };

  const handleClose = () => {
    // Add closing animation
    setShowCelebration(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  return (
    <div className={`popup ${isLoaded ? 'popup-loaded' : ''}`}>
      <button className="close-btn" onClick={handleClose}>
        ✖
      </button>
      
      {/* Fun celebration text */}
      {showCelebration && (
        <div className="celebration-text">
          <div className="tada-text">🎉 REVEALED! 🎉</div>
          <div className="actor-name">Actor #{imageName.match(/\d+/)?.[0] || '?'}</div>
        </div>
      )}
      
      <div className="image-container">
        <img 
          src={imagePath} 
          alt="Revealed Actor"
          onLoad={handleImageLoad}
          onError={(e) => {
            e.target.src = '/images/placeholder.jpg'; // fallback image
            setIsLoaded(true);
          }}
        />
        
        {/* Fun border effects */}
        {isLoaded && (
          <>
            <div className="image-glow"></div>
            <div className="image-sparkles">
              {[...Array(6)].map((_, i) => (
                <div key={i} className={`popup-sparkle sparkle-${i + 1}`}>✨</div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Popup;