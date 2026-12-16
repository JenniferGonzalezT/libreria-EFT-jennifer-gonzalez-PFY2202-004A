import Spinner from './Spinner';
import MensajeError from './MensajeError';

export default function EstadoConsulta({
  cargando,
  error,
  onReintentar,
  vacio = false,
  mensajeCarga = 'Cargando...',
  mensajeVacio = 'No hay registros disponibles para mostrar.',
  mostrarInicioEnError = true,
  testIdVacio = 'estado-vacio',
  children,
}) {
  if (cargando) {
    return <Spinner mensaje={mensajeCarga} />;
  }

  if (error) {
    return (
      <MensajeError
        mensaje={error}
        onReintentar={onReintentar}
        mostrarInicio={mostrarInicioEnError}
      />
    );
  }

  if (vacio) {
    return (
      <div
        data-testid={testIdVacio}
        className="bg-white rounded-xl p-8 text-center shadow-sm border border-stone-200"
      >
        <p className="text-stone-600 font-medium">{mensajeVacio}</p>
      </div>
    );
  }

  return children;
}
