const steps = [
  {
    num: '01',
    title: 'Diagnóstico',
    text: 'Entendemos seu atendimento atual, suas dores e os objetivos que você quer alcançar.',
  },
  {
    num: '02',
    title: 'Construção',
    text: 'Criamos os fluxos de IA personalizados, com o tom de voz e as regras da sua empresa.',
  },
  {
    num: '03',
    title: 'Integração',
    text: 'Conectamos ao seu WhatsApp oficial, CRM e ferramentas, e testamos tudo com você.',
  },
  {
    num: '04',
    title: 'Automação rodando',
    text: 'Sua IA entra no ar atendendo de verdade. Acompanhamos os resultados e otimizamos continuamente.',
    dark: true,
  },
]

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      style={{
        background: 'var(--soft)',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
      }}
    >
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
            Como funciona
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
            Do diagnóstico à automação rodando
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 17, marginTop: 14 }}>
            Um processo simples e guiado. Você cuida do seu negócio, a gente cuida da tecnologia.
          </p>
        </div>

        <div
          className="steps-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4,1fr)',
            gap: 22,
            marginTop: 50,
          }}
        >
          {steps.map((step) => (
            <div
              key={step.num}
              style={{
                position: 'relative',
                background: step.dark
                  ? 'linear-gradient(135deg,#081326,#0c2444)'
                  : '#fff',
                border: step.dark ? '1px solid transparent' : '1px solid var(--line)',
                borderRadius: 20,
                padding: '28px 24px',
                color: step.dark ? '#fff' : undefined,
              }}
            >
              <div
                style={{
                  fontFamily: "'Space Grotesk'",
                  fontWeight: 700,
                  fontSize: 15,
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: step.dark
                    ? '#fff'
                    : 'linear-gradient(135deg,var(--brand),var(--brand2))',
                  color: step.dark ? 'var(--brand)' : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {step.num}
              </div>
              <h3
                style={{
                  fontFamily: "'Space Grotesk'",
                  fontWeight: 600,
                  fontSize: 19,
                  marginTop: 18,
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  color: step.dark ? '#aac4e6' : 'var(--muted)',
                  fontSize: 14.5,
                  marginTop: 8,
                  textWrap: 'pretty',
                }}
              >
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
