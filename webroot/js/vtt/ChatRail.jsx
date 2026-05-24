/* eslint-disable */
const chatRailStyles = {
  rail: {
    width: 360, flexShrink: 0, flex: 1, minHeight: 0,
    background: 'var(--bg-tray)', borderLeft: '1px solid var(--ink-rule)',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
  },
  tabs: {
    display: 'flex', gap: 0, padding: '0 4px', background: 'var(--bg-table)',
    borderBottom: '1px solid var(--ink-rule)',
  },
  tab: (on) => ({
    padding: '12px 14px', font: '600 13px var(--font-sans)',
    color: on ? 'var(--candle-50)' : 'var(--ink-200)',
    cursor: 'pointer', borderBottom: on ? '2px solid var(--candle-100)' : '2px solid transparent',
    display: 'flex', alignItems: 'center', gap: 8,
  }),
  ct: (on) => ({
    background: on ? '#7A5A22' : 'var(--bg-sleeve)', color: on ? '#F6E4B5' : 'var(--ink-200)',
    padding: '1px 7px', borderRadius: 'var(--r-pill)', font: '600 10px var(--font-mono)',
  }),
  list: { flex: 1, overflowY: 'auto', padding: '8px 14px' },
  entry: { display: 'flex', gap: 10, padding: '6px 0', alignItems: 'baseline', borderBottom: '1px solid var(--ink-rule)' },
  ts: { font: '11px var(--font-mono)', color: 'var(--ink-300)', width: 44, flexShrink: 0, fontVariantNumeric: 'tabular-nums' },
  who: { font: '600 13px var(--font-sans)', width: 76, flexShrink: 0 },
  msg: { font: '14px/1.4 var(--font-sans)', color: 'var(--fg-1)', flex: 1, minWidth: 0, wordBreak: 'break-word' },
  whoStyle: {
    dm:     { color: 'var(--candle-100)' },
    system: { color: 'var(--ink-300)', fontStyle: 'italic' },
  },
  roll: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '1px 8px',
          borderRadius: 'var(--r-1)', background: '#00000060', color: 'var(--candle-50)',
          font: '600 12px var(--font-mono)', border: '1px solid var(--ink-rule)', whiteSpace: 'nowrap' },
  rollCrit: { color: '#E89A98', borderColor: '#5C1E1D' },
  rollResult: { color: 'var(--fg-1)', fontWeight: 700 },
  emptyLog: { padding: '32px 16px', color: 'var(--ink-400)', font: '14px/1.5 var(--font-serif)', fontStyle: 'italic', textAlign: 'center' },
};

function ChatRail({ log, tab, onTab, children }) {
  const listRef = React.useRef(null);

  React.useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [log]);

  return (
    <div style={chatRailStyles.rail}>
      <div style={chatRailStyles.tabs}>
        <div style={chatRailStyles.tab(tab === 'chat')} onClick={() => onTab('chat')}>
          Chat <span style={chatRailStyles.ct(tab === 'chat')}>{log.length}</span>
        </div>
        <div style={chatRailStyles.tab(tab === 'sheet')} onClick={() => onTab('sheet')}>Sheet</div>
        <div style={chatRailStyles.tab(tab === 'journal')} onClick={() => onTab('journal')}>Journal</div>
      </div>
      {tab === 'chat' && (
        <div style={chatRailStyles.list} ref={listRef}>
          {log.length === 0 && (
            <div style={chatRailStyles.emptyLog}>
              The log is empty. Roll dice to begin.
            </div>
          )}
          {log.map((e, i) => {
            if (e.kind === 'roll') {
              return (
                <div key={i} style={chatRailStyles.entry}>
                  <div style={chatRailStyles.ts}>{e.t}</div>
                  <div style={{ ...chatRailStyles.who, ...chatRailStyles.whoStyle.system }}>
                    {e.by || 'rolled'}
                  </div>
                  <div style={chatRailStyles.msg}>
                    <span style={{ ...chatRailStyles.roll, ...(e.crit ? chatRailStyles.rollCrit : {}) }}>
                      {e.label} · {e.formula} →&nbsp;
                      <span style={chatRailStyles.rollResult}>{e.result}</span>
                      {e.crit ? ' critical' : ''}
                      {e.dmgType ? ' ' + e.dmgType : ''}
                    </span>
                  </div>
                </div>
              );
            }
            const whoS = chatRailStyles.whoStyle[e.who] || {};
            return (
              <div key={i} style={chatRailStyles.entry}>
                <div style={chatRailStyles.ts}>{e.t}</div>
                <div style={{ ...chatRailStyles.who, ...whoS }}>{e.whoLabel}</div>
                <div style={chatRailStyles.msg}>
                  {e.kind === 'narrate' ? <i>"{e.msg}"</i> : e.msg}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {tab === 'sheet' && (
        <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      )}
      {tab === 'journal' && (
        <div style={{ flex: 1, padding: 24, color: 'var(--ink-300)', font: '14px/1.5 var(--font-serif)', fontStyle: 'italic' }}>
          The journal is empty for this scene.
        </div>
      )}
    </div>
  );
}

window.ChatRail = ChatRail;
