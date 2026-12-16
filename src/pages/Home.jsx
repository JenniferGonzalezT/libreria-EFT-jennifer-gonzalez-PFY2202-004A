import AccesoVistaCard from '../components/AccesoVistaCard';

const ACCESOS_PRINCIPALES = [
  {
    id: 'prestamos',
    titulo: 'Usuarios y Libros Prestados',
    descripcion:
      'Revisa qué usuarios tienen libros en préstamo, junto con título, autor, ISBN y fechas de préstamo y devolución.',
    ruta: '/prestamos',
    textoBoton: 'Ver préstamos por usuario',
    colorBorde: 'border-t-color-primario',
    testIdCard: 'acceso-prestamos',
    testIdBoton: 'btn-ir-prestamos',
  },
  {
    id: 'catalogo',
    titulo: 'Catálogo por Género',
    descripcion:
      'Filtra libros por género literario y consulta copias disponibles, prestadas y prestatarios actuales.',
    ruta: '/catalogo',
    textoBoton: 'Explorar catálogo por género',
    colorBorde: 'border-t-color-secundario',
    testIdCard: 'acceso-catalogo',
    testIdBoton: 'btn-ir-catalogo',
  },
];

export default function Home() {
  return (
    <section data-testid="vista-home" className="page-container">
      <div className="bg-color-primario text-color-claro rounded-2xl p-8 sm:p-12 mb-10 shadow-md">
        <p className="text-xs uppercase tracking-widest text-color-secundario font-semibold mb-2">
          Sistema de Consulta Bibliotecaria
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-3">
          Bienvenido a Lecturas para Todos
        </h1>
        <p className="text-color-claro/90 max-w-2xl text-base sm:text-lg">
          Consulta los préstamos activos por usuario y explora la disponibilidad de libros filtrados por género literario.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACCESOS_PRINCIPALES.map((acceso) => (
          <AccesoVistaCard key={acceso.id} {...acceso} />
        ))}
      </div>
    </section>
  );
}
