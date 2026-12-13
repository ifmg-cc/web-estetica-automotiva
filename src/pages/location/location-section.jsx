import {
  ADDRESS,
  ADDRESS2,
  FULL_ADDRESS,
  FULL_ADDRESS2,
  EMBED_URL,
  EMBED_URL2,
  OPEN_URL,
  OPEN_URL2,
  DIRECTIONS_URL,
  DIRECTIONS_URL2,
} from "./address-data.js";

export default function LocationSection() {
  return (
    <section id="localizacao" aria-labelledby="location-title">
      <h2 id="location-title">Como nos encontrar</h2>
      <p className="mt-2 text-imperial-muted">
        Veja o endereço e trace a rota até a gente.
      </p>

      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex-1">
          <address className="mt-6 flex items-center gap-4 rounded-lg border border-imperial-border bg-imperial-bg p-4 not-italic">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-imperial-gold-light via-imperial-gold to-imperial-gold-dark text-imperial-bg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>

            <span className="min-w-0">
              <strong className="block font-display font-semibold text-imperial-text">
                {ADDRESS.street}
              </strong>
              <span className="block text-sm text-imperial-muted">
                {ADDRESS.district}
              </span>
              <span className="block text-sm text-imperial-muted">
                {ADDRESS.city}, CEP {ADDRESS.zip}
              </span>
            </span>
          </address>

          <div className="mt-3 overflow-hidden rounded-lg border border-imperial-border bg-imperial-bg">
            <iframe
              src={EMBED_URL}
              title={`Mapa: ${FULL_ADDRESS}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-linear-to-br from-imperial-gold-light via-imperial-gold to-imperial-gold-dark px-5 py-3 font-display font-semibold text-imperial-bg transition-[filter] hover:brightness-110"
            >
              Como chegar
            </a>
            <a
              href={OPEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-imperial-border px-5 py-3 font-display font-semibold text-imperial-text transition-colors hover:border-imperial-gold hover:text-imperial-gold-light"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>

        {/* ------------------- */}

        <div className="flex-1">
          <address className="mt-6 flex items-center gap-4 rounded-lg border border-imperial-border bg-imperial-bg p-4 not-italic">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-imperial-gold-light via-imperial-gold to-imperial-gold-dark text-imperial-bg">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>

            <span className="min-w-0">
              <strong className="block font-display font-semibold text-imperial-text">
                {ADDRESS2.street}
              </strong>
              <span className="block text-sm text-imperial-muted">
                {ADDRESS2.district}
              </span>
              <span className="block text-sm text-imperial-muted">
                {ADDRESS2.city}, CEP {ADDRESS.zip}
              </span>
            </span>
          </address>

          <div className="mt-3 overflow-hidden rounded-lg border border-imperial-border bg-imperial-bg">
            <iframe
              src={EMBED_URL2}
              title={`Mapa: ${FULL_ADDRESS2}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="aspect-video w-full border-0"
            />
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <a
              href={DIRECTIONS_URL2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-linear-to-br from-imperial-gold-light via-imperial-gold to-imperial-gold-dark px-5 py-3 font-display font-semibold text-imperial-bg transition-[filter] hover:brightness-110"
            >
              Como chegar
            </a>
            <a
              href={OPEN_URL2}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-imperial-border px-5 py-3 font-display font-semibold text-imperial-text transition-colors hover:border-imperial-gold hover:text-imperial-gold-light"
            >
              Abrir no Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}