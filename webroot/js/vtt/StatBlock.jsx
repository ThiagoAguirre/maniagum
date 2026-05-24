/* eslint-disable */
const statBlockStyles = {
  wrap: { padding: 18, display: 'flex', flexDirection: 'column', gap: 14 },
  empty: { padding: 32, color: 'var(--ink-300)', font: '14px/1.5 var(--font-serif)', fontStyle: 'italic', textAlign: 'center' },
  sleeve: {
    background: 'var(--bg-sleeve)', border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-3)',
    padding: '14px 16px', boxShadow: 'var(--shadow-tray)',
  },
  topRow: { display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 },
  name: { font: '600 20px var(--font-sans)', color: 'var(--fg-1)' },
  kind: { font: '11px var(--font-mono)', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-300)' },
  hpRow: { display: 'flex', alignItems: 'center', gap: 14, marginTop: 8 },
  hpBar: { flex: 1, height: 6, background: 'var(--bg-table)', borderRadius: 999, overflow: 'hidden', border: '1px solid var(--ink-rule)' },
  rule: { height: 1, background: 'var(--ink-rule)', margin: '12px 0' },
  abilities: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 },
  ab: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
        background: 'var(--bg-table)', border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-2)', padding: '8px 0' },
  abName: { font: '10px var(--font-sans)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-300)' },
  abVal: { font: '600 16px var(--font-sans)', color: 'var(--fg-1)', fontVariantNumeric: 'tabular-nums' },
  abMod: { font: '600 11px var(--font-mono)', color: 'var(--candle-100)' },
  abModNeg: { font: '600 11px var(--font-mono)', color: 'var(--ink-300)' },
  attack: { display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0' },
  attackName: { font: '600 13px var(--font-sans)', color: 'var(--fg-1)', flex: 1 },
  attackDmg: { font: '13px var(--font-mono)', color: '#E89A98' },
  chips: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  chip: (kind) => ({
    display: 'inline-flex', alignItems: 'center', gap: 6, padding: '2px 8px',
    borderRadius: 999, font: '600 11px var(--font-sans)', border: '1px solid',
    background: { bloodied: '#2A1717', blessed: '#1B231A', concentration: '#172234' }[kind] || 'var(--bg-sleeve)',
    color: { bloodied: '#E89A98', blessed: '#B6CDA0', concentration: '#A4BDDD' }[kind] || 'var(--ink-200)',
    borderColor: { bloodied: '#5C1E1D', blessed: '#354632', concentration: '#1F365A' }[kind] || 'var(--ink-rule)',
  }),
  sectionLabel: { font: '10px var(--font-sans)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--candle-50)', marginBottom: 4 },
};

const DEFAULT_STATS = { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 };
const DEFAULT_MODS  = { STR: '+0', DEX: '+0', CON: '+0', INT: '+0', WIS: '+0', CHA: '+0' };

function StatBlock({ actor }) {
  if (!actor) return <div style={statBlockStyles.empty}>Select a token to see its sheet.</div>;
  const bloody = actor.hp / actor.hpMax < 0.25;
  const stats = actor.stats || DEFAULT_STATS;
  const mods  = actor.mods  || DEFAULT_MODS;
  return (
    <div style={statBlockStyles.wrap}>
      <div style={statBlockStyles.sleeve}>
        <div style={statBlockStyles.topRow}>
          <div style={statBlockStyles.name}>{actor.name}</div>
        </div>
        <div style={statBlockStyles.kind}>{actor.summary || actor.role || 'Combatant'}</div>

        <div style={statBlockStyles.hpRow}>
          <div style={{ font: '12px/1 var(--font-mono)', color: 'var(--ink-300)' }}>HP</div>
          <div style={statBlockStyles.hpBar}>
            <div style={{ height: '100%', width: `${Math.max(0, (actor.hp/actor.hpMax)*100)}%`,
                          background: bloody ? '#B0413E' : '#6F8B5A',
                          transition: 'width 240ms var(--ease)' }}></div>
          </div>
          <div style={{ font: '600 13px var(--font-mono)', color: bloody ? '#E89A98' : 'var(--fg-1)', fontVariantNumeric: 'tabular-nums' }}>
            {actor.hp} / {actor.hpMax}
          </div>
          <div style={{ font: '12px var(--font-mono)', color: 'var(--ink-300)', paddingLeft: 8, borderLeft: '1px solid var(--ink-rule)' }}>
            AC {actor.ac}
          </div>
        </div>

        {actor.conditions && actor.conditions.length > 0 && (
          <div style={{ ...statBlockStyles.chips, marginTop: 10 }}>
            {actor.conditions.map(c => (
              <span key={c} style={statBlockStyles.chip(c)}>{c}</span>
            ))}
          </div>
        )}
      </div>

      <div style={statBlockStyles.sleeve}>
        <div style={statBlockStyles.sectionLabel}>Abilities</div>
        <div style={statBlockStyles.abilities}>
          {Object.keys(stats).map(k => {
            const mod = mods[k] || '+0';
            const neg = mod.startsWith('−') || mod === '+0';
            return (
              <div key={k} style={statBlockStyles.ab}>
                <div style={statBlockStyles.abName}>{k}</div>
                <div style={statBlockStyles.abVal}>{stats[k]}</div>
                <div style={neg ? statBlockStyles.abModNeg : statBlockStyles.abMod}>{mod}</div>
              </div>
            );
          })}
        </div>
      </div>

      {actor.attacks && actor.attacks.length > 0 && (
        <div style={statBlockStyles.sleeve}>
          <div style={statBlockStyles.sectionLabel}>Attacks</div>
          {actor.attacks.map((a, i) => (
            <div key={i} style={{ ...statBlockStyles.attack, borderBottom: i < actor.attacks.length - 1 ? '1px solid var(--ink-rule)' : 'none' }}>
              <div style={statBlockStyles.attackName}>{a.name}</div>
              <div style={statBlockStyles.attackDmg}>{a.dmg}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

window.StatBlock = StatBlock;
