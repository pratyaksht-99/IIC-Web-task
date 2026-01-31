import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const About = () => {
  const aboutTextRef = useRef(null);
  const aboutVisualRef = useRef(null);
  const statsRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.from(aboutTextRef.current, {
      scrollTrigger: {
        trigger: aboutTextRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      duration: 1,
      x: -100,
      opacity: 0,
      ease: "power3.out"
    });
    
    gsap.from(aboutVisualRef.current, {
      scrollTrigger: {
        trigger: aboutVisualRef.current,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      duration: 1.5,
      x: 100,
      opacity: 0,
      ease: "power3.out"
    });
    
    statsRefs.current.forEach((stat, index) => {
      gsap.from(stat, {
        scrollTrigger: {
          trigger: stat,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        duration: 1,
        y: 30,
        opacity: 0,
        delay: index * 0.1,
        ease: "power3.out"
      });
    });
  }, []);

  const stats = [
    { number: "48", label: "Hours" },
    { number: "1000+", label: "Participants" },
    { number: "30", label: "Speakers" },
    { number: "15", label: "Workshops" }
  ];

  return (
    <section className="about">
      <div className="container">
        <h2 className="section-title">About The Event</h2>
        <p className="section-subtitle">
          Nexus TechFest is a premier technology conference bringing together innovators, 
          developers, and tech enthusiasts from around the globe.
        </p>
        <div className="about-content">
          <div className="about-text" ref={aboutTextRef}>
            <p>
              Join us for an immersive experience featuring cutting-edge workshops, 
              exciting hackathons, and insightful talks from industry leaders. 
              Explore the latest trends in AI, Web3, Cybersecurity, IoT, and more.
            </p>
            <p>
              Our mission is to foster innovation, collaboration, and learning 
              within the tech community. Whether you're a seasoned developer or 
              just starting your journey, Nexus TechFest has something for everyone.
            </p>
            <div className="stats">
              {stats.map((stat, index) => (
                <div 
                  className="stat-item" 
                  key={index}
                  ref={el => statsRefs.current[index] = el}
                >
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-visual" ref={aboutVisualRef}>
            <div className="visual-element"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;