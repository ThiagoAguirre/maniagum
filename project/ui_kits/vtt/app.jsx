/* eslint-disable */
const { TopBar, InitiativeTracker, Battlemap, ChatRail, DiceTray, StatBlock } = window;

function App() {
  const initial = window.MGData;
  const [actors, setActors] = React.useState(initial.actors);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [selectedId, setSelectedId] = React.useState(initial.actors[0].id);
  const [tab, setTab] = React.useState('chat');
  const [log, setLog] = React.useState(initial.log);
  const [round, setRound] = React.useState(initial.scene.round);

  const ordered = [...actors].sort((a, b) => b.init - a.init);
  const activeId = ordered[activeIdx % ordered.length].id;
  const selectedActor = actors.find(a => a.id === selectedId);

  const onEndTurn = () => {
    const next = activeIdx + 1;
    if (next % ordered.length === 0) setRound(r => r + 1);
    setActiveIdx(next);
  };

  const rollDice = (formulaRaw) => {
    // crude parser: NdM+K [label]
    const m = formulaRaw.match(/^(\d*)d(\d+)([+\-]\d+)?\s*(.*)$/i);
    let result = 0, formula = formulaRaw, label = 'Roll';
    if (m) {
      const n = parseInt(m[1] || '1');
      const d = parseInt(m[2]);
      const mod = parseInt(m[3] || '0');
      label = m[4] ? m[4][0].toUpperCase() + m[4].slice(1) : 'Roll';
      formula = `${n}d${d}${mod ? (mod > 0 ? '+' + mod : mod) : ''}`;
      let rolls = 0;
      for (let i = 0; i < n; i++) rolls += Math.floor(Math.random() * d) + 1;
      result = rolls + mod;
    }
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    setLog(L => [...L, { t, who: 'system', whoLabel: selectedActor?.name || 'You', kind: 'roll', label, formula, result, crit: false, by: selectedActor?.name }]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', minHeight: 0 }}>
      <TopBar scene={{ ...initial.scene, round }}/>
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <InitiativeTracker
          actors={ordered} activeId={activeId} selectedId={selectedId}
          onSelect={setSelectedId} onEndTurn={onEndTurn} round={round}/>
        <Battlemap
          scene={initial.scene} actors={actors}
          selectedId={selectedId} activeId={activeId}
          onSelectActor={setSelectedId}/>
        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <ChatRail log={log} tab={tab} onTab={setTab}>
            <StatBlock actor={selectedActor}/>
          </ChatRail>
          <DiceTray onRoll={rollDice}/>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
