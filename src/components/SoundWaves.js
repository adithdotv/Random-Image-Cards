import React, { useEffect, useState } from 'react';

const SoundWaves = ({ x, y, onComplete }) => {
  const [waves, setWaves] = useState([]);

  useEffect(() => {
    // Create sound wave rings
    const newWaves = [];
    for (let i = 0; i < 4; i++) {
      newWaves.push({
        id: i,
        delay: i * 0.1,
        size: 50 + (i * 30)
      });
    }
    setWaves(newWaves);

    const cleanup = setTimeout(() => {
      onComplete();
    }, 1000);

    return () => clearTimeout(cleanup);
  }, [x, y, onComplete]);

  return (
    <>
      {waves.map(wave => (
        <div
          key={wave.id}
          className="sound-wave"
          style={{
            left: `${x - wave.size/2}px`,
            top: `${y - wave.size/2}px`,
            width: `${wave.size}px`,
            height: `${wave.size}px`,
            animationDelay: `${wave.delay}s`
          }}
        />
      ))}
    </>
  );
};

export default SoundWaves;