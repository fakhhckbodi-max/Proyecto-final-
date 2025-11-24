import React from 'react';
import '../styles/home.css';

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="home-overlay"></div>
      <div 
        className="home-background"
        style={{
          backgroundImage: 'url("/src/assets/images/hero-bg.jpg")',
        }}
      ></div>
      
      <div className="home-content">
        <h1>Descubrí Chubut</h1>
        <p>Naturaleza, historia y cultura en un solo lugar</p>
        <div className="home-buttons">
          <a href="#turismo" className="btn-primary">
            Explorar Turismo
          </a>
          <a href="#naturaleza" className="btn-secondary">
            Ver Naturaleza
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;