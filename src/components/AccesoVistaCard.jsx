import { Link } from 'react-router';

export default function AccesoVistaCard({
  titulo,
  descripcion,
  ruta,
  textoBoton,
  colorBorde = 'border-t-color-primario',
  testIdCard,
  testIdBoton,
}) {
  return (
    <article
      data-testid={testIdCard}
      className={`card-base border-t-4 ${colorBorde} flex flex-col justify-between`}
    >
      <div>
        <h2 className="text-2xl font-serif font-bold text-color-oscuro mb-2">
          {titulo}
        </h2>
        <p className="text-stone-600 text-sm sm:text-base mb-6">
          {descripcion}
        </p>
      </div>
      <div>
        <Link
          to={ruta}
          data-testid={testIdBoton}
          className="btn-primario inline-block"
        >
          {textoBoton}
        </Link>
      </div>
    </article>
  );
}
