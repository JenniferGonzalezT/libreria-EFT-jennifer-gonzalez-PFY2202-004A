import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Resuelve la ruta de API respetando base URLs en subdirectorios o entornos de prueba.
function obtenerUrlApi(rutaRelativa) {
  const base =
    (typeof window !== 'undefined' && window.__APP_BASE_URL__) ||
    import.meta.env.BASE_URL ||
    '/';
  const baseNormalizada = base.endsWith('/') ? base : `${base}/`;
  const rutaLimpia = rutaRelativa.replace(/^\/+/, '');
  return `${baseNormalizada}${rutaLimpia}`;
}

export const fetchUsuariosConPrestamos = createAsyncThunk(
  'prestamos/fetchUsuariosConPrestamos',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(obtenerUrlApi('api/usuarios-prestamos'));
      if (!response.ok) {
        if (response.status === 404) {
          return rejectWithValue(
            'No se encontró el listado de usuarios y préstamos (Error 404).',
          );
        }
        if (response.status === 500) {
          return rejectWithValue(
            'Error interno del servidor al consultar préstamos (Error 500).',
          );
        }
        return rejectWithValue(
          `Error al obtener préstamos (Código ${response.status}).`,
        );
      }

      const data = await response.json();
      return Array.isArray(data) ? data : [];
    } catch (error) {
      if (
        error instanceof TypeError ||
        error.message?.toLowerCase().includes('failed to fetch')
      ) {
        return rejectWithValue(
          'No pudimos conectar con el servicio de préstamos. Intenta nuevamente.',
        );
      }
      return rejectWithValue(
        error.message || 'Ocurrió un error inesperado al cargar los préstamos.',
      );
    }
  },
);

const initialState = {
  usuariosPrestamos: [],
  estado: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  generoSeleccionado: '',
};

const prestamosSlice = createSlice({
  name: 'prestamos',
  initialState,
  reducers: {
    seleccionarGenero(state, action) {
      state.generoSeleccionado = action.payload ?? '';
    },
    limpiarErrorPrestamos(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsuariosConPrestamos.pending, (state) => {
        state.estado = 'loading';
        state.error = null;
      })
      .addCase(fetchUsuariosConPrestamos.fulfilled, (state, action) => {
        state.estado = 'succeeded';
        state.usuariosPrestamos = action.payload;
        state.error = null;
      })
      .addCase(fetchUsuariosConPrestamos.rejected, (state, action) => {
        state.estado = 'failed';
        state.error =
          action.payload ||
          action.error?.message ||
          'No fue posible cargar los préstamos.';
      });
  },
});

export const { seleccionarGenero, limpiarErrorPrestamos } =
  prestamosSlice.actions;
export default prestamosSlice.reducer;
