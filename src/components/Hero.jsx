import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const heroTitleRef = useRef(null);
  const heroTaglineRef = useRef(null);
  const heroButtonRef = useRef(null);

  useEffect(() => {
    gsap.from(heroTitleRef.current, {
      duration: 1.5,
      y: 100,
      opacity: 0,
      ease: "power3.out"
    });
    
    gsap.from(heroTaglineRef.current, {
      duration: 1.5,
      y: 50,
      opacity: 0,
      delay: 0.5,
      ease: "power3.out"
    });
    
    gsap.from(heroButtonRef.current, {
      duration: 1,
      scale: 0.5,
      opacity: 0,
      delay: 1,
      ease: "back.out(1.7)"
    });
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title" ref={heroTitleRef}>NEXUS TECHFEST 2024</h1>
        <p className="hero-tagline" ref={heroTaglineRef}>Where Innovation Meets Technology</p>
        <button className="btn btn-primary" ref={heroButtonRef}>Register Now</button>
      </div>
    </section>
  );
};

export default Hero;