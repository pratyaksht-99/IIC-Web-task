import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Footer = () => {
  const columnRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    columnRefs.current.forEach((column, index) => {
      gsap.from(column, {
        scrollTrigger: {
          trigger: "footer",
          start: "top 80%",
          toggleActions: "play none none none"
        },
        duration: 1,
        y: 30,
        opacity: 0,
        delay: index * 0.2,
        ease: "power3.out"
      });
    });
  }, []);

  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column" ref={el => columnRefs.current[0] = el}>
            <h3 className="footer-title">Nexus TechFest</h3>
            <p>Where innovation meets technology. Join us for the most exciting tech event of 2024.</p>
            <div className="social-icons">
              <a href="#" className="social-icon"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-github"></i></a>
              <a href="#" className="social-icon"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
          <div className="footer-column" ref={el => columnRefs.current[1] = el}>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#"><i className="fas fa-chevron-right"></i> Home</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> About</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Events</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Schedule</a></li>
              <li><a href="#"><i className="fas fa-chevron-right"></i> Register</a></li>
            </ul>
          </div>
          <div className="footer-column" ref={el => columnRefs.current[2] = el}>
            <h3 className="footer-title">Contact Info</h3>
            <ul className="footer-links">
              <li><a href="#"><i className="fas fa-map-marker-alt"></i> Tech Park, Innovation District</a></li>
              <li><a href="#"><i className="fas fa-phone"></i> +1 (555) 123-4567</a></li>
              <li><a href="#"><i className="fas fa-envelope"></i> info@nexustechfest.com</a></li>
              <li><a href="#"><i className="fas fa-calendar-alt"></i> October 24-26, 2024</a></li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          &copy; 2024 Nexus TechFest. All rights reserved. | Designed with ❤️ for the tech community
        </div>
      </div>
    </footer>
  );
};

export default Footer;