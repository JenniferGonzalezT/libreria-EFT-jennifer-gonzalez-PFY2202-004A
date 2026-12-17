describe('Lecturas para Todos — Suite completa de pruebas E2E', () => {
  // Asegura partir siempre desde la vista principal en cada caso independiente
  beforeEach(() => {
    cy.visit('/');
  });

  it('1. Carga la estructura principal (Navbar, Footer) y los accesos de Home', () => {
    // Comprueba que la navegación, pie de página y vista inicial estén visibles
    cy.get('[data-testid="navbar-principal"]').should('be.visible');
    cy.get('footer').should('be.visible');
    cy.get('[data-testid="vista-home"]').should('be.visible');

    // Verifica que existan las tarjetas de acceso a Préstamos y Catálogo
    cy.get('[data-testid="acceso-prestamos"]').should('be.visible');
    cy.get('[data-testid="acceso-catalogo"]').should('be.visible');
  });

  it('2. Navega a Préstamos por Usuario, filtra por nombre y muestra estado vacío', () => {
    // Navega desde el acceso de préstamos hacia /prestamos
    cy.get('[data-testid="btn-ir-prestamos"]').click();
    cy.url().should('include', '/prestamos');
    cy.get('[data-testid="vista-prestamos"]').should('be.visible');

    // Filtra por Camila y valida su tarjeta junto con sus préstamos
    cy.get('[data-testid="input-buscar-usuario"]').type('Camila');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('Dune').should('be.visible');

    // Busca un nombre sin coincidencias y verifica el contenedor de estado vacío
    cy.get('[data-testid="input-buscar-usuario"]')
      .clear()
      .type('UsuarioInexistente999');
    cy.get('[data-testid="prestamos-vacio"]').should('be.visible');
  });

  it('3. Recorre Catálogo por Género: listado inicial, filtro Ficción, paginación y búsqueda por ISBN', () => {
    // Navega a Catálogo por Género desde la barra de navegación
    cy.get('[data-testid="navbar-principal"]')
      .contains('a, button', /catálogo por género/i)
      .click();
    cy.url().should('include', '/catalogo');
    cy.get('[data-testid="vista-catalogo"]').should('be.visible');
    cy.contains('h1', 'Catálogo por Género Literario').should('be.visible');

    // Verifica el conteo inicial del catálogo y los datos clave de los libros
    cy.get('[data-testid="contador-libros-mostrados"]').should(
      'contain.text',
      'Mostrando 10 de 19 libros encontrados',
    );
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains(/gabriel garcía márquez/i).should('be.visible');
    cy.contains(/978-0307474728/i).should('be.visible');
    cy.contains(/disponibles/i).should('be.visible');
    cy.contains(/prestadas/i).should('be.visible');
    cy.contains(/camila rojas/i).should('be.visible');

    // Filtra por género Ficción y revisa conteo, libros y paginación en página 1 de 2
    cy.get('[data-testid="select-genero"]').select('ficcion');
    cy.get('[data-testid="contador-libros-mostrados"]').should(
      'contain.text',
      'Mostrando 10 de 12 libros encontrados',
    );
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('La sombra del viento').should('be.visible');
    cy.contains('Rayuela').should('be.visible');

    cy.get('[data-testid="indicador-pagina"]').should(
      'have.text',
      'Página 1 de 2',
    );
    cy.get('[data-testid="btn-pagina-anterior"]').should('be.disabled');
    cy.get('[data-testid="btn-pagina-siguiente"]').should('not.be.disabled').click();

    // Verifica página 2 de 2, estado de botones y libros de la segunda página
    cy.get('[data-testid="indicador-pagina"]').should(
      'have.text',
      'Página 2 de 2',
    );
    cy.get('[data-testid="btn-pagina-siguiente"]').should('be.disabled');
    cy.get('[data-testid="btn-pagina-anterior"]').should('not.be.disabled');
    cy.contains('Crimen y castigo').should('be.visible');
    cy.contains('Los detectives salvajes').should('be.visible');

    // Busca por prefijo de ISBN "978-030", valida coincidencias y ocultamiento de paginación
    cy.get('[data-testid="input-buscar-libro"]').type('978-030');
    cy.contains('Cien años de soledad').should('be.visible');
    cy.contains('El amor en los tiempos del cólera').should('be.visible');
    cy.get('[data-testid="contador-libros-mostrados"]').should(
      'contain.text',
      'Mostrando 2 de 2 libros encontrados',
    );
    cy.get('[data-testid="paginacion-catalogo"]').should('not.exist');

    // Limpia la búsqueda y valida estado vacío con término inexistente
    cy.get('[data-testid="limpiar-input-buscar-libro"]').click();
    cy.get('[data-testid="input-buscar-libro"]').should('have.value', '');

    cy.get('[data-testid="input-buscar-libro"]').type('LibroInexistenteXYZ');
    cy.get('[data-testid="catalogo-vacio"]').should('be.visible');
  });

  it('4. Permite seleccionar género y navegar entre páginas cuando hay más de 10 libros', () => {
    // Genera 11 libros para superar el límite de 10 por página y activar la paginación
    const librosPaginados = Array.from({ length: 11 }, (_, index) => ({
      id: `lib-${index + 1}`,
      titulo: index === 0 ? 'Dune' : `Libro Catálogo ${index + 1}`,
      autor: index === 0 ? 'Frank Herbert' : `Autor ${index + 1}`,
      isbn: `978-00000000${index + 1}`,
      genero: 'ciencia-ficcion',
      copiasDisponibles: 2,
      copiasPrestadas: 1,
      prestatarios: [],
    }));

    // Intercepta la consulta GraphQL antes de navegar hacia /catalogo
    cy.intercept('POST', '**/graphql', (req) => {
      const cuerpo =
        typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
      if (cuerpo.includes('GetLibrosPorGenero')) {
        req.reply({
          statusCode: 200,
          body: {
            data: {
              librosPorGenero: librosPaginados,
            },
          },
        });
      }
    });

    cy.get('[data-testid="btn-ir-catalogo"]').click();
    cy.url().should('include', '/catalogo');

    // Verifica página 1 de 2, avanza a página 2 de 2 y vuelve a página 1
    cy.get('[data-testid="indicador-pagina"]').should(
      'have.text',
      'Página 1 de 2',
    );
    cy.get('[data-testid="btn-pagina-siguiente"]').click();
    cy.get('[data-testid="indicador-pagina"]').should(
      'have.text',
      'Página 2 de 2',
    );
    cy.get('[data-testid="btn-pagina-anterior"]').click();
    cy.get('[data-testid="indicador-pagina"]').should(
      'have.text',
      'Página 1 de 2',
    );

    // Cambia el selector de género y comprueba el valor seleccionado
    cy.get('[data-testid="select-genero"]')
      .select('historia')
      .should('have.value', 'historia');
  });

  it('5. Muestra error en consulta GraphQL del catálogo y recupera al reintentar', () => {
    // Asegura que MSW esté inicializado en la ventana antes de inyectar el error temporal
    cy.window().should('have.property', 'msw');

    // Simula un error GraphQL únicamente en la siguiente consulta GetLibrosPorGenero
    cy.window().then((win) => {
      const { worker, graphql, HttpResponse } = win.msw;

      worker.use(
        graphql.query(
          'GetLibrosPorGenero',
          () =>
            HttpResponse.json(
              {
                errors: [{ message: 'Fallo temporal en catálogo GraphQL' }],
              },
              { status: 200 },
            ),
          { once: true },
        ),
      );
    });

    // Navega al catálogo para disparar la consulta GraphQL con error simulado
    cy.get('[data-testid="btn-ir-catalogo"]').click();
    cy.url().should('include', '/catalogo');

    // Verifica que se muestra la alerta de error y ejecuta el reintento
    cy.get('[role="alert"]').should('be.visible');
    cy.contains('button', /reintentar/i).should('be.visible').click();

    // Confirma que el error desaparece y la vista se recupera
    cy.get('[role="alert"]').should('not.exist');
    cy.get('[data-testid="vista-catalogo"]').should('be.visible');
  });

  it('6. Muestra la vista 404 ante una ruta inexistente y permite volver al inicio', () => {
    // Visita una URL no registrada y verifica el estado 404
    cy.visit('/ruta-inexistente-e2e');
    cy.get('[data-testid="vista-not-found"]').should('be.visible');
    cy.contains('h1', 'Página no encontrada').should('be.visible');

    // Vuelve a la ruta raíz ("/") usando el botón de retorno
    cy.get('[data-testid="btn-404-inicio"]').click();
    cy.url().should('eq', `${Cypress.config('baseUrl')}/`);
    cy.get('[data-testid="vista-home"]').should('be.visible');
  });
});
