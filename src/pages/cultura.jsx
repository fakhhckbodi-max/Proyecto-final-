import React from 'react';
import { Users, Mountain } from 'lucide-react';
import '../styles/cultura.css';

const Cultura = () => {
  const eventos = [
    { year: '1865', title: 'Llegada de los Colonos Galeses', description: 'Fundación de las primeras colonias galesas en el Valle del Chubut.' },
    { year: '1884', title: 'Creación del Territorio', description: 'Chubut se establece como territorio nacional.' },
    { year: '1955', title: 'Provincia de Chubut', description: 'Se convierte en provincia argentina.' },
    { year: '1999', title: 'Patrimonio de la Humanidad', description: 'Península Valdés es declarada Patrimonio Mundial por UNESCO.' }
  ];

  return (
    <section id="cultura" className="cultura-section">
      <div className="container">
        <div className="section-header">
          <h2>Cultura e Historia</h2>
          <p>Descubrí el legado de Chubut</p>
        </div>

        <div className="cultura-grid">
          <div className="cultura-content">
            <h3>
              <Users />
              Colonias Galesas
            </h3>
            <p>
              En 1865, llegaron los primeros colonos galeses a las costas de Chubut, buscando preservar su idioma y cultura. Hoy, pueblos como Gaiman, Trelew y Dolavon mantienen vivas estas tradiciones con casas de té, capillas y el idioma galés.
            </p>
            <div className="cultura-image">
              <img 
                src="/src/assets/images/colonia-galesa.jpg" 
                alt="Colonia Galesa"
              />
            </div>
          </div>

          <div className="cultura-content">
            <h3>
              <Mountain />
              Pueblos Originarios
            </h3>
            <p>
              Los tehuelches y mapuches habitaron estas tierras durante milenios. Su legado perdura en nombres de lugares, artesanías y en la memoria colectiva de la provincia.
            </p>
            <div className="cultura-image">
              <img 
                src="/src/assets/images/pueblos-originarios.webp" 
                alt="Pueblos Originarios"
              />
            </div>
          </div>
        </div>

        <div className="timeline">
          <h3>Línea de Tiempo</h3>
          <div className="timeline-container">
            <div className="timeline-line"></div>
            {eventos.map((evento, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-content">
                  <div className="timeline-dot"></div>
                  <span className="timeline-year">{evento.year}</span>
                  <h4>{evento.title}</h4>
                  <p>{evento.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cultura;