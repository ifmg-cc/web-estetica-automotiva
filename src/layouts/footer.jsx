import ContactSection from "../contact/contact-section.jsx";
import LocationSection from "../location/location-section.jsx";

export default function Footer({ brandName = 'Imperial' }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-imperial-border bg-imperial-surface">
      {/* Filete dourado: único acento do rodapé */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-imperial-gold to-transparent"
      />

      <div className="page-container grid gap-12 py-16 lg:gap-16 lg:py-20">
        <LocationSection />
        <ContactSection />
      </div>

      <div className="border-t border-imperial-border">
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
      </div>
    </footer>
  );
}