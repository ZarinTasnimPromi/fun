
import React, { useState, useEffect } from 'react';
import ValentineCard from './components/ValentineCard';
import Celebration from './components/Celebration';

const App: React.FC = () => {
  const [isAccepted, setIsAccepted] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; left: string; size: string; delay: string; duration: string }[]>([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: `${Math.random() * 30 + 10}px`,
      delay: `${Math.random() * 8}s`,
      duration: `${Math.random() * 5 + 5}s`,
    }));
    setHearts(newHearts);
  }, []);

  const handleAccept = () => {
    setIsAccepted(true);
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center relative overflow-hidden transition-all duration-1000 ${isAccepted ? 'bg-white' : 'bg-gradient-to-br from-pink-100 via-white to-red-100'}`}>
      {/* Floating background hearts - hidden on acceptance screen for "only yayy" rule */}
      {!isAccepted && hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-300 pointer-events-none floating-heart opacity-40 select-none"
          style={{
            left: heart.left,
            bottom: '-60px',
            fontSize: heart.size,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
          }}
        >
          {Math.random() > 0.5 ? '❤️' : '💖'}
        </div>
      ))}

      <div className="z-10 w-full flex justify-center">
        {!isAccepted ? (
          <ValentineCard onAccept={handleAccept} />
        ) : (
          <Celebration />
        )}
      </div>
    </div>
  );
};

export default App;
