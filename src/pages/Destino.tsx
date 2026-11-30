import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";
import SEO from '../components/SEO';

function Destino() {
  return (
    <div>
      <SEO titulo="Salar de Uyuni" descripcion="Conoce el Salar de Uyuni en Bolivia, su efecto espejo y una opción de viaje con transporte, hospedaje y guía." imagen={uyuni} />

      <h1>Salar de Uyuni</h1>

      <img
        src={uyuni}
        alt="Paisaje del Salar de Uyuni en Bolivia"
        width="360"
        height="140"
      />

      <p>
        El Salar de Uyuni es el desierto de sal más grande
        del mundo y uno de los principales atractivos
        turísticos de Bolivia.
      </p>

      <p>
        Durante la temporada de lluvias se produce
        un espectacular efecto espejo que atrae
        visitantes de todo el mundo.
      </p>

      <p>
        Incluye transporte, hospedaje y guía turístico.
      </p>

      <Link to="/">
        ← Volver al Inicio
      </Link>

    </div>
  );
}

export default Destino;
