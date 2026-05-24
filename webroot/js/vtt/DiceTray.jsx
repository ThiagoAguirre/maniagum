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
  const [formula, setFormula] = React.useState('1d20');
  const [advMode, setAdvMode] = React.useState(null);
  const [history, setHistory] = React.useState([]);
  const [histIdx, setHistIdx] = React.useState(-1);

  const setQuick = (expr) => () => setFormula(expr);

  const handleSubmit = (e) => {
    e.preventDefault();
    const f = formula.trim();
    if (!f) return;
    onRoll(f);
    setHistory(h => [f, ...h.slice(0, 19)]);
    setHistIdx(-1);
    setFormula('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      if (history[next]) setFormula(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setFormula(next === -1 ? '' : history[next]);
    }
  };

  const diceTypes = ['d4','d6','d8','d10','d20','d100'];

  return (
    <div style={diceTrayStyles.tray}>
      <div style={diceTrayStyles.quickRow}>
        {diceTypes.map(d => (
          <button key={d} style={diceTrayStyles.quick(formula === `1${d}`)} onClick={setQuick(`1${d}`)}>{d}</button>
        ))}
        <div style={{ flex: 1 }}></div>
        <button style={diceTrayStyles.quick(advMode === 'adv')} onClick={() => setAdvMode(advMode === 'adv' ? null : 'adv')}>adv</button>
        <button style={diceTrayStyles.quick(advMode === 'dis')} onClick={() => setAdvMode(advMode === 'dis' ? null : 'dis')}>dis</button>
      </div>
      <form style={diceTrayStyles.composer} onSubmit={handleSubmit}>
        <span style={diceTrayStyles.slash}>/r</span>
        <input
          style={diceTrayStyles.input}
          value={formula}
          onChange={e => setFormula(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="1d20+5 attack"
        />
        <button style={diceTrayStyles.send} type="submit">Roll ↵</button>
      </form>
      <div style={diceTrayStyles.opts}>
        <div><span style={diceTrayStyles.kbd}>↑↓</span> history</div>
        <div><span style={diceTrayStyles.kbd}>↵</span> roll</div>
        <div><span style={diceTrayStyles.kbd}>adv/dis</span> advantage</div>
      </div>
    </div>
  );
}

window.DiceTray = DiceTray;
