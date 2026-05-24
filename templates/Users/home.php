<?php
/**
 * @var \App\View\AppView $this
 * @var array $user
 */
$this->assign('title', 'Campanhas');
?>
<div class="main-content">
    <div class="dashboard-header">
        <h2 class="dashboard-title">Minhas campanhas</h2>
        <a href="#" class="btn btn-primary">Nova campanha</a>
    </div>

    <div class="empty-state">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="64" height="64" aria-hidden="true" style="opacity:0.18;">
          <defs>
            <radialGradient id="es-bg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stop-color="#1F242C"/>
              <stop offset="100%" stop-color="#0F1115"/>
            </radialGradient>
          </defs>
          <circle cx="48" cy="48" r="46" fill="url(#es-bg)" stroke="#2A2F38" stroke-width="2"/>
          <g transform="translate(48 48)">
            <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="none" stroke="#555160" stroke-width="1.5"/>
          </g>
        </svg>
        <p class="empty-state-text">Nenhuma campanha nesta mesa ainda.</p>
        <p class="empty-state-hint">Crie sua primeira campanha para começar a jogar.</p>
        <a href="#" class="btn btn-secondary">Nova campanha</a>
    </div>
</div>
