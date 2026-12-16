import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsuariosConPrestamos } from '../store/prestamosSlice';
import EstadoConsulta from '../components/EstadoConsulta';
import UsuarioPrestamoCard from '../components/UsuarioPrestamoCard';

export default function PrestamosUsuarios() {
  const dispatch = useDispatch();
  const { usuariosPrestamos, estado, error } = useSelector((state) => state.prestamos);

  useEffect(() => {
    if (estado === 'idle') {
      dispatch(fetchUsuariosConPrestamos());
    }
  }, [estado, dispatch]);

  const cargando = estado === 'idle' || estado === 'loading';
  const mensajeError = estado === 'failed' ? error : null;

  return (
    <section data-testid="vista-prestamos" className="page-container">
      <div className="mb-8">
        <h1 className="text-3xl font-serif font-bold text-color-oscuro mb-2">
          Usuarios y Libros Prestados
        </h1>
        <p className="text-stone-600">
          Listado de usuarios registrados y los ejemplares solicitados actualmente en préstamo.
        </p>
      </div>

      <EstadoConsulta
        cargando={cargando}
        error={mensajeError}
        onReintentar={() => dispatch(fetchUsuariosConPrestamos())}
        mensajeCarga="Cargando usuarios y préstamos..."
        vacio={!cargando && !mensajeError && usuariosPrestamos.length === 0}
        mensajeVacio="No hay usuarios o préstamos registrados en este momento."
        testIdVacio="prestamos-vacio"
      >
        <div
          data-testid="grid-usuarios-prestamos"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {usuariosPrestamos.map((usuario) => (
            <UsuarioPrestamoCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      </EstadoConsulta>
    </section>
  );
}
