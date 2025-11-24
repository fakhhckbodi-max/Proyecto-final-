import React from 'react';
import { Facebook, Instagram, Mail } from 'lucide-react';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>Descubrí Chubut</h3>
            <p>
              Proyecto final de desarrollo web sobre la provincia de Chubut, Argentina.
            </p>
          </div>

          <div className="footer-section">
            <h3>Enlaces Rápidos</h3>
            <ul>
              <li><a href="https://www.chubut.gob.ar/servicios/?result_id=190&titulo=culturaydeportes_turismo.html">Turismo</a></li>
              <li><a href="https://www.chubut.gob.ar/servicios/?result_id=189&titulo=culturaydeportes_cultura.html">Cultura</a></li>
              <li><a href="#naturaleza">Naturaleza</a></li>
              <li><a href="https://www.chubut.gob.ar/">Información</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contacto</h3>
            <div className="social-links">
              <a href="https://www.facebook.com/GobiernodelChubut/" aria-label="Facebook">
                <Facebook size={24} />
              </a>
              <a href="https://www.instagram.com/chubutgobierno/" aria-label="Instagram">
                <Instagram size={24} />
              </a>
              <a href="#" aria-label="Email">
                <Mail size={24} />
              </a>

            </div>
            <p style={{fontSize: '0.875rem'}}>
              Turismo Chubut: turismo.chubut.gov.ar
            </p>
            <p style={{fontSize: '1rem'}}> Telefonos de emergencias: </p>
            <p style={{fontSize: '1rem'}}> Policia: 101</p>
            <p style={{fontSize: '1rem'}}> Violencia de genero: 137</p>
            <p style={{fontSize: '1rem'}}> Bomberos: 100</p>
            <p style={{fontSize: '1rem'}}> Defensa civil: 103</p>
            <p style={{fontSize: '1rem'}}> Trata de personas: 145</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Descubrí Chubut - Proyecto Final</p>
          <p>Desarrollado por Franco Callantru y Jesus Bustos</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
