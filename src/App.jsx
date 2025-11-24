import React from 'react';
import Navbar from './Components/navbar.jsx';
import Footer from './Components/footer.jsx';
import Home from './pages/home.jsx';
import Turismo from './pages/turismo.jsx';
import Cultura from './pages/cultura.jsx';
import Naturaleza from './pages/naturaleza.jsx';
import Informacion from './pages/informacion.jsx';

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <Turismo />
      <Cultura />
      <Naturaleza />
      <Informacion />
      <Footer />
    </div>
  );
}

export default App;