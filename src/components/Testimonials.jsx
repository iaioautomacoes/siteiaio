const testimonials = [
  {
    quote:
      '"Reduzimos o tempo de resposta de horas para segundos. Hoje a IAIO atende a maioria dos clientes sozinha e nossa equipe só entra nos casos complexos."',
    initials: 'CM',
    name: 'Carla Menezes',
    role: 'Diretora • Bella Moda',
    avatar: 'linear-gradient(135deg,#1366e6,#59c2ff)',
  },
  {
    quote:
      '"As vendas pelo WhatsApp cresceram 38% em dois meses. A recuperação de carrinho automática pagou o investimento sozinha."',
    initials: 'RA',
    name: 'Rafael Alves',
    role: 'Sócio • TechParts Distribuidora',
    avatar: 'linear-gradient(135deg,#0a4fb0,#2b8cff)',
  },
  {
    quote:
      '"A implementação foi rápida e sem dor de cabeça. Em uma semana já estava tudo integrado ao nosso CRM e funcionando."',
    initials: 'JP',
    name: 'Juliana Prado',
    role: 'CEO • Clínica VidaPlena',
    avatar: 'linear-gradient(135deg,#25d366,#0fae8b)',
  },
]

export default function Testimonials() {
  return (
    <section style={{ background: 'var(--soft)', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '88px 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
          <div
            style={{
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: 'var(--brand2)',
            }}
          >
            Depoimentos
          </div>
          <h2
            style={{
              fontFamily: "'Space Grotesk'",
              fontWeight: 700,
              fontSize: 'clamp(28px,3.4vw,42px)',
              letterSpacing: '-.5px',
              marginTop: 12,
              textWrap: 'balance',
            }}
          >
            Quem usa, recomenda
          </h2>
        </div>

        <div
          className="tcards"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,1fr)',
            gap: 24,
            marginTop: 48,
          }}
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                borderRadius: 22,
                padding: 30,
              }}
            >
              <div style={{ display: 'flex', gap: 3, color: '#ffb020' }}>★★★★★</div>
              <p
                style={{
                  fontSize: 15.5,
                  color: '#2a3a52',
                  marginTop: 16,
                  lineHeight: 1.6,
                  textWrap: 'pretty',
                }}
              >
                {t.quote}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 13,
                  marginTop: 22,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: t.avatar,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontWeight: 800,
                    fontFamily: "'Space Grotesk'",
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: 13 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
