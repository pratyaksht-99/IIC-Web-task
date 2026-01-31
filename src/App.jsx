import React, { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Events from './components/Events';
import Schedule from './components/Schedule';
import Footer from './components/Footer';


const App = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      // Follower cursor with delay
      setTimeout(() => {
        setFollowerPos({ x: e.clientX, y: e.clientY });
      }, 100);
    };
    
    window.addEventListener("mousemove", moveCursor);
    
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div className="cursor" style={{ left: cursorPos.x, top: cursorPos.y }}></div>
      <div className="cursor-follower" style={{ left: followerPos.x, top: followerPos.y }}></div>
      
      {/* Main Sections */}
      <Hero />
      <About />
      <Events />
      <Schedule />
      <Footer />
      
      {/* Font Awesome CDN */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Orbitron:wght@400;500;700&display=swap" rel="stylesheet" />
    </>
  );
};

export default App;
