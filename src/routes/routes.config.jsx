// Este archivo exporta un arreglo de configuración en lugar de un componente React;
// se desactiva la regla de Fast Refresh solo aquí para mantener las rutas centralizadas.
/* eslint-disable react-refresh/only-export-components */
import { lazy } from 'react';

const Home = lazy(() => import('../pages/Home'));
const PrestamosUsuarios = lazy(() => import('../pages/PrestamosUsuarios'));
const CatalogoPorGenero = lazy(() => import('../pages/CatalogoPorGenero'));
const NotFound = lazy(() => import('../pages/NotFound'));

export const rutasApp = [
  { path: '/', element: <Home /> },
  { path: '/prestamos', element: <PrestamosUsuarios /> },
  { path: '/catalogo', element: <CatalogoPorGenero /> },
  { path: '*', element: <NotFound /> },
];
