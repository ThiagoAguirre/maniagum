/* eslint-disable */
function LayerPanel({ campaignId, apiBase = '', layers, setLayers, activeLayerId, setActiveLayerId, activeTool, setActiveTool }) {
  const apiUrl = (path) => `${apiBase.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
  const [showForm, setShowForm] = React.useState(false);
  const [formName, setFormName] = React.useState('');
  const [formType, setFormType] = React.useState('base');
  const [formDmOnly, setFormDmOnly] = React.useState(false);
  const [formFile, setFormFile] = React.useState(null);
  const [saving, setSaving] = React.useState(false);

  const panelStyle = {
    width: 200,
    background: 'var(--bg-tray)',
    borderRight: '1px solid var(--ink-rule)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 0,
    overflow: 'hidden',
  };
  const headerStyle = {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '8px 10px',
    borderBottom: '1px solid var(--ink-rule)',
    flexShrink: 0,
  };
  const titleStyle = {
    font: '600 10px/1 var(--font-mono)', letterSpacing: '0.12em',
    textTransform: 'uppercase', color: 'var(--candle-50)',
  };
  const listStyle = {
    flex: 1, overflowY: 'auto', padding: '4px 0',
  };
  const rowStyle = (active) => ({
    display: 'flex', alignItems: 'center', gap: 4,
    padding: '5px 8px',
    background: active ? 'var(--bg-sleeve)' : 'transparent',
    cursor: 'pointer',
    userSelect: 'none',
  });
  const iconBtnStyle = {
    background: 'none', border: 'none', cursor: 'pointer',
    color: 'var(--ink-300)', padding: 2, lineHeight: 1,
    fontSize: 13,
  };
  const layerNameStyle = (active) => ({
    flex: 1, font: '13px/1 var(--font-sans)',
    color: active ? 'var(--fg-1)' : 'var(--ink-200)',
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  });
  const typeIconStyle = { font: '10px var(--font-mono)', color: 'var(--ink-400)', flexShrink: 0 };
  const formAreaStyle = {
    borderTop: '1px solid var(--ink-rule)', padding: '8px 10px',
    display: 'flex', flexDirection: 'column', gap: 6, flexShrink: 0,
    background: 'var(--bg-sleeve)',
  };
  const labelStyle = { font: '11px/1 var(--font-mono)', color: 'var(--ink-300)', letterSpacing: '0.08em' };
  const inputStyle = {
    width: '100%', boxSizing: 'border-box',
    background: 'var(--bg-tray)', border: '1px solid var(--ink-rule)',
    borderRadius: 'var(--r-1)', color: 'var(--fg-1)',
    font: '12px var(--font-sans)', padding: '4px 6px',
  };
  const addBtnStyle = {
    background: 'none', border: 'none', cursor: 'pointer',
    color: 'var(--candle-100)', font: '700 18px/1 var(--font-mono)',
    padding: '0 2px',
  };

  const typeIcon = (type) => {
    if (type === 'base') return '░';
    if (type === 'dm') return '🔒';
    if (type === 'drawing') return '✏';
    return '?';
  };

  const toggleVisible = async (layer, e) => {
    e.stopPropagation();
    const updated = { visible: !layer.visible };
    const res = await fetch(apiUrl(`/api/layers/${layer.id}`), {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': window._csrfToken },
      body: JSON.stringify(updated),
    });
    if (res.ok) {
      const data = await res.json();
      setLayers(prev => prev.map(l => l.id === layer.id ? data.layer : l));
    }
  };

  const deleteLayer = async (layer, e) => {
    e.stopPropagation();
    if (!confirm(`Deletar camada "${layer.name}"?`)) return;
    const res = await fetch(apiUrl(`/api/layers/${layer.id}`), {
      method: 'DELETE',
      headers: { 'X-CSRF-Token': window._csrfToken },
    });
    if (res.ok) {
      setLayers(prev => prev.filter(l => l.id !== layer.id));
      if (activeLayerId === layer.id) setActiveLayerId(null);
    }
  };

  const selectLayer = (layer) => {
    if (layer.type === 'drawing') {
      setActiveLayerId(layer.id);
      setActiveTool('draw');
    } else {
      setActiveLayerId(layer.id);
    }
  };

  const createLayer = async (e) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSaving(true);

    const fd = new FormData();
    fd.append('name', formName.trim());
    fd.append('type', formType);
    fd.append('dm_only', formDmOnly ? '1' : '0');
    fd.append('visible', '1');
    if (formFile) fd.append('image', formFile);

    const res = await fetch(apiUrl(`/api/campaigns/${campaignId}/layers`), {
      method: 'POST',
      headers: { 'X-CSRF-Token': window._csrfToken },
      body: fd,
    });

    if (res.ok) {
      const data = await res.json();
      setLayers(prev => [...prev, data.layer]);
      setFormName('');
      setFormType('base');
      setFormDmOnly(false);
      setFormFile(null);
      setShowForm(false);
    }
    setSaving(false);
  };

  return (
    <div style={panelStyle}>
      <div style={headerStyle}>
        <span style={titleStyle}>Camadas</span>
        <button style={addBtnStyle} title="Nova camada" onClick={() => setShowForm(f => !f)}>+</button>
      </div>

      <div style={listStyle}>
        {layers.length === 0 && (
          <div style={{ padding: '12px 10px', font: '12px var(--font-sans)', color: 'var(--ink-400)' }}>
            Sem camadas.
          </div>
        )}
        {layers.map(layer => {
          const isActive = layer.id === activeLayerId;
          return (
            <div key={layer.id} style={rowStyle(isActive)} onClick={() => selectLayer(layer)}>
              <button
                style={{ ...iconBtnStyle, color: layer.visible ? 'var(--candle-100)' : 'var(--ink-500)' }}
                title={layer.visible ? 'Ocultar' : 'Mostrar'}
                onClick={(e) => toggleVisible(layer, e)}
              >
                {layer.visible ? '👁' : '◌'}
              </button>
              <span style={typeIconStyle}>{typeIcon(layer.type)}</span>
              <span style={layerNameStyle(isActive)}>{layer.name}</span>
              <button
                style={{ ...iconBtnStyle, color: 'var(--vermillion-300)' }}
                title="Deletar camada"
                onClick={(e) => deleteLayer(layer, e)}
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>

      {/* Toolbar de desenho — aparece quando camada drawing está ativa */}
      {activeLayerId && layers.find(l => l.id === activeLayerId)?.type === 'drawing' && (
        <div style={{ padding: '6px 8px', borderTop: '1px solid var(--ink-rule)', display: 'flex', gap: 4, flexShrink: 0 }}>
          <button
            style={{
              flex: 1, padding: '4px 0', font: '11px var(--font-mono)', cursor: 'pointer',
              background: activeTool === 'draw' ? 'var(--candle-300)' : 'var(--bg-tray)',
              color: activeTool === 'draw' ? '#0F1115' : 'var(--ink-200)',
              border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-1)',
            }}
            onClick={() => setActiveTool('draw')}
          >✏ Lápis</button>
          <button
            style={{
              flex: 1, padding: '4px 0', font: '11px var(--font-mono)', cursor: 'pointer',
              background: activeTool === 'erase' ? 'var(--candle-300)' : 'var(--bg-tray)',
              color: activeTool === 'erase' ? '#0F1115' : 'var(--ink-200)',
              border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-1)',
            }}
            onClick={() => setActiveTool('erase')}
          >◻ Apagar</button>
          <button
            style={{
              flex: 1, padding: '4px 0', font: '11px var(--font-mono)', cursor: 'pointer',
              background: activeTool === 'select' ? 'var(--candle-300)' : 'var(--bg-tray)',
              color: activeTool === 'select' ? '#0F1115' : 'var(--ink-200)',
              border: '1px solid var(--ink-rule)', borderRadius: 'var(--r-1)',
            }}
            onClick={() => setActiveTool('select')}
          >↖ Mover</button>
        </div>
      )}

      {/* Formulário de nova camada */}
      {showForm && (
        <form style={formAreaStyle} onSubmit={createLayer}>
          <div style={labelStyle}>Nome</div>
          <input
            style={inputStyle}
            value={formName}
            onChange={e => setFormName(e.target.value)}
            placeholder="Ex: Mapa base"
            required
          />
          <div style={labelStyle}>Tipo</div>
          <select style={inputStyle} value={formType} onChange={e => setFormType(e.target.value)}>
            <option value="base">Base</option>
            <option value="dm">DM</option>
            <option value="drawing">Desenho</option>
          </select>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, font: '12px var(--font-sans)', color: 'var(--ink-300)', cursor: 'pointer' }}>
            <input type="checkbox" checked={formDmOnly} onChange={e => setFormDmOnly(e.target.checked)}/>
            Apenas DM
          </label>
          {(formType === 'base' || formType === 'dm') && (
            <>
              <div style={labelStyle}>Imagem (PNG/JPG)</div>
              <input
                style={{ ...inputStyle, padding: '3px 4px' }}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={e => setFormFile(e.target.files[0] || null)}
              />
            </>
          )}
          <button
            type="submit"
            disabled={saving}
            style={{
              background: 'var(--candle-300)', color: '#0F1115',
              border: 'none', borderRadius: 'var(--r-1)',
              font: '600 12px var(--font-sans)', padding: '5px 0',
              cursor: saving ? 'wait' : 'pointer',
            }}
          >
            {saving ? 'Criando...' : 'Criar camada'}
          </button>
        </form>
      )}
    </div>
  );
}

window.LayerPanel = LayerPanel;

