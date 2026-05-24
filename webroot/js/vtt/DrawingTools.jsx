/* eslint-disable */

// DrawingLayer — componente SVG inline para renderizar e capturar traços
function DrawingLayer({ data, active, tool, color, strokeWidth, onStrokeDone, svgRef, cell }) {
  const drawingRef = React.useRef(false);
  const currentPath = React.useRef([]);

  const paths = (data && data.paths) ? data.paths : [];

  const handleMouseDown = (e) => {
    if (!active || tool !== 'draw') return;
    e.stopPropagation();
    if (!svgRef.current) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const { x, y } = pt.matrixTransform(svgRef.current.getScreenCTM().inverse());
    drawingRef.current = true;
    currentPath.current = [{ x, y }];
  };

  const handleMouseMove = (e) => {
    if (!drawingRef.current || !active || tool !== 'draw') return;
    if (!svgRef.current) return;
    const pt = svgRef.current.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const { x, y } = pt.matrixTransform(svgRef.current.getScreenCTM().inverse());
    currentPath.current = [...currentPath.current, { x, y }];
    // Re-render ao mover forçamos update via estado no pai (onStrokeDone não chamado ainda)
    // Aqui usamos um truque: dispatch forçado
    e.target.dispatchEvent(new CustomEvent('drawing-update', { bubbles: true, detail: { path: currentPath.current } }));
  };

  const handleMouseUp = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    if (currentPath.current.length < 2) {
      currentPath.current = [];
      return;
    }
    // Erase: se tool === 'erase', não faz sentido aqui — ignorado no DrawingLayer
    const newPaths = [...paths, { points: currentPath.current, color: color || '#E2B45C', width: strokeWidth || 2 }];
    currentPath.current = [];
    onStrokeDone(newPaths);
  };

  const pointsStr = (pts) => pts.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <g
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{ cursor: active && tool === 'draw' ? 'crosshair' : 'inherit' }}
    >
      {/* Área transparente para capturar eventos em toda a superfície do mapa */}
      {active && tool === 'draw' && (
        <rect
          x={0} y={0}
          width={cell * 24} height={cell * 16}
          fill="transparent"
          style={{ pointerEvents: 'all' }}
        />
      )}
      {paths.map((path, i) => (
        <polyline
          key={i}
          points={pointsStr(path.points)}
          fill="none"
          stroke={path.color || '#E2B45C'}
          strokeWidth={path.width || 2}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
          style={{ pointerEvents: 'none' }}
        />
      ))}
    </g>
  );
}

window.DrawingLayer = DrawingLayer;
