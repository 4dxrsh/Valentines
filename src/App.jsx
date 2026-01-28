import { useState, useEffect, useRef } from "react";
import "./App.css";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";

function App() {
  const [step, setStep] = useState(0); 
  const [noCount, setNoCount] = useState(0);
  const [positions, setPositions] = useState([]);
  const containerRef = useRef(null);

  const totalImages = 16; 
  const images = Array.from({ length: totalImages }, (_, i) => `/img/${i + 1}.jpg`);

  const getVideoSrc = () => {
    if (step === 2) return "/videos/happy.mp4"; 
    if (noCount > 0) return "/videos/sad.mp4";   
    return "/videos/ask.mp4";                    
  };

  useEffect(() => {
    // 3 Rows x 4 Columns Grid logic
    const newPositions = images.map((_, index) => {
      const col = index % 4; 
      const row = Math.floor(index / 4);

      // SAFE ZONES (15% to 85%) - Keeps the center of the image on screen
      const baseLeft = 15 + (col * 22); 
      const baseTop = 15 + (row * 30); 

      const jitterX = Math.random() * 10 - 5; 
      const jitterY = Math.random() * 10 - 5;

      return {
        top: baseTop + jitterY + "%", 
        left: baseLeft + jitterX + "%", 
        rotate: Math.random() * 30 - 15,
        zIndex: Math.floor(Math.random() * 5),
      };
    });
    setPositions(newPositions);
  }, []);

  const handleYesClick = () => {
    setStep(2);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  const getNoText = () => {
    const phrases = ["No", "Chetana please?", "Don't do this!", "I'm gonna cry...", "Heartbroken 💔"];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="container" ref={containerRef}>
      <div className="flower-bg"></div>

      {/* SAFETY CHECK: Only render images if positions are calculated */}
      {positions.length > 0 && (
        <div className="scattered-background">
          {images.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt="memory"
              className="scatter-img"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                // THIS FIXES THE "UNDER SCREEN" ISSUE:
                // It centers the image on the coordinate
                x: "-50%", 
                y: "-50%",
                rotate: positions[index].rotate 
              }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              style={{
                top: positions[index].top,
                left: positions[index].left,
                zIndex: positions[index].zIndex,
                position: "absolute" // Forced here to be safe
              }}
              drag
              dragConstraints={containerRef}
            />
          ))}
        </div>
      )}

      {/* STEP 0: LANDING */}
      {step === 0 && (
        <motion.div 
          className="card center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Hi Gundu mouse🌸</h1>
          <p>I have a question for you.</p>
          <button className="primary-btn" onClick={() => setStep(1)}>
            Click Me 💌
          </button>
        </motion.div>
      )}

      {/* STEP 1: PROPOSAL */}
      {step === 1 && (
        <motion.div 
          className="card center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <video 
            key={getVideoSrc()} 
            className="gif-main" 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src={getVideoSrc()} type="video/mp4" />
          </video>
          <h2>Will you be my Valentine?</h2>
          <div className="btn-group">
            <button
              className="yes-btn"
              style={{ fontSize: `${noCount * 10 + 18}px` }}
              onClick={handleYesClick}
            >
              Yes 💖
            </button>
            <button className="no-btn" onClick={() => setNoCount(noCount + 1)}>
              {getNoText()}
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 2: SUCCESS */}
      {step === 2 && (
        <motion.div 
          className="card center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <h1>YAY! I LOVE YOU SO MUCH 💖</h1>
          <p>See you on the 16th (ifykyk)</p>
          
          <video 
            className="gif-main" 
            autoPlay 
            loop 
            muted 
            playsInline
            style={{ width: "180px", borderRadius: "15px" }} 
          >
            <source src="/videos/happy.mp4" type="video/mp4" />
          </video>
        </motion.div>
      )}
    </div>
  );
}

export default App;