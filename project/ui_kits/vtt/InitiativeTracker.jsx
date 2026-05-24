/* eslint-disable */
const initTrackerStyles = {
  rail: {
    width: 260, flexShrink: 0, background: 'var(--bg-tray)',
    borderRight: '1px solid var(--ink-rule)', display: 'flex', flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    padding: '14px 16px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  title: { font: '600 13px/1 var(--font-sans)', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-200)' },
  round: { font: '600 11px var(--font-mono)', color: 'var(--candle-50)', background: '#00000040', padding: '3px 8px', borderRadius: 'var(--r-1)', border: '1px solid var(--ink-rule)' },
  list: { display: 'flex', flexDirection: 'column', overflowY: 'auto' },
  item: (active, selected) => ({
    display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px',
    background: active ? 'linear-gradient(90deg, rgba(226,180,92,0.10), transparent 70%)' : (selected ? 'rgba(255,255,255,0.03)' : 'transparent'),
    borderLeft: active ? '2px solid var(--candle-100)' : '2px solid transparent',
    borderBottom: '1px solid var(--ink-rule)',
    cursor: 'pointer',
    transition: 'background 120ms var(--ease)',
  }),
  ord: (active) => ({
    font: '700 12px var(--font-mono)', color: active ? 'var(--candle-100)' : 'var(--ink-300)',
    width: 18, textAlign: 'right', fontVariantNumeric: 'tabular-nums',
  }),
  avt: (color, active) => ({
    width: 32, height: 32, borderRadius: '50%', background: color, color: '#EFE3CA',
    display: 'grid', placeItems: 'center', font: '700 11px var(--font-sans)', flexShrink: 0,
    boxShadow: active
      ? '0 0 0 2px var(--candle-100), 0 0 12px -2px rgba(226,180,92,0.6)'
      : '0 0 0 1.5px var(--paper-rule)',
    animation: active ? 'candle-breath 2.4s var(--ease) infinite' : 'none',
  }),
  name: { font: '600 13px var(--font-sans)', color: 'var(--fg-1)', flex: 1, minWidth: 0,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  hp: (bloody) => ({ font: '12px var(--font-mono)', color: bloody ? '#E89A98' : 'var(--ink-200)', fontVariantNumeric: 'tabular-nums' }),
  ac: { font: '10px var(--font-mono)', color: 'var(--ink-300)', paddingLeft: 6, borderLeft: '1px solid var(--ink-rule)', marginLeft: 2 },
  footer: { padding: 12, borderTop: '1px solid var(--ink-rule)', display: 'flex', gap: 8 },
  btnPrimary: {
    flex: 1, background: 'var(--candle-100)', color: '#2B221A', border: 'none',
    padding: '9px 12px', font: '600 13px var(--font-sans)', borderRadius: 'var(--r-2)',
    cursor: 'pointer', transition: 'background 160ms var(--ease)',
  },
  btnSecondary: {
    background: 'transparent', color: 'var(--ink-200)', border: '1px solid var(--ink-rule)',
    padding: '9px 12px', font: '600 13px var(--font-sans)', borderRadius: 'var(--r-2)',
    cursor: 'pointer',
  },
};

function InitiativeTracker({ actors, activeId, selectedId, onSelect, onEndTurn, round }) {
  return (
    <div style={initTrackerStyles.rail}>
      <div style={initTrackerStyles.header}>
        <div style={initTrackerStyles.title}>Initiative</div>
        <div style={initTrackerStyles.round}>Round {round}</div>
      </div>
      <div style={initTrackerStyles.list}>
        {actors.map((a, i) => {
          const bloody = a.hp / a.hpMax < 0.25;
          const active = a.id === activeId;
          return (
            <div key={a.id}
                 style={initTrackerStyles.item(active, a.id === selectedId)}
                 onClick={() => onSelect(a.id)}>
              <div style={initTrackerStyles.ord(active)}>{i + 1}</div>
              <div style={initTrackerStyles.avt(a.color, active)}>{a.token}</div>
              <div style={initTrackerStyles.name}>{a.name}</div>
              <div style={initTrackerStyles.hp(bloody)}>{a.hp} / {a.hpMax}</div>
              <div style={initTrackerStyles.ac}>AC {a.ac}</div>
            </div>
          );
        })}
      </div>
      <div style={initTrackerStyles.footer}>
        <button style={initTrackerStyles.btnPrimary} onClick={onEndTurn}>End turn</button>
        <button style={initTrackerStyles.btnSecondary} title="Add combatant">+</button>
      </div>
    </div>
  );
}

window.InitiativeTracker = InitiativeTracker;
