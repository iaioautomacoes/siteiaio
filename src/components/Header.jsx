import { useState } from 'react'

const navItems = [
  { href: '#inicio', label: 'Início' },
  { href: '#solucoes', label: 'Soluções' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#planos', label: 'Planos' },
  { href: '#contato', label: 'Contato' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(255,255,255,.82)',
        backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <a href="#inicio" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src="/assets/iaio-logo.jpeg"
            alt="IAIO Automações"
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 4px 14px -4px rgba(11,23,39,.4)',
            }}
          />
          <span
            style={{
              fontFamily: "'Space Grotesk'",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: '.5px',
            }}
          >
            IAIO <span style={{ color: 'var(--brand2)' }}>Automações</span>
          </span>
        </a>

        <nav
          className="nav-desktop"
          style={{
            display: 'flex',
            gap: 30,
            marginLeft: 'auto',
            fontWeight: 600,
            fontSize: 15,
            color: '#33445c',
          }}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="nav-desktop btn-pill-primary"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'linear-gradient(135deg,var(--brand),var(--brand2))',
            color: '#fff',
            fontWeight: 700,
            fontSize: 15,
            padding: '11px 20px',
            borderRadius: 999,
            boxShadow: '0 8px 22px -8px rgba(19,102,230,.7)',
          }}
        >
          Fale com a gente
        </a>

        <button
          className="menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
          style={{
            display: 'none',
            marginLeft: 'auto',
            width: 44,
            height: 44,
            border: '1px solid var(--line)',
            background: '#fff',
            borderRadius: 12,
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: 5,
          }}
        >
          <span style={{ width: 20, height: 2, background: 'var(--ink)', borderRadius: 2 }}></span>
          <span style={{ width: 20, height: 2, background: 'var(--ink)', borderRadius: 2 }}></span>
          <span style={{ width: 20, height: 2, background: 'var(--ink)', borderRadius: 2 }}></span>
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid var(--line)',
            padding: '14px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            background: '#fff',
          }}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMobile}
              className="mob-link"
              style={{ padding: '12px 8px', fontWeight: 600, borderRadius: 10 }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={closeMobile}
            style={{
              marginTop: 6,
              textAlign: 'center',
              background: 'linear-gradient(135deg,var(--brand),var(--brand2))',
              color: '#fff',
              fontWeight: 700,
              padding: 13,
              borderRadius: 999,
            }}
          >
            Fale com a gente
          </a>
        </div>
      )}
    </header>
  )
}
