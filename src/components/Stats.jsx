const stats = [
  { value: '+10.000', label: 'atendimentos automatizados' },
  { value: '< 5s', label: 'tempo médio de resposta' },
  { value: '24/7', label: 'disponível todos os dias' },
  { value: '98%', label: 'de satisfação dos clientes' },
]

const valueStyle = {
  fontFamily: "'Space Grotesk'",
  fontWeight: 700,
  fontSize: 'clamp(28px,3vw,38px)',
  background: 'linear-gradient(120deg,#7fd0ff,#fff)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
}

export default function Stats() {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg,#081326,#0c2444 55%,#0a3a7a)',
        color: '#fff',
      }}
    >
      <div
        className="stats-row"
        style={{
          maxWidth: 1180,
          margin: '0 auto',
          padding: '38px 24px',
          display: 'flex',
          gap: 24,
          justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}
      >
        {stats.map((s, i) => (
          <div key={s.label} style={{ display: 'contents' }}>
            <div style={{ flex: 1, minWidth: 180, textAlign: 'center' }}>
              <div style={valueStyle}>{s.value}</div>
              <div
                style={{
                  color: '#aac4e6',
                  fontSize: 14,
                  fontWeight: 600,
                  marginTop: 4,
                }}
              >
                {s.label}
              </div>
            </div>
            {i < stats.length - 1 && (
              <div style={{ width: 1, background: 'rgba(255,255,255,.12)' }}></div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
