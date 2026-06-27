export default function CTA() {
  return (
    <section id="contato" style={{ maxWidth: 1180, margin: '0 auto', padding: '90px 24px' }}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 32,
          background: 'linear-gradient(135deg,#081326,#0c2444 50%,#0a3a7a)',
          padding: 'clamp(40px,6vw,72px)',
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(circle at 1px 1px, rgba(255,255,255,.06) 1px, transparent 0)',
            backgroundSize: '26px 26px',
          }}
        ></div>
        <div
          style={{
            position: 'absolute',
            top: -90,
            right: -60,
            width: 320,
            height: 320,
            borderRadius: '50%',
            background: 'radial-gradient(circle,rgba(89,194,255,.4),transparent 65%)',
          }}
        ></div>

        <div style={{ position: 'relative' }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk'",
              fontWeight: 700,
              fontSize: 'clamp(28px,3.8vw,46px)',
              letterSpacing: '-.5px',
              textWrap: 'balance',
            }}
          >
            Pronto para colocar seu WhatsApp para vender sozinho?
          </h2>
          <p
            style={{
              color: '#bdd6f2',
              fontSize: 'clamp(16px,1.8vw,19px)',
              marginTop: 18,
              maxWidth: 560,
              marginLeft: 'auto',
              marginRight: 'auto',
              textWrap: 'pretty',
            }}
          >
            Agende uma demonstração gratuita de 20 minutos e veja a IAIO atendendo com os fluxos do
            seu negócio.
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              justifyContent: 'center',
              marginTop: 34,
            }}
          >
            <a
              href="#"
              className="btn-white"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                background: '#fff',
                color: '#06224a',
                fontWeight: 800,
                fontSize: 16,
                padding: '16px 30px',
                borderRadius: 14,
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#25d366">
                <path d="M12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-2.8.7.8-2.7-.2-.3A8 8 0 1112 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.2 7.2 0 01-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4v-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 00-.7.3 2.8 2.8 0 00-.9 2.1A5 5 0 008 11.4a11 11 0 004.2 3.7c.6.2 1 .4 1.4.5a3.3 3.3 0 001.5.1c.5-.1 1.4-.6 1.6-1.1s.2-1 .1-1.1-.2-.2-.4-.3z" />
              </svg>
              Agendar demonstração gratuita
            </a>
            <a
              href="#"
              className="btn-glass"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                background: 'rgba(255,255,255,.1)',
                border: '1px solid rgba(255,255,255,.25)',
                color: '#fff',
                fontWeight: 700,
                fontSize: 16,
                padding: '16px 28px',
                borderRadius: 14,
              }}
            >
              Falar com vendas
            </a>
          </div>
          <div style={{ marginTop: 24, fontSize: 13.5, color: '#90b4dd' }}>
            Sem cartão de crédito • Resposta no mesmo dia
          </div>
        </div>
      </div>
    </section>
  )
}
