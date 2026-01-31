import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Events = () => {
  const eventsRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    cardRefs.current.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: eventsRef.current,
          start: "top 70%",
          toggleActions: "play none none none"
        },
        duration: 1,
        y: 50,
        opacity: 0,
        delay: index * 0.2,
        ease: "power3.out"
      });
    });
  }, []);

  const events = [
    {
      id: 1,
      title: "AI & ML Hackathon",
      description: "Build intelligent solutions using machine learning and artificial intelligence. 48-hour coding marathon.",
      tags: ["AI", "ML", "Python", "48hrs"]
    },
    {
      id: 2,
      title: "Web3 Development",
      description: "Explore blockchain technology and create decentralized applications on the Ethereum network.",
      tags: ["Blockchain", "Solidity", "Web3", "Ethereum"]
    },
    {
      id: 3,
      title: "UI/UX Design Sprint",
      description: "Design thinking workshop focusing on user experience and interface design for modern applications.",
      tags: ["Design", "Figma", "UX", "Prototyping"]
    },
    {
      id: 4,
      title: "Cybersecurity CTF",
      description: "Capture The Flag competition testing your skills in ethical hacking and cybersecurity.",
      tags: ["Security", "CTF", "Hacking", "Network"]
    },
    {
      id: 5,
      title: "IoT Innovation",
      description: "Build connected devices and smart solutions using Internet of Things technology.",
      tags: ["IoT", "Hardware", "Arduino", "Raspberry Pi"]
    },
    {
      id: 6,
      title: "Data Science Challenge",
      description: "Analyze complex datasets and extract valuable insights using data science techniques.",
      tags: ["Data", "Analytics", "Python", "Visualization"]
    }
  ];

  return (
    <section className="events" ref={eventsRef}>
      <div className="container">
        <h2 className="section-title">Events & Tracks</h2>
        <p className="section-subtitle">
          Explore our diverse range of technical tracks and competitions designed 
          to challenge and inspire participants of all skill levels.
        </p>
        <div className="events-container">
          {events.map((event, index) => (
            <div 
              className="event-card" 
              key={event.id}
              ref={el => cardRefs.current[index] = el}
            >
              <div className="event-icon">
                <i className="fas fa-code"></i>
              </div>
              <h3 className="event-title">{event.title}</h3>
              <p className="event-description">{event.description}</p>
              <div className="event-tags">
                {event.tags.map((tag, tagIndex) => (
                  <span className="tag" key={tagIndex}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;