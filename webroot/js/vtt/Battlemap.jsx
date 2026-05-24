/* eslint-disable */
const { Icons, DrawingLayer } = window;

const battlemapStyles = {
  wrap: {
    flex: 1, position: 'relative', overflow: 'hidden', background: '#0F1115',
    backgroundImage: `
      radial-gradient(ellipse 80% 60% at 50% 50%, #1A1F26 0%, #0F1115 70%),
      repeating-linear-gradient(0deg, transparent 0 31px, rgba(181,152,102,0.05) 31px 32px),
      repeating-linear-gradient(90deg, transparent 0 31px, rgba(181,152,102,0.05) 31px 32px)
    `,
    backgroundSize: '100% 100%, 32px 32px, 32px 32px',
    userSelect: 'none',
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
  sceneName:  { font: '600 16px/1 var(--font-sans)', color: 'var(--fg-1)' },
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

// Converte coordenadas de tela (client) para coordenadas do SVG (viewBox)
function toSvgCoords(svgEl, clientX, clientY) {
  const pt = svgEl.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  return pt.matrixTransform(svgEl.getScreenCTM().inverse());
}

function Battlemap({ scene, actors, selectedId, activeId, onSelectActor, onMoveActor,
                     layers, activeLayerId, activeTool, onSaveDrawing }) {
  const cell = 36;
  const w = scene.map.cols * cell;
  const h = scene.map.rows * cell;

  const svgRef = React.useRef(null);

  // Estado de arrasto: {id, ghostCol, ghostRow, startedDrag}
  const dragState = React.useRef(null);
  const [ghostPos, setGhostPos] = React.useState(null); // {col, row} durante o drag

  const isDrawing = activeTool === 'draw' && activeLayerId !== null;

  const handleTokenMouseDown = (e, actor) => {
    if (isDrawing) return; // Em modo desenho, tokens não são arrastáveis
    e.stopPropagation();
    if (!svgRef.current) return;
    const { x, y } = toSvgCoords(svgRef.current, e.clientX, e.clientY);
    const col = Math.floor(x / cell);
    const row = Math.floor(y / cell);
    dragState.current = { id: actor.id, startedDrag: false, originX: actor.x, originY: actor.y };
    setGhostPos({ col, row });
    onSelectActor(actor.id);
  };

  const handleMouseMove = (e) => {
    if (!dragState.current || !svgRef.current) return;
    const { x, y } = toSvgCoords(svgRef.current, e.clientX, e.clientY);
    const col = Math.max(0, Math.min(scene.map.cols - 1, Math.floor(x / cell)));
    const row = Math.max(0, Math.min(scene.map.rows - 1, Math.floor(y / cell)));
    dragState.current.startedDrag = true;
    setGhostPos({ col, row });
  };

  const handleMouseUp = (e) => {
    if (!dragState.current || !svgRef.current) {
      dragState.current = null;
      setGhostPos(null);
      return;
    }
    if (dragState.current.startedDrag && ghostPos) {
      onMoveActor(dragState.current.id, ghostPos.col, ghostPos.row);
    }
    dragState.current = null;
    setGhostPos(null);
  };

  // Cancelar drag se o mouse sair da janela
  React.useEffect(() => {
    const cancel = () => {
      if (dragState.current) {
        dragState.current = null;
        setGhostPos(null);
      }
    };
    window.addEventListener('mouseup', cancel);
    return () => window.removeEventListener('mouseup', cancel);
  }, []);

  const draggingId = dragState.current ? dragState.current.id : null;

  const visibleLayers = (layers || []).filter(l => l.visible && (!l.dm_only || scene.isDM));

  return (
    <div
      style={battlemapStyles.wrap}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div style={battlemapStyles.toolbar}>
        <button style={battlemapStyles.toolBtn(true)}  title="Select"><Icons.ArrowRight size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Wall"><Icons.Pencil size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Light"><Icons.Eye size={16}/></button>
        <button style={battlemapStyles.toolBtn(false)} title="Fog"><Icons.Lock size={16}/></button>
        <div style={{ width: 1, background: 'var(--ink-rule)', margin: '4px 4px' }}></div>
        <button style={battlemapStyles.toolBtn(false)} title="Ruler"><Icons.Plus size={16}/></button>
      </div>

      <svg
        ref={svgRef}
        width="100%" height="100%"
        style={{ position: 'absolute', inset: 0, cursor: isDrawing ? 'crosshair' : (draggingId ? 'grabbing' : 'default') }}
        viewBox={`0 0 ${w} ${h}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="table-grain" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#0F1115"/>
            <circle cx="1" cy="1" r="0.3" fill="#1A1A1B"/>
          </pattern>
        </defs>
        <rect width={w} height={h} fill="url(#table-grain)"/>

        {/* Camadas de mapa (base e dm) — abaixo do grid */}
        {visibleLayers.filter(l => l.type === 'base' || l.type === 'dm').map(layer => (
          layer.image_path
            ? <image key={layer.id}
                href={'/' + layer.image_path}
                x={0} y={0} width={w} height={h}
                preserveAspectRatio="xMidYMid slice"
                style={{ pointerEvents: 'none' }}/>
            : null
        ))}

        {/* Iluminação */}
        <defs>
          {scene.map.lights && scene.map.lights.map((lt, i) => (
            <radialGradient key={i} id={`light-${i}`}
              cx={lt.x * cell} cy={lt.y * cell} r={lt.r * cell}
              gradientUnits="userSpaceOnUse">
              <stop offset="0%"   stopColor="#E2B45C" stopOpacity="0.20"/>
              <stop offset="60%"  stopColor="#E2B45C" stopOpacity="0.06"/>
              <stop offset="100%" stopColor="#E2B45C" stopOpacity="0"/>
            </radialGradient>
          ))}
        </defs>
        {scene.map.lights && scene.map.lights.map((lt, i) => (
          <rect key={'lit-' + i} x={0} y={0} width={w} height={h} fill={`url(#light-${i})`}/>
        ))}

        {/* Grid */}
        <g opacity="0.5">
          {Array.from({ length: scene.map.cols }).map((_, c) =>
            Array.from({ length: scene.map.rows }).map((_, r) => (
              <rect key={`g-${c}-${r}`}
                x={c * cell + 0.5} y={r * cell + 0.5}
                width={cell - 1} height={cell - 1}
                fill="none" stroke="#2A2E35" strokeWidth="0.4" opacity="0.5"/>
            ))
          )}
        </g>

        {/* Paredes */}
        {scene.map.walls && scene.map.walls.map((wll, i) => (
          <line key={i}
            x1={wll.x1 * cell} y1={wll.y1 * cell}
            x2={wll.x2 * cell} y2={wll.y2 * cell}
            stroke="#B59866" strokeWidth="3" strokeLinecap="round" opacity="0.85"/>
        ))}

        {/* Velas */}
        {scene.map.lights && scene.map.lights.map((lt, i) => (
          <g key={'c-' + i} transform={`translate(${lt.x * cell} ${lt.y * cell})`}>
            <circle r="6" fill="#7A5A22" stroke="#B59866" strokeWidth="0.8"/>
            <ellipse cx="0" cy="-6" rx="2" ry="4" fill="#F6E4B5">
              <animate attributeName="ry" values="3.6;4.4;3.6" dur="1.6s" repeatCount="indefinite"/>
            </ellipse>
          </g>
        ))}

        {/* Camadas de desenho — acima do grid, abaixo dos tokens */}
        {visibleLayers.filter(l => l.type === 'drawing').map(layer => (
          <DrawingLayer
            key={layer.id}
            data={layer.data_json}
            active={layer.id === activeLayerId}
            tool={activeTool}
            color="#E2B45C"
            strokeWidth={2}
            svgRef={svgRef}
            cell={cell}
            onStrokeDone={(newPaths) => onSaveDrawing(layer.id, newPaths)}
          />
        ))}

        {/* Fog of war */}
        {scene.map.fog && scene.map.fog.map((f, i) => (
          <rect key={'f-' + i}
            x={f[0] * cell} y={f[1] * cell}
            width={cell} height={cell}
            fill="#0A0C10" opacity="0.92"/>
        ))}

        {/* Ghost cell: highlight onde o token vai cair */}
        {draggingId && ghostPos && (
          <rect
            x={ghostPos.col * cell + 2} y={ghostPos.row * cell + 2}
            width={cell - 4} height={cell - 4}
            rx="4"
            fill="rgba(226,180,92,0.12)"
            stroke="#E2B45C"
            strokeWidth="1"
            strokeDasharray="4 3"
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Tokens */}
        {actors.map((a) => {
          const isDragging = a.id === draggingId;
          // Se estiver sendo arrastado, mostrar na posição ghost
          const displayX = (isDragging && ghostPos) ? ghostPos.col : a.x;
          const displayY = (isDragging && ghostPos) ? ghostPos.row : a.y;
          const cx = displayX * cell + cell / 2;
          const cy = displayY * cell + cell / 2;
          const active   = a.id === activeId;
          const selected = a.id === selectedId;
          const r = cell / 2 - 4;
          const bloody = a.hp / a.hpMax < 0.25;

          return (
            <g
              key={a.id}
              style={{
                cursor: isDrawing ? 'crosshair' : (isDragging ? 'grabbing' : 'grab'),
                opacity: isDragging ? 0.75 : 1,
                transition: isDragging ? 'none' : 'opacity 80ms',
              }}
              onMouseDown={(e) => handleTokenMouseDown(e, a)}
            >
              {/* Anel de seleção */}
              {selected && !isDragging && (
                <circle cx={cx} cy={cy} r={r + 5}
                  fill="none" stroke="#E2B45C"
                  strokeWidth="1" strokeDasharray="3 2" opacity="0.8"/>
              )}
              {/* Corpo do token */}
              <circle cx={cx} cy={cy} r={r}
                fill={a.color}
                stroke={active ? '#E2B45C' : '#B59866'}
                strokeWidth={active ? 2 : 1.5}
                style={active ? { filter: 'drop-shadow(0 0 8px rgba(226,180,92,0.6))' } : {}}/>
              {/* Iniciais */}
              <text x={cx} y={cy + 4} textAnchor="middle"
                fontFamily="Inter, system-ui" fontSize="11" fontWeight="700" fill="#EFE3CA"
                style={{ pointerEvents: 'none' }}>
                {a.token}
              </text>
              {/* Barra de HP */}
              <rect x={cx - 12} y={cy + r + 2} width="24" height="4" rx="1"
                fill="#0F1115" stroke="#2A2F38" strokeWidth="0.5"/>
              <rect x={cx - 11.5} y={cy + r + 2.5}
                width={Math.max(0, 23 * (a.hp / a.hpMax))} height="3" rx="0.5"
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
        <button style={battlemapStyles.zoomBtn} title="Fit">&#x229F;</button>
        <button style={battlemapStyles.zoomBtn} title="Zoom in">+</button>
      </div>
    </div>
  );
}

window.Battlemap = Battlemap;
