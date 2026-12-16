export default function Footer() {
  return (
    <footer
      data-testid="footer-principal"
      className="bg-color-oscuro text-stone-300 py-6 mt-auto border-t border-color-primario/50"
    >
      <div className="max-w-6xl mx-auto px-4 text-center text-sm">
        <p className="font-serif text-color-claro mb-1">
          Lecturas para Todos — Sistema de Consulta Bibliotecaria
        </p>
        <p className="text-stone-400">
          © 2026 Lecturas para Todos. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
