export default function Footer({ brandName = 'Imperial' }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-imperial-border bg-imperial-surface">
      {/* Filete dourado: único acento do rodapé */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-imperial-gold to-transparent"
      />

      <div className="page-container flex flex-col items-center justify-between gap-2 py-6 text-center text-sm text-imperial-muted sm:flex-row sm:text-left">
        <p>
          &copy; {year} {brandName}. Todos os direitos reservados.
        </p>
        <a
          href="#topo"
          className="rounded-sm transition-colors hover:text-imperial-gold-light"
        >
          Voltar ao topo
        </a>
      </div>
    </footer>
  );
}