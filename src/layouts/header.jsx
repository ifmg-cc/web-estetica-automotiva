export default function Header() {
  return (
    <header className="border-b border-imperial-border">
      <div className="page-container py-4">
        <a href="#inicio" className="inline-flex items-center gap-2 font-display font-bold">
          <img
            src={`${import.meta.env.BASE_URL}imperial-detail-icon.png`}
            alt=""
            width="40"
            height="40"
            className="rounded-sm"
          />
          <span>Imperial <span className="text-imperial-gold">Detail</span></span>
        </a>
      </div>
    </header>
  )
}
