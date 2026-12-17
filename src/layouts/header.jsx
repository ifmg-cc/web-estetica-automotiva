import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { announceBookingOpen } from '../pages/services/services-data.js'

const navigationLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const MenuIcon = isMenuOpen ? X : Menu

  function toggleMenu() {
    setIsMenuOpen((open) => !open)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function openBooking() {
    closeMenu()
    announceBookingOpen()
  }

  return (
    <header id="topo" className="border-b border-imperial-border bg-imperial-bg">
      <div className="page-container flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
        <a href="#inicio" onClick={closeMenu} className="inline-flex shrink-0 items-center gap-2 font-display font-bold">
          <img
            src={`${import.meta.env.BASE_URL}imperial-detail-icon.png`}
            alt=""
            width="40"
            height="40"
            className="rounded-sm"
          />
          <span>Imperial <span className="text-imperial-gold">Detail</span></span>
        </a>

        <button
          type="button"
          aria-label="Menu de navegação"
          aria-expanded={isMenuOpen}
          aria-controls="menu-principal"
          onClick={toggleMenu}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-imperial-border text-imperial-gold hover:bg-imperial-surface md:hidden"
        >
          <MenuIcon className="size-5" aria-hidden="true" />
        </button>

        <nav
          id="menu-principal"
          aria-label="Navegação principal"
          className={`${isMenuOpen ? 'block' : 'hidden'} w-full border-t border-imperial-border pt-2 md:block md:w-auto md:border-0 md:pt-0`}
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center">
            {navigationLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={closeMenu}
                  className="flex min-h-11 items-center px-3 text-sm font-medium text-imperial-muted decoration-imperial-gold decoration-2 underline-offset-8 transition-colors hover:text-imperial-gold hover:underline focus-visible:text-imperial-gold focus-visible:underline"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="mt-1 md:mt-0 md:ml-2">
              <button
                type="button"
                onClick={openBooking}
                aria-haspopup="dialog"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-imperial-gold px-4 text-sm font-semibold text-imperial-bg transition-colors hover:bg-imperial-gold-light"
              >
                Agendar
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
