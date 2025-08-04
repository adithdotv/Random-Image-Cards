import React, { useEffect, useState } from 'react';

const Fireworks = ({ x, y, onComplete }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Create firework particles
    const newParticles = [];
    const colors = ['#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#ff8c42', '#c44569'];
    
    for (let i = 0; i < 12; i++) {
      const angle = (i * 30) * (Math.PI / 180);
      const velocity = 100 + Math.random() * 50;
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      newParticles.push({
        id: i,
        x: x,
        y: y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        color: color,
        life: 1
      });
    }
    
    setParticles(newParticles);

    // Animate particles
    const animateParticles = () => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          x: particle.x + particle.vx * 0.02,
          y: particle.y + particle.vy * 0.02,
          vy: particle.vy + 2, // gravity
          life: particle.life - 0.02
        })).filter(particle => particle.life > 0)
      );
    };

    const interval = setInterval(animateParticles, 16);
    
    setTimeout(() => {
      clearInterval(interval);
      onComplete();
    }, 1500);

    return () => clearInterval(interval);
  }, [x, y, onComplete]);

  return (
    <>
      {particles.map(particle => (
        <div
          key={particle.id}
          className="firework-particle"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            backgroundColor: particle.color,
            opacity: particle.life,
            boxShadow: `0 0 10px ${particle.color}`
          }}
        />
      ))}
    </>
  );
};

export default Fireworks;