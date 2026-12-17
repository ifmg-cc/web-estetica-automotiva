import whatsappIcon from '../../assets/whatsapp.svg';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_PHONE, WHATSAPP_URL } from './contact-data.js';

const icons = {
  whatsapp: <img src={whatsappIcon} alt="" className="size-5" />,
  instagram: (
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
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <path d="M17.5 6.5h.01" />
    </svg>
  ),
};

const contacts = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    detail: WHATSAPP_PHONE,
    href: WHATSAPP_URL,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    detail: `@${INSTAGRAM_HANDLE}`,
    href: INSTAGRAM_URL,
  },
];

export default function ContactSection() {
  return (
    <section id="contato" aria-labelledby="contact-title">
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
                {icons[id]}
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
