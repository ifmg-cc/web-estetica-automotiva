const icons = {
  whatsapp: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  ),
};

// Links fictícios: troque pelos oficiais antes de publicar.
const contacts = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: '(31) 90000-0000',
    href: 'https://wa.me/5531900000000',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: '@imperial.oficial',
    href: 'https://www.instagram.com/imperial.oficial',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    detail: 'facebook.com/imperial.oficial',
    href: 'https://www.facebook.com/imperial.oficial',
  },
];

export default function ContactSection() {
  return (
    <section aria-labelledby="contact-title">
      <h2 id="contact-title">Contato</h2>
      <p className="mt-2 text-imperial-muted">
        Fale com a gente pelo canal que preferir.
      </p>

      <ul className="mt-6 flex flex-col gap-3">
        {contacts.map(({ id, label, detail, href }) => (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label}: ${detail} (abre em nova aba)`}
              className="group flex items-center gap-4 rounded-lg border border-imperial-border bg-imperial-bg p-4 transition-colors hover:border-imperial-gold"
            >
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
                  {icons[id]}
                </svg>
              </span>

              <span className="min-w-0">
                <span className="block font-display font-semibold text-imperial-text transition-colors group-hover:text-imperial-gold-light">
                  {label}
                </span>
                <span className="block truncate text-sm text-imperial-muted">
                  {detail}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}