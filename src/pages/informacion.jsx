import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';
import '../styles/informacion.css';

const Informacion = () => {
  return (
    <section id="info" className="informacion-section">
      <div className="container">
        <div className="section-header">
          <h2>Información Útil</h2>
          <p>Todo lo que necesitás para tu visita</p>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">
              <MapPin size={48} />
            </div>
            <h3>Cómo Llegar</h3>
            <ul>
              <li>• Aeropuerto de Trelew (REL)</li>
              <li>• Ruta Nacional 3 (costa)</li>
              <li>• Ruta Nacional 25 y 40 (cordillera)</li>
              <li>• Terminal de ómnibus en principales ciudades</li>
            </ul>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Clock size={48} />
            </div>
            <h3>Mejor Época</h3>
            <ul>
              <li>• Ballenas: Jun - Dic</li>
              <li>• Pingüinos: Sep - Mar</li>
              <li>• Cordillera: Ene - Mar (verano)</li>
              <li>• Clima: Variable, traer abrigo</li>
            </ul>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Phone size={48} />
            </div>
            <h3>Contactos</h3>
            <ul>
              <li>• Emergencias: 911</li>
              <li>• Info Turística:</li>
              <li>• Secretaría de Turismo Puerto Madryn: Tel: (0280) 445-3504</li>
              <li>• Secretaría de Turismo Trevelin Tel: (02945) 48-0796</li>
              <li>• Oficina de Turismo Lago Puelo Tel: (02944) 49-9004</li>
              <li>• <a href="https://observatur.chubut.gov.ar/">https://observatur.chubut.gov.ar/</a></li>
               <li>• <a href="https://www.chubut.gob.ar/">https://www.chubut.gob.ar/  </a></li>
            </ul>
          </div>
        </div>

        <div className="map-container">
          <h3>Regiones de Chubut</h3>
          <div className="map-placeholder">
            <p>
              <iframe src="https://www.google.com/maps/d/u/0/embed?mid=17SzwPd_cx4tYBLmmIqswqfjo5ZToevs&ehbc=2E312F" width="1200" height="400"></iframe>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Informacion;