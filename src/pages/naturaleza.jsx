import React, { useState, useEffect } from 'react';
import { Mountain, MapPin, Fish } from 'lucide-react';
import '../styles/naturaleza.css';

const Naturaleza = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const fauna = [
    {
      name: 'Ballena Franca Austral',
      description: 'Visitan las aguas de Península Valdés entre junio y diciembre.',
      image: '/src/assets/fauna/ballena.jpg'
    },
    {
      name: 'Pingüinos de Magallanes',
      description: 'Colonias en Punta Tombo, una de las más grandes del mundo.',
      image: '/src/assets/fauna/pinguinos.jpg'
    },
    {
      name: 'Guanacos',
      description: 'Habitan la estepa patagónica en grandes manadas.',
      image: '/src/assets/fauna/guanacos.jpg'
    },
    {
      name: 'Lobos Marinos',
      description: 'Colonias permanentes en la costa atlántica.',
      image: '/src/assets/fauna/lobos-marinos.jpg'
    }
    ,{
      name: 'Huemul',
      description: 'Ciervo patagónico en peligro de extinción. Habita bosques cordilleranos y es símbolo nacional argentino.',
      image: '/src/assets/fauna/huemul.jpg'
    },
{
      name: 'Mara patagonica',
      description: 'Roedor grande parecido a una liebre. Corre veloz en la estepa y vive en pareja estable.',
      image: '/src/assets/fauna/mara.jpg'
    }
    ,{
      name: 'Zorro colorado',
      description: 'Carnívoro de pelaje rojizo. Se adapta a distintos ambientes y es clave en el equilibrio ecológico.',
      image: '/src/assets/fauna/zorro-colorado.jpg'
    }
    ,{
      name: 'Zorro gris',
      description: 'Más pequeño y de tonos grises. Se alimenta de frutos, insectos y pequeños animales.',
      image: '/src/assets/fauna/zorro-gris.jpg'
    }
     ,{
      name: 'Piche o mulita',
      description: 'Armadillo patagónico. Excava madrigueras y se protege con su caparazón duro.',
      image: '/src/assets/fauna/piche.webp'
    }
     ,{
      name: 'Zorrino',
      description: 'Pequeño mamífero que se defiende con su característico olor. Habita zonas rurales y serranas.',
      image: '/src/assets/fauna/zorrino.jpg'
    }
    ,{
      name: 'Martineta',
      description: 'Ave corredora de la estepa. No vuela mucho, pero es ágil y reconocible por su canto.',
      image: '/src/assets/fauna/martineta.jpg'
    }
     ,{
      name: 'Puma patagonico',
      description: 'Gran felino de la región. Predador tope que regula poblaciones de herbívoros.',
      image: '/src/assets/fauna/pumas.jpg'
    }
     ,{
      name: 'Avestruz',
      description: 'Ave corredora típica de la Patagonia. No vuela, pero alcanza gran velocidad en la estepa.',
      image: '/src/assets/fauna/avestruz.jpg'
    }
  ];

  const paisajes = [
    { name: 'Cordillera de los Andes', icon: <Mountain size={32} /> },
    { name: 'Meseta Patagónica', icon: <MapPin size={32} /> },
    { name: 'Costa Atlántica', icon: <Fish size={32} /> }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % fauna.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="naturaleza" className="naturaleza-section">
      <div className="container">
        <div className="section-header">
          <h2>Naturaleza Única</h2>
          <p>Fauna y paisajes extraordinarios</p>
        </div>

        <div className="carousel">
          <h3>Fauna Patagónica</h3>
          <div className="carousel-container">
            {fauna.map((animal, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentImage ? 'active' : ''}`}
              >
                <img 
                  src={animal.image} 
                  alt={animal.name}
                />
                <div className="carousel-caption">
                  <h4>{animal.name}</h4>
                  <p>{animal.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="carousel-dots">
            {fauna.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`carousel-dot ${index === currentImage ? 'active' : ''}`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 style={{textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem'}}>
            Paisajes Diversos
          </h3>
          <div className="paisajes-grid">
            {paisajes.map((paisaje, index) => (
              <div key={index} className="paisaje-card">
                <div className="paisaje-icon">
                  {paisaje.icon}
                </div>
                <h4>{paisaje.name}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className="gallery">
          <h3>Galería de Paisajes</h3>
          <div className="gallery-grid">
            {[
              '/src/assets/paisajes/paisaje-1.jpg',
              '/src/assets/paisajes/paisaje-2.jpg',
              '/src/assets/paisajes/paisaje-3.jpg',
              '/src/assets/paisajes/paisaje-4.jpg'
            ].map((img, num) => (
              <div key={num} className="gallery-item">
                <img 
                  src={img} 
                  alt={`Paisaje ${num + 1}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Naturaleza;