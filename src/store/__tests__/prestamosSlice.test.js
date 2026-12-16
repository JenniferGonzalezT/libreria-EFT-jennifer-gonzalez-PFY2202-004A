import { describe, test, expect } from '@jest/globals';
import { configureStore } from '@reduxjs/toolkit';
import { http, HttpResponse } from 'msw';
import { server } from '../../mocks/server';
import prestamosReducer, {
  fetchUsuariosConPrestamos,
  seleccionarGenero,
  limpiarErrorPrestamos,
} from '../prestamosSlice';

function crearStorePrueba() {
  return configureStore({
    reducer: {
      prestamos: prestamosReducer,
    },
  });
}

describe('prestamosSlice.js — estado global y thunk de préstamos', () => {
  test('actualiza generoSeleccionado y limpia errores con reducers síncronos', () => {
    const store = crearStorePrueba();

    expect(store.getState().prestamos.generoSeleccionado).toBe('');

    store.dispatch(seleccionarGenero('ficcion'));
    expect(store.getState().prestamos.generoSeleccionado).toBe('ficcion');

    store.dispatch(seleccionarGenero(null));
    expect(store.getState().prestamos.generoSeleccionado).toBe('');

    const estadoConError = prestamosReducer(
      {
        usuariosPrestamos: [],
        estado: 'failed',
        error: 'Error previo',
        generoSeleccionado: '',
      },
      limpiarErrorPrestamos(),
    );
    expect(estadoConError.error).toBeNull();
  });

  test('fetchUsuariosConPrestamos carga usuarios y préstamos exitosamente desde MSW', async () => {
    const store = crearStorePrueba();

    const accion = await store.dispatch(fetchUsuariosConPrestamos());
    expect(accion.meta.requestStatus).toBe('fulfilled');

    const estado = store.getState().prestamos;
    expect(estado.estado).toBe('succeeded');
    expect(estado.error).toBeNull();
    expect(Array.isArray(estado.usuariosPrestamos)).toBe(true);
    expect(estado.usuariosPrestamos.length).toBeGreaterThan(0);
  });

  test('maneja respuestas HTTP 404 y 500 con mensajes descriptivos', async () => {
    server.use(
      http.get('*/api/usuarios-prestamos', () =>
        HttpResponse.json({ message: 'No encontrado' }, { status: 404 }),
      ),
    );

    const store404 = crearStorePrueba();
    await store404.dispatch(fetchUsuariosConPrestamos());
    expect(store404.getState().prestamos.estado).toBe('failed');
    expect(store404.getState().prestamos.error).toMatch(/404/);

    server.use(
      http.get('*/api/usuarios-prestamos', () =>
        HttpResponse.json({ message: 'Fallo interno' }, { status: 500 }),
      ),
    );

    const store500 = crearStorePrueba();
    await store500.dispatch(fetchUsuariosConPrestamos());
    expect(store500.getState().prestamos.estado).toBe('failed');
    expect(store500.getState().prestamos.error).toMatch(/500/);
  });

  test('maneja errores de red (NetworkError) de forma controlada', async () => {
    server.use(
      http.get('*/api/usuarios-prestamos', () => HttpResponse.error()),
    );

    const store = crearStorePrueba();
    await store.dispatch(fetchUsuariosConPrestamos());

    expect(store.getState().prestamos.estado).toBe('failed');
    expect(store.getState().prestamos.error).toMatch(/conectar con el servicio/i);
  });

  test('maneja otros códigos HTTP (ej. 503), respuestas no-arreglo y errores inesperados', async () => {
    server.use(
      http.get('*/api/usuarios-prestamos', () =>
        HttpResponse.json({ message: 'Servicio no disponible' }, { status: 503 }),
      ),
    );

    const store503 = crearStorePrueba();
    await store503.dispatch(fetchUsuariosConPrestamos());
    expect(store503.getState().prestamos.estado).toBe('failed');
    expect(store503.getState().prestamos.error).toMatch(/503/);

    server.use(
      http.get('*/api/usuarios-prestamos', () =>
        HttpResponse.json({ invalido: true }, { status: 200 }),
      ),
    );

    const storeNoArray = crearStorePrueba();
    await storeNoArray.dispatch(fetchUsuariosConPrestamos());
    expect(storeNoArray.getState().prestamos.estado).toBe('succeeded');
    expect(storeNoArray.getState().prestamos.usuariosPrestamos).toEqual([]);

    server.use(
      http.get(
        '*/api/usuarios-prestamos',
        () => new HttpResponse('no-es-json', { status: 200 }),
      ),
    );

    const storeJsonRoto = crearStorePrueba();
    await storeJsonRoto.dispatch(fetchUsuariosConPrestamos());
    expect(storeJsonRoto.getState().prestamos.estado).toBe('failed');
    expect(typeof storeJsonRoto.getState().prestamos.error).toBe('string');
  });
});
