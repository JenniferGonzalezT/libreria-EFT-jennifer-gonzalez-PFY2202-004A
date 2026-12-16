export default function Spinner({
  mensaje = 'Cargando información...',
  testId = 'spinner-carga',
}) {
  return (
    <div
      data-testid={testId}
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-14 px-4 text-center"
    >
      <div
        aria-hidden="true"
        className="animate-spin rounded-full h-11 w-11 border-4 border-stone-200 border-t-color-primario border-r-color-secundario mb-3"
      />
      <p className="text-color-oscuro font-medium text-base">{mensaje}</p>
    </div>
  );
}
