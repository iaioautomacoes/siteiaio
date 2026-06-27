const colLinkWrap = {
  display: 'flex',
  flexDirection: 'column',
  gap: 11,
  marginTop: 16,
  fontSize: 14,
  color: '#8aa0bb',
}
const colTitle = {
  fontFamily: "'Space Grotesk'",
  fontWeight: 600,
  color: '#fff',
  fontSize: 15,
}

export default function Footer() {
  return (
    <footer style={{ background: '#060d1a', color: '#cdd9e8' }}>
      <div
        className="footer-grid"
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '64px 24px 30px',
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr 1fr 1.2fr',
          gap: 40,
        }}
      >
        {/* Brand column */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img
              src="/assets/iaio-logo.jpeg"
              alt="IAIO"
              style={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover' }}
            />
            <span
              style={{
                fontFamily: "'Space Grotesk'",
                fontWeight: 700,
                fontSize: 18,
                color: '#fff',
              }}
            >
              IAIO <span style={{ color: 'var(--brand3)' }}>Automações</span>
            </span>
          </div>
          <p
            style={{
              color: '#7e93ad',
              fontSize: 14,
              marginTop: 16,
              maxWidth: 280,
              textWrap: 'pretty',
            }}
          >
            Automação digital e atendimento com inteligência artificial no WhatsApp para empresas
            que querem crescer.
          </p>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <a
              href="#"
              aria-label="Instagram"
              className="soc"
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: '#11203a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#cdd9e8" strokeWidth="1.9">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="#cdd9e8" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="soc"
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: '#11203a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#cdd9e8">
                <path d="M4.98 3.5A2.5 2.5 0 002.5 6a2.5 2.5 0 005 0 2.5 2.5 0 00-2.52-2.5zM3 9h4v12H3zM10 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="WhatsApp"
              className="soc soc-wa"
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                background: '#11203a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#cdd9e8">
                <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm4.4 12.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.2 7.2 0 01-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 00-.7.3 2.8 2.8 0 00-.9 2.1A5 5 0 008 11.4a11 11 0 004.2 3.7c.6.2 1 .4 1.4.5a3.3 3.3 0 001.5.1c.5-.1 1.4-.6 1.6-1.1s.2-1 .1-1.1-.2-.2-.4-.3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Navegação */}
        <div>
          <div style={colTitle}>Navegação</div>
          <div style={colLinkWrap}>
            <a href="#inicio" className="foot-link">Início</a>
            <a href="#solucoes" className="foot-link">Soluções</a>
            <a href="#como-funciona" className="foot-link">Como funciona</a>
            <a href="#planos" className="foot-link">Planos</a>
          </div>
        </div>

        {/* Empresa */}
        <div>
          <div style={colTitle}>Empresa</div>
          <div style={colLinkWrap}>
            <a href="#" className="foot-link">Sobre nós</a>
            <a href="#" className="foot-link">Blog</a>
            <a href="#" className="foot-link">Trabalhe conosco</a>
            <a href="#" className="foot-link">Política de privacidade</a>
          </div>
        </div>

        {/* Contato */}
        <div>
          <div style={colTitle}>Contato</div>
          <div style={colLinkWrap}>
            <a href="mailto:contato@iaio.com.br" className="foot-link">contato@iaio.com.br</a>
            <a href="#" className="foot-link">(11) 9 9999-0000</a>
            <span>Seg a Sex, 9h às 18h</span>
            <a
              href="#"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                color: '#25d366',
                fontWeight: 700,
                marginTop: 4,
              }}
            >
              WhatsApp comercial →
            </a>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid #15243d' }}>
        <div
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: '20px 24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 10,
            justifyContent: 'space-between',
            color: '#6f86a3',
            fontSize: 13,
          }}
        >
          <span>© 2026 IAIO Automações. Todos os direitos reservados.</span>
          <span>Feito com IA, para gente de verdade.</span>
        </div>
      </div>
    </footer>
  )
}
