import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Destino from "./pages/Destino";
import Promociones from "./pages/Promociones";

import './index.css';

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destino" element={<Destino />} />
        <Route path="/promociones" element={<Promociones />} />
      </Routes>

      <footer style={{ textAlign: 'center', padding: '24px 12px' }}>
        <p>Desarrollado por Mateo Alejandro Cossio Herrera</p>
      </footer>

    </BrowserRouter>
  );
}

export default App;
