const iconProps = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const solutions = [
  {
    title: 'Atendimento 24/7',
    text: 'Responda dúvidas, pedidos e suporte a qualquer hora — inclusive de madrugada, fins de semana e feriados.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Agendamentos automáticos',
    text: 'A IA consulta sua agenda, oferece horários e confirma reuniões ou consultas sem você levantar um dedo.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M3 9h18M8 3v4M16 3v4M9 14h2v2H9z" />
      </svg>
    ),
  },
  {
    title: 'Qualificação de leads',
    text: 'Faça as perguntas certas, identifique o interesse real e entregue ao time comercial só os contatos quentes.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 5h18l-7 8v6l-4 2v-8z" />
      </svg>
    ),
  },
  {
    title: 'Recuperação de carrinho',
    text: 'Mensagens automáticas no momento certo trazem de volta o cliente que abandonou a compra e fecham a venda.',
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h2l1.5 11h10l1.5-7H6.5" />
        <circle cx="9" cy="20" r="1.4" />
        <circle cx="17" cy="20" r="1.4" />
      </svg>
    ),
  },
  {
    title: 'Pós-venda e pesquisas',
    text: 'Acompanhe a entrega, colete avaliações e envie pesquisas de satisfação para fidelizar e melhorar sempre.',
    icon: (
      <svg {...iconProps}>
        <path d="M21 11.5a8.5 8.5 0 01-12 7.7L3 21l1.8-6A8.5 8.5 0 1121 11.5z" />
        <path d="M9.5 12.5l1.8 1.8 3.2-3.6" />
      </svg>
    ),
  },
  {
    title: 'Integração com CRM',
    text: 'Conecte com seu CRM e ferramentas favoritas: cada conversa vira um registro organizado, sem trabalho manual.',
    icon: (
      <svg {...iconProps}>
        <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7L11.2 7" />
        <path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7L12.8 17" />
      </svg>
    ),
  },
]

export default function Solutions() {
  return (
    <section id="solucoes" style={{ maxWidth: 1180, margin: '0 auto', padding: '88px 24px' }}>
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
          Soluções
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
          Automações que trabalham por você
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: 17, marginTop: 14, textWrap: 'pretty' }}>
          Da primeira mensagem ao pós-venda, a IA cuida das tarefas repetitivas para sua equipe
          focar no que importa.
        </p>
      </div>

      <div
        className="sol-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 22,
          marginTop: 50,
        }}
      >
        {solutions.map((s) => (
          <div
            key={s.title}
            className="sol-card"
            style={{
              background: '#fff',
              border: '1px solid var(--line)',
              borderRadius: 22,
              padding: 28,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 15,
                background:
                  'linear-gradient(135deg,rgba(19,102,230,.12),rgba(89,194,255,.14))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--brand)',
              }}
            >
              {s.icon}
            </div>
            <h3
              style={{
                fontFamily: "'Space Grotesk'",
                fontWeight: 600,
                fontSize: 20,
                marginTop: 18,
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                color: 'var(--muted)',
                fontSize: 15,
                marginTop: 9,
                textWrap: 'pretty',
              }}
            >
              {s.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
