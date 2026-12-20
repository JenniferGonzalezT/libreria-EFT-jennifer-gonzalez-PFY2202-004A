// Soporte global para pruebas E2E en Cypress
afterEach(() => {
  cy.window({ log: false }).then((win) => {
    if (win.msw?.worker) {
      win.msw.worker.resetHandlers();
    }
  });
});
