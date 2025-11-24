import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import '../styles/card.css';

const Card = ({ title, description, image, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div className={`card ${isVisible ? 'visible' : ''}`}>
      <div className="card-image">
        <img 
          src={image} 
          alt={title}
        />
      </div>
      <div className="card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <button className="card-button" > <a href="https://www.google.com/maps/d/edit?mid=1cYQmcfYkMTsDL4dPQYgcPXgMW8rRyIs&usp=sharing"> ver mas </a>
        <MapPin size={16} />
        </button>
      </div>
    </div>
  );
};

export default Card;
