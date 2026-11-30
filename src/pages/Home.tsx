import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';
import SEO from '../components/SEO';

function Home() {
  return (
    <div>
      <SEO titulo="Viajes y destinos en Bolivia" descripcion="Descubre destinos turísticos, paquetes, hospedaje y asesoramiento para tus vacaciones con TravelBol." imagen={travel} />

      <h1>TravelBol</h1>

      <img
        src={travel}
        alt="Señal de viaje en una playa"
        width="845"
        height="549"
        fetchPriority="high"
      />

      <p>
        Descubre destinos turísticos nacionales e internacionales.
      </p>

      <p>
        Nuestra agencia ofrece paquetes turísticos,
        hospedaje y asesoramiento para tus vacaciones.
      </p>

      <Link to="/destino">
        Ver destino destacado
      </Link>

      <br />

      <Link to="/promociones">
        Ver promociones
      </Link>

    </div>
  );
}

export default Home;
