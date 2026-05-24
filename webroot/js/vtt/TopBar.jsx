/* eslint-disable */
const { Icons } = window;

const topBarStyles = {
  bar: {
    display: 'flex', alignItems: 'center', gap: 16, padding: '0 16px',
    height: 52, background: 'var(--bg-tray)', borderBottom: '1px solid var(--ink-rule)',
    flexShrink: 0,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  mark: { width: 28, height: 28 },
  wm: { font: '600 18px/1 var(--font-display)', letterSpacing: '0.06em', color: 'var(--candle-50)' },
  divider: { width: 1, height: 24, background: 'var(--ink-rule)' },
  scene: { display: 'flex', flexDirection: 'column', gap: 2 },
  sceneName: { font: '600 14px/1 var(--font-sans)', color: 'var(--fg-1)' },
  sceneMeta: { font: '11px/1 var(--font-mono)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-300)' },
  spacer: { flex: 1 },
  presence: { display: 'flex', alignItems: 'center', gap: 4 },
  presenceDot: (color) => ({
    width: 22, height: 22, borderRadius: '50%', background: color, color: '#EFE3CA',
    display: 'grid', placeItems: 'center', font: '700 9px var(--font-sans)',
    boxShadow: '0 0 0 1.5px var(--bg-tray), 0 0 0 2.5px var(--paper-rule)',
  }),
  iconBtn: {
    width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: 'var(--r-2)',
    background: 'transparent', border: 'none', color: 'var(--ink-200)', cursor: 'pointer',
    textDecoration: 'none', fontSize: 14,
  },
  exitBtn: {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '6px 12px', borderRadius: 'var(--r-2)',
    background: 'transparent', border: '1px solid var(--ink-rule)',
    color: 'var(--ink-200)', cursor: 'pointer', textDecoration: 'none',
    font: '500 13px var(--font-sans)', transition: 'all 120ms',
  },
};

function TopBar({ scene }) {
  const actors = window.MGData ? window.MGData.actors : [];
  return (
    <div style={topBarStyles.bar}>
      <div style={topBarStyles.brand}>
        <svg style={topBarStyles.mark} viewBox="0 0 64 64">
          <polygon points="32,5 56,19 56,45 32,59 8,45 8,19" fill="#0F1115" stroke="#E2B45C" strokeWidth="2"/>
          <polygon points="32,5 56,19 32,32" fill="none" stroke="#B59866" strokeWidth="0.7"/>
          <polygon points="32,5 8,19 32,32" fill="none" stroke="#B59866" strokeWidth="0.7"/>
          <polygon points="56,19 56,45 32,32" fill="none" stroke="#B59866" strokeWidth="0.7"/>
          <polygon points="8,19 8,45 32,32" fill="none" stroke="#B59866" strokeWidth="0.7"/>
        </svg>
        <div style={topBarStyles.wm}>MANIAGUM</div>
      </div>
      <div style={topBarStyles.divider}></div>
      <div style={topBarStyles.scene}>
        <div style={topBarStyles.sceneName}>{scene.name}</div>
        <div style={topBarStyles.sceneMeta}>{scene.chapter} · Round {scene.round}</div>
      </div>
      <div style={topBarStyles.spacer}></div>
      <div style={topBarStyles.presence}>
        {actors.map((a) => (
          <div key={a.id} style={topBarStyles.presenceDot(a.color)} title={a.name}>
            {a.token}
          </div>
        ))}
      </div>
      <button style={topBarStyles.iconBtn} title="Voz"><Icons.Mic /></button>
      <button style={topBarStyles.iconBtn} title="Configurações"><Icons.Settings /></button>
      {scene.campaignId && (
        <a href={`/campaigns/${scene.campaignId}`} style={topBarStyles.exitBtn} title="Sair da sessão">
          Sair
        </a>
      )}
    </div>
  );
}

window.TopBar = TopBar;
