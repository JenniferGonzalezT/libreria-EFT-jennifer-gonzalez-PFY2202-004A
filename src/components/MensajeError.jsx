import { Link } from 'react-router';

export default function MensajeError({
  mensaje,
  onReintentar,
  mostrarInicio = true,
  testId = 'mensaje-error',
}) {
  return (
    <div
      data-testid={testId}
      role="alert"
      className="max-w-xl mx-auto my-8 p-6 bg-white border-l-4 border-color-primario rounded-r-xl shadow-sm text-center"
    >
      <h3 className="text-lg font-bold text-color-primario mb-2">
        Ocurrió un inconveniente al cargar los datos
      </h3>
      <p className="text-stone-600 text-sm mb-5">
        {mensaje || 'No pudimos completar la consulta en este momento.'}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {onReintentar && (
          <button
            type="button"
            data-testid="btn-reintentar"
            onClick={onReintentar}
            className="btn-primario"
          >
            Reintentar
          </button>
        )}
        {mostrarInicio && (
          <Link 
            to="/" 
            className="btn-secundario" 
            data-testid="link-volver-inicio"
          >
            Ir a préstamos
          </Link>
        )}
      </div>
    </div>
  );
}
