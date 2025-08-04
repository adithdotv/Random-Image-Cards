import React, { useEffect, useState } from 'react';

const Sparkles = ({ x, y, onComplete }) => {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const newSparkles = [];
    
    for (let i = 0; i < 8; i++) {
      const offsetX = (Math.random() - 0.5) * 100;
      const offsetY = (Math.random() - 0.5) * 100;
      
      newSparkles.push({
        id: i,
        x: x + offsetX,
        y: y + offsetY,
        delay: Math.random() * 0.5
      });
    }
    
    setSparkles(newSparkles);

    const cleanup = setTimeout(() => {
      onComplete();
    }, 1500);

    return () => clearTimeout(cleanup);
  }, [x, y, onComplete]);

  return (
    <>
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            left: `${sparkle.x}px`,
            top: `${sparkle.y}px`,
            animationDelay: `${sparkle.delay}s`
          }}
        />
      ))}
    </>
  );
};

export default Sparkles;