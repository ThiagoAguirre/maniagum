/* eslint-disable */
const { TopBar, InitiativeTracker, Battlemap, ChatRail, DiceTray, StatBlock, LayerPanel } = window;

function App() {
  const initial = window.MGData;
  const scene = initial.scene;
  const apiBase = (initial.apiBase || '').replace(/\/$/, '');
  const apiUrl = (path) => `${apiBase}${path.startsWith('/') ? path : `/${path}`}`;

  const [actors, setActors] = React.useState(initial.actors);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [selectedId, setSelectedId] = React.useState(initial.actors[0] ? initial.actors[0].id : null);
  const [tab, setTab] = React.useState('chat');
  const [log, setLog] = React.useState(initial.log || []);
  const [round, setRound] = React.useState(initial.scene.round || 1);

  const [layers, setLayers] = React.useState([]);
  const [activeLayerId, setActiveLayerId] = React.useState(null);
  const [activeTool, setActiveTool] = React.useState('select'); // select | draw | erase

  const ordered = [...actors].sort((a, b) => b.init - a.init);
  const activeId = ordered.length > 0 ? ordered[activeIdx % ordered.length].id : null;
  const selectedActor = actors.find(a => a.id === selectedId) || null;

  React.useEffect(() => {
    fetch(apiUrl(`/api/campaigns/${scene.campaignId}/layers`))
      .then(r => r.json())
      .then(data => {
        if (data.layers) setLayers(data.layers);
      })
      .catch(() => {});
  }, [scene.campaignId, apiBase]);

  const onEndTurn = () => {
    const next = activeIdx + 1;
    if (ordered.length > 0 && next % ordered.length === 0) setRound(r => r + 1);
    setActiveIdx(next);
  };

  const onMoveActor = (id, x, y) => {
    setActors(prev => prev.map(a => a.id === id ? { ...a, x, y } : a));
  };

  const onSaveDrawing = (layerId, newPaths) => {
    setLayers(prev => prev.map(l =>
      l.id === layerId
        ? { ...l, data_json: { paths: newPaths } }
        : l
    ));

    fetch(apiUrl(`/api/layers/${layerId}`), {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-Token': window._csrfToken || '',
      },
      body: JSON.stringify({ data_json: { paths: newPaths } }),
    }).catch(() => {});
  };

  const rollDice = (formulaRaw) => {
    const m = formulaRaw.match(/^(\d*)d(\d+)([+\-]\d+)?\s*(.*)$/i);
    let result = 0, formula = formulaRaw, label = 'Roll';

    if (m) {
      const n = parseInt(m[1] || '1');
      const d = parseInt(m[2]);
      const mod = parseInt(m[3] || '0');
      label = m[4] ? m[4][0].toUpperCase() + m[4].slice(1) : 'Roll';
      formula = `${n}d${d}${mod !== 0 ? (mod > 0 ? '+' + mod : mod) : ''}`;
      let rolls = 0;
      for (let i = 0; i < n; i++) rolls += Math.floor(Math.random() * d) + 1;
      result = rolls + mod;
    }

    const now = new Date();
    const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setLog(L => [...L, {
      t, who: 'system', whoLabel: selectedActor?.name || 'You',
      kind: 'roll', label, formula, result,
      crit: false, by: selectedActor?.name
    }]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', minHeight: 0 }}>
      <TopBar scene={{ ...scene, round }} />
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <InitiativeTracker
            actors={ordered} activeId={activeId} selectedId={selectedId}
            onSelect={setSelectedId} onEndTurn={onEndTurn} round={round}
          />
          {scene.isDM && (
            <LayerPanel
              campaignId={scene.campaignId}
              apiBase={apiBase}
              layers={layers}
              setLayers={setLayers}
              activeLayerId={activeLayerId}
              setActiveLayerId={setActiveLayerId}
              activeTool={activeTool}
              setActiveTool={setActiveTool}
            />
          )}
        </div>

        <Battlemap
          scene={scene}
          actors={actors}
          selectedId={selectedId}
          activeId={activeId}
          onSelectActor={setSelectedId}
          onMoveActor={onMoveActor}
          layers={layers}
          activeLayerId={activeLayerId}
          activeTool={activeTool}
          onSaveDrawing={onSaveDrawing}
        />

        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <ChatRail log={log} tab={tab} onTab={setTab}>
            <StatBlock actor={selectedActor} />
          </ChatRail>
          <DiceTray onRoll={rollDice} />
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
