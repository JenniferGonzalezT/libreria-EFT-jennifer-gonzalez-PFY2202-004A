export default function BarraBusqueda({
  id = 'buscador',
  testId,
  etiqueta = 'Buscar',
  valor = '',
  onChange,
  placeholder = 'Buscar...',
  className = '',
}) {
  return (
    <div className={`w-full sm:w-80 ${className}`.trim()}>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-color-oscuro mb-1.5"
      >
        {etiqueta}
      </label>

      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 text-stone-400 text-sm"
        >
          🔍
        </span>

        <input
          id={id}
          data-testid={testId}
          type="text"
          value={valor}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-9 pr-9 py-2.5 rounded-xl border border-stone-300 bg-white text-color-oscuro placeholder:text-stone-400 text-sm shadow-sm transition-all focus:outline-none focus:border-color-secundario focus:ring-2 focus:ring-color-secundario/30"
        />

        {valor && (
          <button
            type="button"
            data-testid={testId ? `limpiar-${testId}` : undefined}
            onClick={() => onChange?.('')}
            aria-label={`Limpiar ${etiqueta.toLowerCase()}`}
            className="absolute right-2.5 text-xs font-semibold text-stone-500 hover:text-color-primario px-1.5 py-0.5 rounded transition-colors"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
