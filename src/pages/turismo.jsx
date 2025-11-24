import React from 'react';
import Card from '../Components/card.jsx';
import '../styles/turismo.css';

const Turismo = () => {
  const lugares = [
    {
      title: 'Península Valdés',
      description: 'Reserva natural con ballenas, lobos y elefantes marinos. Patrimonio de la Humanidad.',
      image: '/src/assets/images/valdes.png'
    },
    {
      title: 'Puerto Madryn',
      description: 'Ciudad costera, puerta de entrada a la fauna marina patagónica.',
      image: '/src/assets/images/puerto-madryn.jpg'
    },
    {
      title: 'Trelew',
      description: 'Centro cultural con el Museo Paleontológico Egidio Feruglio (MEF).',
      image: '/src/assets/images/trelew.jpg.webp'
    },
    {
      title: 'Parque Nacional Los Alerces',
      description: 'Bosques milenarios, lagos cristalinos y montañas de la cordillera.',
      image: '/src/assets/images/los-alerces.jpg'
    },
    {
      title: 'Gaiman',
      description: 'Pueblo galés con casas de té y arquitectura europea del siglo XIX.',
      image: '/src/assets/images/gaiman.webp'
    },
    {
      title: 'Lago Puelo',
      description: 'Aguas turquesas rodeadas de bosques andino-patagónicos.',
      image: '/src/assets/images/lago-puelo.jpg'
    }
  ];

  return (
    <section id="turismo" className="turismo-section">
      <div className="container">
        <div className="section-header">
          <h2>Lugares Turísticos</h2>
          <p>Explorá los destinos más increíbles de la provincia</p>
        </div>
        
        <div className="cards-grid">
          {lugares.map((lugar, index) => (
            <Card 
              key={lugar.title}
              {...lugar}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Turismo;