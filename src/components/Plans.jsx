function Check({ stroke = 'var(--brand2)' }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke={stroke}
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0, marginTop: 1 }}
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

const liStyle = { display: 'flex', gap: 10 }

export default function Plans({ billing, setBilling }) {
  const annual = billing === 'anual'
  const v = {
    mensalBg: annual ? 'transparent' : '#fff',
    mensalColor: annual ? 'var(--muted)' : 'var(--ink)',
    anualBg: annual ? '#fff' : 'transparent',
    anualColor: annual ? 'var(--ink)' : 'var(--muted)',
    starterPrice: annual ? '239' : '299',
    proPrice: annual ? '478' : '597',
    billingNote: annual
      ? 'cobrado anualmente • economize 20%'
      : 'cobrança mensal, sem fidelidade',
  }

  return (
    <section id="planos" style={{ maxWidth: 1180, margin: '0 auto', padding: '88px 24px' }}>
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
          Planos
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
          Escolha o plano ideal para o seu momento
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: 17, marginTop: 14 }}>
          Comece simples e evolua conforme cresce. Sem fidelidade, cancele quando quiser.
        </p>

        {/* billing toggle */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            background: 'var(--soft)',
            border: '1px solid var(--line)',
            borderRadius: 999,
            padding: 5,
            marginTop: 26,
          }}
        >
          <button
            onClick={() => setBilling('mensal')}
            style={{
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 14,
              padding: '9px 20px',
              borderRadius: 999,
              background: v.mensalBg,
              color: v.mensalColor,
              transition: 'all .2s',
            }}
          >
            Mensal
          </button>
          <button
            onClick={() => setBilling('anual')}
            style={{
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 14,
              padding: '9px 18px',
              borderRadius: 999,
              background: v.anualBg,
              color: v.anualColor,
              transition: 'all .2s',
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            Anual{' '}
            <span
              style={{
                background: 'rgba(37,211,102,.16)',
                color: '#13883f',
                fontSize: 11,
                fontWeight: 800,
                padding: '2px 7px',
                borderRadius: 999,
              }}
            >
              -20%
            </span>
          </button>
        </div>
      </div>

      <div
        className="plans-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 24,
          marginTop: 44,
          alignItems: 'start',
        }}
      >
        {/* Starter */}
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--line)',
            borderRadius: 24,
            padding: 32,
          }}
        >
          <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 22 }}>
            Starter
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 6 }}>
            Para quem está começando a automatizar
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 22 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--muted)' }}>R$</span>
            <span
              style={{
                fontFamily: "'Space Grotesk'",
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: '-1px',
              }}
            >
              {v.starterPrice}
            </span>
            <span style={{ color: 'var(--muted)', fontWeight: 600 }}>/mês</span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', minHeight: 18 }}>
            {v.billingNote}
          </div>
          <a
            href="#contato"
            className="btn-outline"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: 22,
              background: '#fff',
              color: 'var(--ink)',
              border: '1px solid var(--line)',
              fontWeight: 700,
              padding: 13,
              borderRadius: 13,
            }}
          >
            Começar agora
          </a>
          <div style={{ height: 1, background: 'var(--line)', margin: '24px 0' }}></div>
          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 13,
              fontSize: 14.5,
              color: '#33445c',
            }}
          >
            <li style={liStyle}>
              <Check />1 número de WhatsApp
            </li>
            <li style={liStyle}>
              <Check />Atendimento IA 24/7
            </li>
            <li style={liStyle}>
              <Check />Até 1.000 conversas/mês
            </li>
            <li style={liStyle}>
              <Check />Suporte por e-mail
            </li>
          </ul>
        </div>

        {/* Pro (popular) */}
        <div
          style={{
            position: 'relative',
            background: 'linear-gradient(160deg,#0a1f3f,#0c2444 60%,#0a3a7a)',
            borderRadius: 24,
            padding: '34px 32px',
            color: '#fff',
            boxShadow: '0 36px 70px -28px rgba(12,36,68,.55)',
            transform: 'scale(1.03)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -13,
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(135deg,#25d366,#0fae8b)',
              color: '#fff',
              fontWeight: 800,
              fontSize: 12,
              letterSpacing: '.5px',
              padding: '6px 16px',
              borderRadius: 999,
              whiteSpace: 'nowrap',
            }}
          >
            ⭐ MAIS POPULAR
          </div>
          <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 22 }}>Pro</h3>
          <p style={{ color: '#aac4e6', fontSize: 14, marginTop: 6 }}>
            Para negócios que querem escalar vendas
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 22 }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: '#aac4e6' }}>R$</span>
            <span
              style={{
                fontFamily: "'Space Grotesk'",
                fontWeight: 700,
                fontSize: 44,
                letterSpacing: '-1px',
              }}
            >
              {v.proPrice}
            </span>
            <span style={{ color: '#aac4e6', fontWeight: 600 }}>/mês</span>
          </div>
          <div style={{ fontSize: 12.5, color: '#8fb4e0', minHeight: 18 }}>{v.billingNote}</div>
          <a
            href="#contato"
            className="btn-pro"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: 22,
              background: 'linear-gradient(135deg,var(--brand2),var(--brand3))',
              color: '#06224a',
              fontWeight: 800,
              padding: 13,
              borderRadius: 13,
              boxShadow: '0 14px 28px -10px rgba(89,194,255,.5)',
            }}
          >
            Contratar Pro
          </a>
          <div style={{ height: 1, background: 'rgba(255,255,255,.14)', margin: '24px 0' }}></div>
          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 13,
              fontSize: 14.5,
              color: '#dbe7f5',
            }}
          >
            <li style={liStyle}>
              <Check stroke="#59c2ff" />Até 3 números de WhatsApp
            </li>
            <li style={liStyle}>
              <Check stroke="#59c2ff" />Conversas ilimitadas
            </li>
            <li style={liStyle}>
              <Check stroke="#59c2ff" />Agendamentos + qualificação de leads
            </li>
            <li style={liStyle}>
              <Check stroke="#59c2ff" />Integração com CRM
            </li>
            <li style={liStyle}>
              <Check stroke="#59c2ff" />Suporte prioritário no WhatsApp
            </li>
          </ul>
        </div>

        {/* Empresarial */}
        <div
          style={{
            background: '#fff',
            border: '1px solid var(--line)',
            borderRadius: 24,
            padding: 32,
          }}
        >
          <h3 style={{ fontFamily: "'Space Grotesk'", fontWeight: 600, fontSize: 22 }}>
            Empresarial
          </h3>
          <p style={{ color: 'var(--muted)', fontSize: 14, marginTop: 6 }}>
            Operações de alto volume e times grandes
          </p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 22 }}>
            <span
              style={{
                fontFamily: "'Space Grotesk'",
                fontWeight: 700,
                fontSize: 38,
                letterSpacing: '-1px',
              }}
            >
              Sob consulta
            </span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', minHeight: 18 }}>
            Proposta personalizada para sua operação
          </div>
          <a
            href="#contato"
            className="btn-dark"
            style={{
              display: 'block',
              textAlign: 'center',
              marginTop: 22,
              background: 'var(--ink)',
              color: '#fff',
              fontWeight: 700,
              padding: 13,
              borderRadius: 13,
            }}
          >
            Falar com especialista
          </a>
          <div style={{ height: 1, background: 'var(--line)', margin: '24px 0' }}></div>
          <ul
            style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 13,
              fontSize: 14.5,
              color: '#33445c',
            }}
          >
            <li style={liStyle}>
              <Check />Números e volume ilimitados
            </li>
            <li style={liStyle}>
              <Check />Fluxos sob medida + multiequipes
            </li>
            <li style={liStyle}>
              <Check />Integrações e APIs dedicadas
            </li>
            <li style={liStyle}>
              <Check />Gerente de conta dedicado
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
