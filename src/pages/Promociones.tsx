import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";
import SEO from '../components/SEO';

function Promociones() {
  return (
    <div>
      <SEO titulo="Promociones de viajes" descripcion="Descubre promociones de viajes a Uyuni, Cusco, Río de Janeiro y Cartagena de Indias con TravelBol." imagen={promocion} />

      <h1>Promociones de Temporada</h1>

      <img
        src={promocion}
        alt="Imagen promocional de destinos turísticos"
        width="1108"
        height="980"
      />

      <ul>

        <li>
          Uyuni 3 días y 2 noches
        </li>

        <li>
          Cusco y Machu Picchu
        </li>

        <li>
          Río de Janeiro
        </li>

        <li>
          Cartagena de Indias
        </li>

      </ul>

      <p>
        Promociones válidas hasta fin de mes.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Promociones;
