/* eslint-disable */
const diceTrayStyles = {
  tray: {
    background: 'var(--bg-tray)', borderTop: '1px solid var(--ink-rule)',
    padding: '10px 14px', flexShrink: 0,
  },
  quickRow: { display: 'flex', gap: 6, marginBottom: 10, alignItems: 'center' },
  quick: (on) => ({
    minWidth: 40, padding: '6px 10px',
    background: on ? 'var(--bg-sleeve)' : 'var(--bg-table)',
    border: on ? '1px solid var(--candle-300)' : '1px solid var(--ink-rule)',
    borderRadius: 'var(--r-2)',
    font: '600 12px/1 var(--font-mono)', color: on ? 'var(--candle-50)' : 'var(--fg-1)',
    cursor: 'pointer',
    transition: 'all 120ms var(--ease)',
  }),
  composer: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px',
    background: 'var(--bg-table)', border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-2)',
  },
  slash: { font: '600 14px var(--font-mono)', color: 'var(--candle-100)' },
  input: {
    flex: 1, background: 'transparent', border: 'none', outline: 'none',
    font: '14px var(--font-mono)', color: 'var(--fg-1)', padding: '4px 0',
  },
  send: {
    background: 'var(--candle-100)', color: '#2B221A', border: 'none',
    padding: '5px 10px', font: '600 12px var(--font-sans)', borderRadius: 'var(--r-1)',
    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
  },
  opts: { display: 'flex', gap: 16, marginTop: 8, font: '11px var(--font-mono)', color: 'var(--ink-300)' },
  kbd: { color: 'var(--candle-50)' },
};

function DiceTray({ onRoll }) {
  const [formula, setFormula] = React.useState('1d20+5 attack');
  const [advMode, setAdvMode] = React.useState(null);
  const quick = (label, expr) => () => setFormula(expr);
  return (
    <div style={diceTrayStyles.tray}>
      <div style={diceTrayStyles.quickRow}>
        <button style={diceTrayStyles.quick(false)} onClick={quick('d4', '1d4')}>d4</button>
        <button style={diceTrayStyles.quick(false)} onClick={quick('d6', '1d6')}>d6</button>
        <button style={diceTrayStyles.quick(false)} onClick={quick('d8', '1d8')}>d8</button>
        <button style={diceTrayStyles.quick(false)} onClick={quick('d10', '1d10')}>d10</button>
        <button style={diceTrayStyles.quick(true)} onClick={quick('d20', '1d20')}>d20</button>
        <button style={diceTrayStyles.quick(false)} onClick={quick('d100', '1d100')}>d100</button>
        <div style={{ flex: 1 }}></div>
        <button style={diceTrayStyles.quick(advMode === 'adv')} onClick={() => setAdvMode(advMode === 'adv' ? null : 'adv')}>adv</button>
        <button style={diceTrayStyles.quick(advMode === 'dis')} onClick={() => setAdvMode(advMode === 'dis' ? null : 'dis')}>dis</button>
      </div>
      <form style={diceTrayStyles.composer} onSubmit={(e) => {
        e.preventDefault();
        const f = formula.trim();
        if (!f) return;
        onRoll(f);
        setFormula('');
      }}>
        <span style={diceTrayStyles.slash}>/r</span>
        <input style={diceTrayStyles.input} value={formula} onChange={e => setFormula(e.target.value)} placeholder="1d20+5 attack" />
        <button style={diceTrayStyles.send} type="submit">Roll&nbsp;↵</button>
      </form>
      <div style={diceTrayStyles.opts}>
        <div><span style={diceTrayStyles.kbd}>↑</span> previous</div>
        <div><span style={diceTrayStyles.kbd}>⌘↵</span> roll for all</div>
        <div><span style={diceTrayStyles.kbd}>?</span> macros</div>
      </div>
    </div>
  );
}

window.DiceTray = DiceTray;
