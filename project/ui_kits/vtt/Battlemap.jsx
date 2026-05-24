/* eslint-disable */
const { Icons } = window;

const battlemapStyles = {
  wrap: {
    flex: 1, position: 'relative', overflow: 'hidden', background: '#0F1115',
    backgroundImage: `
      radial-gradient(ellipse 80% 60% at 50% 50%, #1A1F26 0%, #0F1115 70%),
      repeating-linear-gradient(0deg, transparent 0 31px, rgba(181,152,102,0.05) 31px 32px),
      repeating-linear-gradient(90deg, transparent 0 31px, rgba(181,152,102,0.05) 31px 32px)
    `,
    backgroundSize: '100% 100%, 32px 32px, 32px 32px',
  },
  toolbar: {
    position: 'absolute', top: 12, left: 12, zIndex: 10, display: 'flex', gap: 4,
    background: 'rgba(15,17,21,0.85)', backdropFilter: 'blur(6px)',
    border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-2)', padding: 4,
  },
  toolBtn: (on) => ({
    width: 32, height: 32, display: 'grid', placeItems: 'center',
    background: on ? 'var(--bg-sleeve)' : 'transparent',
    color: on ? 'var(--candle-50)' : 'var(--ink-200)',
    border: 'none', borderRadius: 'var(--r-1)', cursor: 'pointer',
    boxShadow: on ? '0 0 0 1px var(--candle-300) inset' : 'none',
  }),
  sceneTitle: {
    position: 'absolute', bottom: 14, left: 14, zIndex: 5,
    display: 'flex', flexDirection: 'column', gap: 2,
    background: 'rgba(15,17,21,0.85)', border: '1px solid var(--ink-rule)',
    padding: '8px 14px', borderRadius: 'var(--r-2)',
  },
  sceneLabel: { font: '11px/1 var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--candle-50)' },
  sceneName: { font: '600 16px/1 var(--font-sans)', color: 'var(--fg-1)' },
  zoom: {
    position: 'absolute', bottom: 14, right: 14, zIndex: 5, display: 'flex', gap: 4,
    background: 'rgba(15,17,21,0.85)', border: '1px solid var(--ink-rule)',
    padding: 4, borderRadius: 'var(--r-2)',
  },
  zoomBtn: {
    width: 28, height: 28, display: 'grid', placeItems: 'center', background: 'transparent',
    border: 'none', color: 'var(--ink-200)', cursor: 'pointer', font: '700 13px var(--font-mono)',
  },
};

function Battlemap({ scene, actors, selectedId, activeId, onSelectActor }) {
  const cell = 36;
  const w = scene.map.cols * cell;
  const h = scene.map.rows * cell;
  const offX = 0;
  const offY = 0;

  return (
    <div style={battlemapStyles.wrap}>
      <div style={battlemapStyles.toolbar}>
        <button style={battlemapStyles.toolBtn(true)} title="Select"><Icons.ArrowRight size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Wall"><Icons.Pencil size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Light"><Icons.Eye size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Fog"><Icons.Lock size={16}/></button>
        <div style={{ width: 1, background: 'var(--ink-rule)', margin: '4px 4px' }}></div>
        <button style={battlemapStyles.toolBtn(false)} title="Ruler"><Icons.Plus size={16}/></button>
      </div>

      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
        {/* Table floor under everything */}
        <defs>
          <pattern id="table-grain" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#0F1115"/>
            <circle cx="1" cy="1" r="0.3" fill="#1A1A1B"/>
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#table-grain)"/>
        {/* Lit area = the candle */}
        {scene.map.lights.map((lt, i) => (
          <radialGradient key={i} id={`light-${i}`} cx={offX + lt.x*cell + 'px'} cy={offY + lt.y*cell + 'px'} r={lt.r*cell + 'px'} gradientUnits="userSpaceOnUse">
            <stop offset="0%"  stopColor="#E2B45C" stopOpacity="0.20"/>
            <stop offset="60%" stopColor="#E2B45C" stopOpacity="0.06"/>
            <stop offset="100%" stopColor="#E2B45C" stopOpacity="0"/>
          </radialGradient>
        ))}
        {scene.map.lights.map((lt, i) => (
          <rect key={'lit-' + i} x={0} y={0} width={w + offX*2} height={h + offY*2} fill={`url(#light-${i})`}/>
        ))}

        {/* Chapel floor — warm stones inside the walls */}
        <g opacity="0.85">
          <rect x={3*cell + 2} y={1*cell + 2} width={(21-3)*cell - 4} height={(14-1)*cell - 4} fill="#1F1B17" stroke="#3A3024" strokeWidth="0.5"/>
          {/* aged sandstone tiles */}
          {Array.from({ length: 18 }).map((_, c) => Array.from({ length: 13 }).map((_, r) => (
            <rect key={`tile-${c}-${r}`} x={(3 + c)*cell + 0.5} y={(1 + r)*cell + 0.5} width={cell - 1} height={cell - 1}
              fill="none" stroke="#3A3024" strokeWidth="0.4" opacity="0.4"/>
          )))}
        </g>

        {/* Walls */}
        {scene.map.walls.map((wll, i) => (
          <line key={i}
            x1={offX + wll.x1*cell} y1={offY + wll.y1*cell}
            x2={offX + wll.x2*cell} y2={offY + wll.y2*cell}
            stroke="#B59866" strokeWidth="3" strokeLinecap="round" opacity="0.85"/>
        ))}

        {/* Candle */}
        {scene.map.lights.map((lt, i) => (
          <g key={'c-' + i} transform={`translate(${offX + lt.x*cell} ${offY + lt.y*cell})`}>
            <circle r="6" fill="#7A5A22" stroke="#B59866" strokeWidth="0.8"/>
            <ellipse cx="0" cy="-6" rx="2" ry="4" fill="#F6E4B5">
              <animate attributeName="ry" values="3.6;4.4;3.6" dur="1.6s" repeatCount="indefinite"/>
            </ellipse>
          </g>
        ))}

        {/* Fog */}
        {scene.map.fog.map((f, i) => (
          <rect key={'f-' + i}
            x={offX + f[0]*cell} y={offY + f[1]*cell}
            width={cell} height={cell}
            fill="#0A0C10" opacity="0.92"/>
        ))}

        {/* Tokens */}
        {actors.map((a) => {
          const cx = offX + a.x*cell + cell/2;
          const cy = offY + a.y*cell + cell/2;
          const active = a.id === activeId;
          const selected = a.id === selectedId;
          const r = cell/2 - 4;
          const bloody = a.hp / a.hpMax < 0.25;
          return (
            <g key={a.id} style={{ cursor: 'pointer' }} onClick={() => onSelectActor(a.id)}>
              {/* selection ring */}
              {selected && (
                <circle cx={cx} cy={cy} r={r + 5} fill="none" stroke="#E2B45C" strokeWidth="1" strokeDasharray="3 2" opacity="0.8"/>
              )}
              {/* token */}
              <circle cx={cx} cy={cy} r={r}
                fill={a.color}
                stroke={active ? '#E2B45C' : '#B59866'}
                strokeWidth={active ? 2 : 1.5}
                style={active ? { filter: 'drop-shadow(0 0 8px rgba(226,180,92,0.6))' } : {}}/>
              <text x={cx} y={cy + 4} textAnchor="middle"
                fontFamily="Inter, system-ui" fontSize="11" fontWeight="700" fill="#EFE3CA">
                {a.token}
              </text>
              {/* hp bar */}
              <rect x={cx - 12} y={cy + r + 2} width="24" height="4" rx="1" fill="#0F1115" stroke="#2A2F38" strokeWidth="0.5"/>
              <rect x={cx - 11.5} y={cy + r + 2.5} width={23 * (a.hp / a.hpMax)} height="3" rx="0.5"
                fill={bloody ? '#B0413E' : '#6F8B5A'}/>
            </g>
          );
        })}
      </svg>

      <div style={battlemapStyles.sceneTitle}>
        <div style={battlemapStyles.sceneLabel}>{scene.chapter}</div>
        <div style={battlemapStyles.sceneName}>{scene.name}</div>
      </div>
      <div style={battlemapStyles.zoom}>
        <button style={battlemapStyles.zoomBtn} title="Zoom out">&minus;</button>
        <button style={battlemapStyles.zoomBtn} title="Fit">⊡</button>
        <button style={battlemapStyles.zoomBtn} title="Zoom in">+</button>
      </div>
    </div>
  );
}

window.Battlemap = Battlemap;
