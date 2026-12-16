import { Component, Suspense } from 'react';
import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Spinner from './components/Spinner';
import MensajeError from './components/MensajeError';
import { rutasApp } from './routes/routes.config';

// React exige un componente de clase con getDerivedStateFromError para capturar
// fallos inesperados al renderizar o cargar vistas diferidas sin tumbar el layout.
class ErrorBoundaryVistas extends Component {
  constructor(props) {
    super(props);
    this.state = { tieneError: false };
  }

  static getDerivedStateFromError() {
    return { tieneError: true };
  }

  render() {
    if (this.state.tieneError) {
      return (
        <MensajeError
          mensaje="No fue posible cargar esta vista correctamente."
          onReintentar={() => this.setState({ tieneError: false })}
          mostrarInicio={true}
        />
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main id="contenido-principal" className="flex-grow">
        <ErrorBoundaryVistas>
          <Routes>
            {rutasApp.map(({ path, element }) => (
              <Route
                key={path}
                path={path}
                element={
                  <Suspense fallback={<Spinner mensaje="Cargando vista..." />}>
                    {element}
                  </Suspense>
                }
              />
            ))}
          </Routes>
        </ErrorBoundaryVistas>
      </main>

      <Footer />
    </div>
  );
}
