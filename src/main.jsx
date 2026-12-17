import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client/react';
import { apolloClient } from './graphql/client';
import { store } from './store/store';
import './index.css';
import App from './App.jsx';

window.__APP_BASE_URL__ = import.meta.env.BASE_URL;

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

async function enableMocking() {
  const mocksHabilitados =
    import.meta.env.DEV || import.meta.env.VITE_MSW_ENABLED !== 'false';

  if (!mocksHabilitados) {
    return;
  }

  const { worker } = await import('./mocks/browser');

  const registro = await worker.start({
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
      options: { scope: import.meta.env.BASE_URL },
    },
    onUnhandledRequest: 'warn',
  });

  if (
    typeof window !== 'undefined' &&
    (import.meta.env.DEV || import.meta.env.VITE_E2E === 'true')
  ) {
    const { graphql, HttpResponse } = await import('msw');
    window.msw = { worker, graphql, HttpResponse };
  }

  return registro;
}

enableMocking()
  .catch((error) => {
    console.error('No se pudo inicializar el Mock Service Worker:', error);
  })
  .finally(() => {
    const rootElement = document.getElementById('root');
    if (!rootElement) return;

    createRoot(rootElement).render(
      <StrictMode>
        <Provider store={store}>
          <ApolloProvider client={apolloClient}>
            <BrowserRouter basename={basename}>
              <App />
            </BrowserRouter>
          </ApolloProvider>
        </Provider>
      </StrictMode>,
    );
  });
