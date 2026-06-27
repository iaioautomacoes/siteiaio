export default function Hero({ animateChat = true }) {
  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        background: 'linear-gradient(180deg,#f7fbff 0%,#ffffff 70%)',
        overflow: 'hidden',
      }}
    >
      {/* dotted backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(43,140,255,.10) 1px, transparent 0)',
          backgroundSize: '30px 30px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 60% 0%, #000 35%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 60% 0%, #000 35%, transparent 75%)',
        }}
      ></div>
      {/* glow blob */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -80,
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(89,194,255,.28),transparent 65%)',
          filter: 'blur(8px)',
        }}
      ></div>

      <div
        className="hero-grid"
        style={{
          position: 'relative',
          maxWidth: 1180,
          margin: '0 auto',
          padding: '78px 24px 92px',
          display: 'grid',
          gridTemplateColumns: '1.05fr .95fr',
          gap: 56,
          alignItems: 'center',
        }}
      >
        {/* Left column */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              background: '#fff',
              border: '1px solid var(--line)',
              padding: '7px 14px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--brand)',
              boxShadow: '0 6px 18px -10px rgba(11,23,39,.25)',
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#25d366',
                boxShadow: '0 0 0 4px rgba(37,211,102,.18)',
              }}
            ></span>
            IA conversacional no WhatsApp
          </div>

          <h1
            style={{
              fontFamily: "'Space Grotesk'",
              fontWeight: 700,
              fontSize: 'clamp(34px,4.6vw,56px)',
              lineHeight: 1.05,
              letterSpacing: '-1px',
              marginTop: 22,
              color: 'var(--ink)',
              textWrap: 'balance',
            }}
          >
            Seu WhatsApp atendendo clientes{' '}
            <span
              style={{
                background:
                  'linear-gradient(120deg,var(--brand),var(--brand2) 55%,var(--brand3))',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              24 horas por dia
            </span>
            , com inteligência artificial
          </h1>

          <p
            style={{
              fontSize: 'clamp(16px,1.6vw,19px)',
              color: 'var(--muted)',
              marginTop: 22,
              maxWidth: 520,
              textWrap: 'pretty',
            }}
          >
            A IAIO implementa assistentes de IA que respondem, qualificam e convertem seus
            clientes automaticamente — sem fila de espera, sem perder venda, com a cara da sua
            empresa.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 34 }}>
            <a
              href="#contato"
              className="btn-cta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                background: 'linear-gradient(135deg,var(--brand),var(--brand2))',
                color: '#fff',
                fontWeight: 700,
                fontSize: 16,
                padding: '15px 28px',
                borderRadius: 14,
                boxShadow: '0 14px 30px -10px rgba(19,102,230,.6)',
              }}
            >
              Quero automatizar
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#como-funciona"
              className="btn-ghost"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                background: '#fff',
                color: 'var(--ink)',
                fontWeight: 700,
                fontSize: 16,
                padding: '15px 26px',
                borderRadius: 14,
                border: '1px solid var(--line)',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--brand2)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M10 8l6 4-6 4z" fill="var(--brand2)" stroke="none" />
              </svg>
              Ver como funciona
            </a>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginTop: 30,
              color: 'var(--muted)',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            <div style={{ display: 'flex' }}>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg,#1366e6,#59c2ff)',
                  border: '2px solid #fff',
                }}
              ></span>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg,#0a4fb0,#2b8cff)',
                  border: '2px solid #fff',
                  marginLeft: -10,
                }}
              ></span>
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg,#25d366,#0fae8b)',
                  border: '2px solid #fff',
                  marginLeft: -10,
                }}
              ></span>
            </div>
            Mais de <strong style={{ color: 'var(--ink)' }}>120 empresas</strong> já automatizam
            com a IAIO
          </div>
        </div>

        {/* WhatsApp chat mockup */}
        <div className="hero-chat-wrap" style={{ position: 'relative', justifySelf: 'end' }}>
          <div
            style={{
              position: 'absolute',
              zIndex: 1,
              inset: -26,
              background: 'radial-gradient(circle at 50% 40%,rgba(43,140,255,.22),transparent 60%)',
              filter: 'blur(6px)',
            }}
          ></div>
          <div
            style={{
              position: 'relative',
              width: 330,
              background: '#0b141a',
              borderRadius: 30,
              padding: 10,
              boxShadow: '0 40px 80px -30px rgba(11,23,39,.55)',
              animation: 'floaty 7s ease-in-out infinite',
            }}
          >
            <div style={{ background: '#0b141a', borderRadius: 22, overflow: 'hidden' }}>
              {/* chat header */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  padding: '13px 15px',
                  background: 'linear-gradient(135deg,#075e54,#128c7e)',
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src="/assets/iaio-logo.jpeg"
                    alt=""
                    style={{ width: 38, height: 38, objectFit: 'cover' }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>
                    IAIO • Assistente IA
                  </div>
                  <div
                    style={{
                      color: '#bff0e3',
                      fontSize: 11.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#34e89e',
                      }}
                    ></span>
                    online agora
                  </div>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#cdeee5">
                  <path d="M12 8a2 2 0 100-4 2 2 0 000 4zm0 2a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
              </div>

              {/* messages */}
              <div
                style={{
                  background:
                    "#0b141a url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2240%22 height=%2240%22><circle cx=%222%22 cy=%222%22 r=%221%22 fill=%22%23142028%22/></svg>')",
                  padding: '16px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  minHeight: 340,
                }}
              >
                <div
                  style={{
                    alignSelf: 'center',
                    background: '#1b2a33',
                    color: '#8fa3ad',
                    fontSize: 11,
                    padding: '4px 12px',
                    borderRadius: 8,
                  }}
                >
                  Hoje
                </div>
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '80%',
                    background: '#202c33',
                    color: '#e9edef',
                    padding: '9px 13px',
                    borderRadius: '10px 10px 10px 3px',
                    fontSize: 13.5,
                  }}
                >
                  Oi! Vocês entregam aqui no Centro ainda hoje? 🛵
                </div>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '84%',
                    background: '#005c4b',
                    color: '#e9ffe9',
                    padding: '9px 13px',
                    borderRadius: '10px 10px 3px 10px',
                    fontSize: 13.5,
                  }}
                >
                  Olá! 👋 Sim, entregamos no Centro hoje até as 18h. Quer que eu já registre seu
                  pedido?
                </div>
                <div
                  style={{
                    alignSelf: 'flex-start',
                    maxWidth: '80%',
                    background: '#202c33',
                    color: '#e9edef',
                    padding: '9px 13px',
                    borderRadius: '10px 10px 10px 3px',
                    fontSize: 13.5,
                  }}
                >
                  Quero sim, 2 unidades
                </div>
                <div
                  style={{
                    alignSelf: 'flex-end',
                    maxWidth: '84%',
                    background: '#005c4b',
                    color: '#e9ffe9',
                    padding: '9px 13px',
                    borderRadius: '10px 10px 3px 10px',
                    fontSize: 13.5,
                  }}
                >
                  Perfeito! ✅ Já registrei seu pedido (#4821) e te envio o link de pagamento. Leva
                  menos de 1 minuto 🚀
                </div>
                {animateChat && (
                  <div
                    style={{
                      alignSelf: 'flex-start',
                      background: '#202c33',
                      padding: '11px 15px',
                      borderRadius: 10,
                      display: 'flex',
                      gap: 5,
                    }}
                  >
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#8696a0',
                        animation: 'pulseDot 1.2s infinite',
                      }}
                    ></span>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#8696a0',
                        animation: 'pulseDot 1.2s infinite .2s',
                      }}
                    ></span>
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: '#8696a0',
                        animation: 'pulseDot 1.2s infinite .4s',
                      }}
                    ></span>
                  </div>
                )}
              </div>

              {/* input bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  padding: '10px 13px',
                  background: '#0b141a',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    background: '#202c33',
                    color: '#8696a0',
                    fontSize: 13,
                    padding: '9px 14px',
                    borderRadius: 999,
                  }}
                >
                  Digite uma mensagem…
                </div>
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: '#00a884',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                    <path d="M3 20l18-8L3 4l4 8-4 8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* floating badge */}
          <div
            style={{
              position: 'absolute',
              left: -26,
              bottom: 54,
              background: '#fff',
              borderRadius: 14,
              padding: '12px 15px',
              boxShadow: '0 18px 40px -14px rgba(11,23,39,.35)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              animation: 'floaty 7s ease-in-out infinite .8s',
            }}
          >
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'rgba(37,211,102,.14)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1aa34a"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: 'var(--ink)' }}>
                Resposta em 4s
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>sem fila de espera</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
