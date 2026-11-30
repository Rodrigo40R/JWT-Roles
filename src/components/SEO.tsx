import { Helmet } from 'react-helmet-async';

type Props = { titulo: string; descripcion: string; imagen?: string };

function SEO({ titulo, descripcion, imagen }: Props) {
  const url = window.location.origin + window.location.pathname;
  return (
    <Helmet>
      <title>{titulo} | TravelBol</title>
      <meta name="description" content={descripcion} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={`${titulo} | TravelBol`} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:url" content={url} />
      {imagen && <meta property="og:image" content={new URL(imagen, window.location.origin).href} />}
    </Helmet>
  );
}

export default SEO;
