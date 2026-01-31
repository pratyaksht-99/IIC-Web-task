import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const Schedule = () => {
  const timelineRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    itemRefs.current.forEach((item, index) => {
      gsap.from(item, {
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 70%",
          toggleActions: "play none none none"
        },
        duration: 1,
        y: 50,
        opacity: 0,
        delay: index * 0.3,
        ease: "power3.out"
      });
    });
  }, []);

  const schedule = [
    { time: "09:00 AM", title: "Opening Ceremony", description: "Welcome address and keynote speech" },
    { time: "10:30 AM", title: "AI & ML Hackathon Kickoff", description: "Problem statement release and team formation" },
    { time: "01:00 PM", title: "Lunch & Networking", description: "Networking session with industry professionals" },
    { time: "02:30 PM", title: "Web3 Workshop", description: "Hands-on session on blockchain development" },
    { time: "04:30 PM", title: "UI/UX Design Sprint", description: "Design thinking workshop" },
    { time: "07:00 PM", title: "Cybersecurity CTF", description: "Capture the flag competition begins" }
  ];

  return (
    <section className="schedule">
      <div className="container">
        <h2 className="section-title">Event Schedule</h2>
        <p className="section-subtitle">
          Plan your TechFest experience with our detailed schedule of workshops, 
          competitions, and networking sessions.
        </p>
        <div className="timeline" ref={timelineRef}>
          {schedule.map((item, index) => (
            <div 
              className="timeline-item" 
              key={index}
              ref={el => itemRefs.current[index] = el}
            >
              <div className="timeline-content">
                <div className="timeline-time">
                  <i className="fas fa-clock"></i>
                  {item.time}
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;