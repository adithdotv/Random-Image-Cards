import React, { useState } from 'react';
import Card from './components/Card';
import Popup from './components/Popup';
import BlastEffect from './components/BlastEffect';
import Fireworks from './components/Fireworks';
import Confetti from './components/Confetti';
import Sparkles from './components/Sparkles';
import SoundWaves from './components/SoundWaves';

// Built-in cards data - exactly 8 cards
const initialCards = [
  { id: 1, number: '1', imageName: 'actor1.jpg' },
  { id: 2, number: '2', imageName: 'actor2.jpg' },
  { id: 3, number: '3', imageName: 'actor3.jpg' },
  { id: 4, number: '4', imageName: 'actor4.jpg' },
  { id: 5, number: '5', imageName: 'actor5.jpg' },
  { id: 6, number: '6', imageName: 'actor6.jpg' },
  { id: 7, number: '7', imageName: 'actor7.jpg' },
  { id: 8, number: '8', imageName: 'actor8.jpg' }
];

function App() {
  const [cards, setCards] = useState(initialCards);
  const [popupImage, setPopupImage] = useState(null);
  const [blasts, setBlasts] = useState([]);
  const [fireworks, setFireworks] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [soundWaves, setSoundWaves] = useState([]);
  const [screenShake, setScreenShake] = useState(false);



  const removeCard = (id) => {
    setCards(cards.filter(card => card.id !== id));
  };

  const showPopup = (imageName, event) => {
    setPopupImage(imageName);
    
    // Enhanced effects sequence
    const x = event.clientX;
    const y = event.clientY;
    
    // Trigger screen shake for dramatic effect
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 500);
    
    // Start with sound waves
    const soundWaveId = Date.now();
    setSoundWaves([...soundWaves, { id: soundWaveId, x, y }]);
    
    // Start with blast effect
    fireBlast(x, y);
    
    // Add sparkles around the click
    const sparkleId = Date.now() + 1;
    setSparkles([...sparkles, { id: sparkleId, x, y }]);
    
    // Add fireworks after a short delay
    setTimeout(() => {
      const fireworkId = Date.now() + 2;
      setFireworks([...fireworks, { id: fireworkId, x, y }]);
    }, 200);
    
    // Show confetti celebration
    setTimeout(() => {
      setShowConfetti(true);
    }, 400);
  };

  const closePopup = () => {
    setPopupImage(null);
  };

  const fireBlast = (x, y) => {
    const blastId = Date.now();
    const newBlast = { id: blastId, x, y };
    setBlasts([...blasts, newBlast]);

    setTimeout(() => {
      setBlasts(prev => prev.filter(blast => blast.id !== blastId));
    }, 700);
  };

  const resetCards = () => {
    setCards(initialCards);
    // Add celebration effects when resetting
    setShowConfetti(true);
  };

  // Cleanup functions for effects
  const removeFirework = (id) => {
    setFireworks(prev => prev.filter(fw => fw.id !== id));
  };

  const removeSparkle = (id) => {
    setSparkles(prev => prev.filter(sp => sp.id !== id));
  };

  const removeConfetti = () => {
    setShowConfetti(false);
  };

  const removeSoundWave = (id) => {
    setSoundWaves(prev => prev.filter(sw => sw.id !== id));
  };

  return (
    <div className={`App ${screenShake ? 'screen-shake' : ''}`}>
      <h1>🎉 Farewell Card Game</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button className="btn" onClick={resetCards}>
          🔄 Reset Cards
        </button>
      </div>

      <div className="card-grid">
        {cards.map(card => (
          <Card
            key={card.id}
            card={card}
            onRemove={removeCard}
            onReveal={showPopup}
          />
        ))}
      </div>

      {popupImage && (
        <Popup imageName={popupImage} onClose={closePopup} />
      )}

      {blasts.map(blast => (
        <BlastEffect key={blast.id} x={blast.x} y={blast.y} />
      ))}

      {fireworks.map(firework => (
        <Fireworks 
          key={firework.id} 
          x={firework.x} 
          y={firework.y} 
          onComplete={() => removeFirework(firework.id)}
        />
      ))}

      {sparkles.map(sparkle => (
        <Sparkles 
          key={sparkle.id} 
          x={sparkle.x} 
          y={sparkle.y} 
          onComplete={() => removeSparkle(sparkle.id)}
        />
      ))}

      {showConfetti && (
        <Confetti onComplete={removeConfetti} />
      )}

      {soundWaves.map(wave => (
        <SoundWaves 
          key={wave.id} 
          x={wave.x} 
          y={wave.y} 
          onComplete={() => removeSoundWave(wave.id)}
        />
      ))}
    </div>
  );
}

export default App;