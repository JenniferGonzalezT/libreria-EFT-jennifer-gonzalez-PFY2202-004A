# 📖 Lecturas para Todos — Préstamos y Catálogo Literario

## 📎 Descripción

Aplicación web SPA (Single Page Application) desarrollada con React y Vite para la asignatura **Desarrollo Frontend II (PFY2202)**. Permite consultar los préstamos activos por usuario con filtrado por nombre, explorar el catálogo literario por género con paginación (máximo 10 libros por página) y búsqueda por título, autor o ISBN, y gestionar el estado global con **Redux Toolkit**, integrando una **arquitectura híbrida REST + GraphQL** sobre un backend simulado con **Mock Service Worker (MSW)** y **Apollo Client**.


## 🚀 Características Principales

- **Integración Híbrida (REST + GraphQL) con MSW:**
  - **API REST (`GET /api/usuarios-prestamos` y `GET /api/generos`):** Permite consultar el listado de usuarios con sus préstamos (título, autor, ISBN, fecha de préstamo y fecha de devolución) y obtener los géneros literarios disponibles.
  - **API GraphQL (`GetLibrosPorGenero($genero: String)`):** Consultada mediante **Apollo Client** (`useQuery`) para obtener los libros por género, incluyendo copias disponibles, copias prestadas y prestatarios.
  - **Configuración con MSW:** Intercepción de peticiones tanto en el navegador (`msw/browser`) como en pruebas automatizadas (`msw/node`), con reinicio de *handlers* tras cada prueba.

- **Estado Global con Redux Toolkit y `useMemo`:**
  - Slice `prestamosSlice` con thunk asíncrono (`fetchUsuariosConPrestamos`) y reducers (`seleccionarGenero`, `limpiarErrorPrestamos`) para gestionar el estado global de préstamos, género seleccionado y errores.
  - Uso de `useMemo` para derivar filtros de usuarios y libros, paginación y validaciones sin recálculos innecesarios.

- **Catálogo por Género, Paginación y Búsqueda:**
  - Selector de género literario, paginación con límite de 10 libros por página (`Página X de Y`, botones anterior/siguiente), búsqueda en tiempo real por título, autor o ISBN con botón para limpiar, contador de resultados y estados de carga, error (con reintento) y vacío.

- **Validación Defensiva y Selectores Estables (`data-testid`):**
  - Validadores y filtros puros en `src/utils/validators.js` (`esTextoNoVacio`, `esEnteroNoNegativo`, `esLibroMockValido`, `esUsuarioMockValido`, `esPrestamoMockValido`, `esLibroCatalogoValido`, `validarLibrosCatalogo`, `esPrestamoUsuarioValido`, `esUsuarioPrestamoValido`, `validarUsuariosPrestamos`, `filtrarUsuariosPrestamos`, `filtrarLibrosCatalogo`).
  - Uso consistente de atributos `data-testid` junto con roles y etiquetas accesibles (`role="alert"`, `role="contentinfo"`, `aria-label`) para pruebas unitarias y E2E desacopladas de cambios visuales.

- **Enrutamiento, Code Splitting y Diseño con Tailwind CSS:**
  - Rutas centralizadas en `src/routes/routes.config.jsx` con carga diferida (`React.lazy` + `<Suspense>`), límite de error (`ErrorBoundaryVistas`) en `src/App.jsx` y vista comodín `404` (`NotFound`) con retorno al inicio.
  - Paleta personalizada (`color-primario`, `color-secundario`, `color-claro`, `color-oscuro`) en `tailwind.config.js` y clases reutilizables en `src/index.css` con `@layer components`.


## 🛠️ Tecnologías Utilizadas

- **Core:** React 19 (`useState`, `useEffect`, `useMemo`, `Suspense`, `lazy`)
- **Build Tool:** Vite 8
- **Enrutamiento:** React Router (`react-router`)
- **Estado Global:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Cliente GraphQL:** Apollo Client (`@apollo/client`, `graphql`)
- **API Mocking:** Mock Service Worker (`msw` v2)
- **Estilos:** Tailwind CSS v3
- **Despliegue:** GitHub Pages (`gh-pages`)
- **Testing Unitario e Integración:** Jest, React Testing Library (`@testing-library/react`, `user-event`, `jest-dom`), `jest-fixed-jsdom`, Babel y MSW (`msw/node`)
- **Testing E2E:** Cypress (`cypress`)
- **Calidad de Código (Linting):** ESLint (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)


## 📂 Estructura del Proyecto

```text
libreria/
├── cypress/
│   ├── e2e/
│   │   └── lecturas.cy.js               # 6 pruebas E2E de flujos completos con MSW (REST + GraphQL)
│   ├── fixtures/
│   │   └── example.json                 # Datos de ejemplo generados por Cypress
│   └── support/
│       ├── commands.js                  # Comandos personalizados de Cypress
│       └── e2e.js                       # Soporte global y reset de handlers MSW tras cada prueba
├── docs/
│   ├── 01-pag-Home.png                  # Captura página de inicio
│   ├── 02-pag-Prestamos.png             # Captura página de usuarios registrados y sus préstamos con filtros
│   ├── 03-pag-Prestamos-Busqueda-Exitosa.png         # Captura de préstamos de búsqueda con resultados
│   ├── 04-pag-Prestamos-Busqueda-SinResultados.png   # Captura de préstamos de búsqueda sin resultados
│   ├── 05-pag-Catalogo.png              # Captura página de catálogo por género con filtros y paginación
│   ├── 06-pag-Catalogo-Paginacion.png   # Captura de paginación en catálogo (10 máx)
│   ├── 07-pag-NotFound.png              # Captura de página no encontrada
│   ├── 08-resp-Mobile.png               # Captura la responsividad en dispositivos móviles
│   ├── 09-resp-Tablet.png               # Captura la responsividad en tablet
│   ├── 10-resp-Laptop.png               # Captura la responsividad en laptop
│   ├── 11-test-Cobertura-jest.png       # Captura del reporte de cobertura de Jest
│   ├── 12-test-Pruebas-cypress.png      # Captura de ejecución de pruebas E2E en Cypress
│   └── 13-test-Linting.png              # Captura de validación sin errores con ESLint
├── public/
│   └── mockServiceWorker.js             # Service Worker generado por MSW
├── src/
│   ├── __tests__/
│   │   ├── App.test.jsx                 # Pruebas de integración del layout y rutas
│   │   └── ErrorBoundaryApp.test.jsx    # Pruebas del límite de error en vistas
│   ├── components/
│   │   ├── __tests__/                   # Pruebas unitarias a los componentes
│   │   ├── AccesoVistaCard.jsx          # Tarjeta de acceso rápido en Home
│   │   ├── BarraBusqueda.jsx            # Buscador con limpieza de texto
│   │   ├── EstadoConsulta.jsx           # Gestor unificado de carga, error y vacío
│   │   ├── FiltrosCatalogo.jsx          # Selector de género y barra de búsqueda del catálogo
│   │   ├── Footer.jsx                   # Pie de página
│   │   ├── LibroCatalogoCard.jsx        # Tarjeta de libro con copias y prestatarios
│   │   ├── LibroCatalogoGrid.jsx        # Grilla del catálogo literario
│   │   ├── MensajeError.jsx             # Alerta accesible (role="alert") con reintento
│   │   ├── Navbar.jsx                   # Barra de navegación principal
│   │   ├── PaginacionCatalogo.jsx       # Controles de paginación (máx. 10 libros por página)
│   │   ├── Spinner.jsx                  # Indicador accesible de carga (role="status")
│   │   └── UsuarioPrestamoCard.jsx      # Tarjeta de usuario y detalle de sus préstamos
│   ├── graphql/
│   │   ├── __tests__/                   # Pruebas unitarias al cliente
│   │   ├── client.js                    # Fábrica de ApolloClient e InMemoryCache
│   │   └── queries.js                   # Consulta GraphQL GET_LIBROS_POR_GENERO
│   ├── mocks/
│   │   ├── browser.js                   # Worker MSW para el navegador
│   │   ├── data.js                      # Datos mock iniciales de usuarios, géneros y libros
│   │   ├── handlers.js                  # Manejadores REST y GraphQL
│   │   └── server.js                    # Servidor MSW para pruebas con Jest
│   ├── pages/
│   │   ├── __tests__/                   # Pruebas de integración de páginas
│   │   ├── CatalogoPorGenero.jsx        # Vista de catálogo por género, paginación y búsqueda
│   │   ├── Home.jsx                     # Vista principal con accesos a préstamos y catálogo
│   │   ├── NotFound.jsx                 # Vista comodín para rutas inexistentes (404)
│   │   └── PrestamosUsuarios.jsx        # Vista de préstamos por usuario y filtro por nombre
│   ├── routes/
│   │   └── routes.config.jsx            # Rutas centralizadas con React.lazy
│   ├── store/
│   │   ├── __tests__/                   # Pruebas del slice y estado global
│   │   ├── prestamosSlice.js            # Slice de Redux Toolkit y thunk REST
│   │   └── store.js                     # Configuración del store de Redux
│   ├── test-utils/
│   │   └── renderConProveedores.jsx     # Helper de renderizado con Router, Redux y Apollo
│   ├── utils/
│   │   ├── __tests__/                   # Pruebas unitarias de utilidades y validadores
│   │   ├── mockBuilders.js              # Constructores y normalizadores de datos mock
│   │   └── validators.js                # Validaciones defensivas y filtros puros
│   ├── App.jsx                          # Layout principal, rutas, Suspense y ErrorBoundary
│   ├── index.css                        # Directivas Tailwind y clases @layer components
│   ├── main.jsx                         # Punto de entrada e inicialización de MSW
│   └── setupTests.js                    # Configuración global de Jest y MSW
├── babel.config.cjs                     # Transformación para Jest en modo ESM
├── cypress.config.js                    # Configuración de Cypress (baseUrl)
├── eslint.config.js                     # Reglas de ESLint para React, Jest y Cypress
├── index.html
├── jest.config.cjs                      # Configuración de Jest y umbrales de cobertura
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js
```


## 🧪 Pruebas Automatizadas y Calidad de Código

### 1. Pruebas Unitarias e Integración (Jest + RTL + MSW)

```bash
# Ejecutar todas las suites de pruebas
npm test

# Ejecutar pruebas con reporte de cobertura
npm run test:coverage
```

### Resumen de cobertura (20 suites · 51 pruebas aprobadas)
| Métrica | Cobertura obtenida | Mínimo requerido |
| :--- | :--- | :--- |
| Sentencias (Stmts) | 98.23 % | 90 % |
| Funciones (Funcs) | 98.96 % | 90 % |
| Líneas (Lines) | 99.52 % | 90 % |
| Ramas (Branch) | 90.20 % | 90 % |

#### Captura `npm run test:coverage`:
![Reporte de cobertura con Jest](docs/11-test-Cobertura-jest.png)


### 2. Pruebas End-to-End (E2E) con Cypress
Las pruebas E2E validan los flujos completos en el navegador con Vite y MSW activos (`cypress/e2e/lecturas.cy.js`):
1. **Estructura principal y accesos de Home:** Verifica `Navbar`, `Footer`, vista inicial y accesos a Préstamos y Catálogo.

2. **Préstamos por Usuario:** Navega a `/prestamos`, filtra por nombre de usuario y comprueba el estado vacío sin coincidencias.

3. **Catálogo por Género, paginación y búsqueda por ISBN:** Revisa el listado inicial, filtra por género, navega entre páginas, busca por prefijo de ISBN, limpia la búsqueda y valida el estado vacío.

4. **Paginación con más de 10 libros y cambio de género:** Verifica la navegación entre páginas y el cambio de selección en el filtro de género.

5. **Error en consulta GraphQL y recuperación al reintentar:** Simula un error en `GetLibrosPorGenero`, comprueba la alerta y verifica la recuperación al reintentar.

6. **Ruta inexistente (`404`):** Visita una ruta no registrada, valida la vista 404 y regresa a `/`.


#### Opción 1: Ejecución manual (dos terminales)
En una terminal, levanta el servidor local de desarrollo:

```bash
npm run dev
```

En una segunda terminal, ejecuta Cypress en modo visual o en consola:

```bash
# Modo visual
npm run cy:open

# Modo consola
npm run cy:run
```


#### Opción 2: Ejecución automática (`start-server-and-test`)
Levanta automáticamente el servidor de Vite, espera que responda en `http://localhost:5173`, ejecuta la suite E2E y detiene el servidor al finalizar (requiere que el puerto `5173` esté disponible al iniciar):

```bash
npm run cy:e2e
```

#### Captura `npm run cy:e2e`:
![Ejecución de pruebas E2E con Cypress](docs/12-test-Pruebas-cypress.png)


### 3. Linting (ESLint)
```bash
# Validar sintaxis, reglas de React Hooks, Jest y Cypress
npm run lint
```

#### Captura `npm run lint`:
![Ejecución de Linting](docs/13-test-Linting.png)


## ⚙️ Instrucciones de Instalación y Ejecución

Para correr este proyecto en tu entorno local, sigue estos pasos:

1. Clona este repositorio:
```bash
git clone https://github.com/JenniferGonzalezT/libreria-EFT-jennifer-gonzalez-PFY2202-004A.git
```

2. Ingresa al directorio del proyecto:
```bash
cd libreria-EFT-jennifer-gonzalez-PFY2202-004A
```

3. Instala las dependencias:
```bash
npm install
```

4. Inicia el servidor local de desarrollo:
```bash
npm run dev
```

5. Abre en tu navegador la URL indicada en la terminal (por defecto http://localhost:5173).


## 🔗 Enlaces del Proyecto

* **Repositorio en GitHub:** https://github.com/JenniferGonzalezT/libreria-EFT-jennifer-gonzalez-PFY2202-004A.git

* **Sitio Web Publicado (GitHub Pages):** https://jennifergonzalezt.github.io/libreria-EFT-jennifer-gonzalez-PFY2202-004A/
