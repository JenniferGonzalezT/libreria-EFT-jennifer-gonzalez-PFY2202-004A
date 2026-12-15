import { gql } from '@apollo/client';

export const GET_LIBROS_POR_GENERO = gql`
  query GetLibrosPorGenero($genero: String!) {
    librosPorGenero(genero: $genero) {
      id
      titulo
      autor
      isbn
      genero
      copiasTotales
      copiasPrestadas
      copiasDisponibles
      prestatarios {
        id
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`;
