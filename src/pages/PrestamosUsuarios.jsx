import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsuariosConPrestamos } from '../store/prestamosSlice';
import {
  validarUsuariosPrestamos,
  filtrarUsuariosPrestamos,
} from '../utils/validators';
import EstadoConsulta from '../components/EstadoConsulta';
import BarraBusqueda from '../components/BarraBusqueda';
import UsuarioPrestamoCard from '../components/UsuarioPrestamoCard';

export default function PrestamosUsuarios() {
  const dispatch = useDispatch();
  const { usuariosPrestamos, estado, error } = useSelector(
    (state) => state.prestamos,
  );
  const [busqueda, setBusqueda] = useState('');

  // Solo consulta en el primer montaje ('idle') para reutilizar lo ya cargado en Redux.
  useEffect(() => {
    if (estado === 'idle') {
      dispatch(fetchUsuariosConPrestamos());
    }
  }, [estado, dispatch]);

  const usuariosValidos = useMemo(
    () => validarUsuariosPrestamos(usuariosPrestamos),
    [usuariosPrestamos],
  );

  const usuariosFiltrados = useMemo(
    () => filtrarUsuariosPrestamos(usuariosValidos, busqueda),
    [usuariosValidos, busqueda],
  );

  const cargando = estado === 'idle' || estado === 'loading';
  const mensajeError = estado === 'failed' ? error : null;
  const hayBusquedaActiva = busqueda.trim().length > 0;

  return (
    <section data-testid="vista-prestamos" className="page-container">
      <div className="mb-8 bg-white rounded-2xl p-5 sm:p-6 border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-color-oscuro mb-1.5">
            Usuarios y Libros Prestados
          </h1>
          <p className="text-stone-600 text-sm sm:text-base">
            Listado de usuarios registrados y los ejemplares solicitados actualmente en préstamo.
          </p>
        </div>

        <BarraBusqueda
          id="buscar-usuario"
          testId="input-buscar-usuario"
          etiqueta="Buscar usuario o libro prestado"
          valor={busqueda}
          onChange={setBusqueda}
          placeholder="Nombre, correo, título o ISBN..."
        />
      </div>

      <EstadoConsulta
        cargando={cargando}
        error={mensajeError}
        onReintentar={() => dispatch(fetchUsuariosConPrestamos())}
        mensajeCarga="Cargando usuarios y préstamos..."
        vacio={!cargando && !mensajeError && usuariosFiltrados.length === 0}
        mensajeVacio={
          hayBusquedaActiva
            ? 'No se encontraron usuarios o préstamos que coincidan con tu búsqueda.'
            : 'No hay usuarios o préstamos registrados en este momento.'
        }
        testIdVacio="prestamos-vacio"
      >
        <div
          data-testid="grid-usuarios-prestamos"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {usuariosFiltrados.map((usuario) => (
            <UsuarioPrestamoCard key={usuario.id} usuario={usuario} />
          ))}
        </div>
      </EstadoConsulta>
    </section>
  );
}
