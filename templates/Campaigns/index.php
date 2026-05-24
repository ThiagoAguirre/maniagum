<?php
/**
 * @var \App\View\AppView $this
 * @var iterable<\App\Model\Entity\Campaign> $campaigns
 */
$this->assign('title', 'Campanhas');
?>
<div class="main-content">
    <div class="dashboard-header">
        <h2 class="dashboard-title">Minhas campanhas</h2>
        <div style="display:flex;gap:var(--space-3);">
            <?= $this->Html->link('Entrar com código', ['action' => 'join'], ['class' => 'btn btn-secondary']) ?>
            <?= $this->Html->link('Nova campanha', ['action' => 'add'], ['class' => 'btn btn-primary']) ?>
        </div>
    </div>

    <?php if ($campaigns->isEmpty()): ?>
        <div class="empty-state">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="64" height="64" aria-hidden="true" style="opacity:0.15;">
              <circle cx="48" cy="48" r="46" fill="none" stroke="#2A2F38" stroke-width="2"/>
              <g transform="translate(48 48)">
                <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="none" stroke="#555160" stroke-width="1.5"/>
              </g>
            </svg>
            <p class="empty-state-text">Nenhuma campanha nesta mesa ainda.</p>
            <p class="empty-state-hint">Crie sua primeira campanha ou entre com um código de convite.</p>
            <div style="display:flex;gap:var(--space-3);margin-top:var(--space-2);">
                <?= $this->Html->link('Nova campanha', ['action' => 'add'], ['class' => 'btn btn-primary']) ?>
                <?= $this->Html->link('Entrar com código', ['action' => 'join'], ['class' => 'btn btn-secondary']) ?>
            </div>
        </div>
    <?php else: ?>
        <div class="campaign-grid">
            <?php foreach ($campaigns as $campaign): ?>
                <a href="<?= $this->Url->build(['action' => 'view', $campaign->id]) ?>" class="campaign-card">
                    <div class="campaign-card-header">
                        <span class="status-badge status-<?= h($campaign->status) ?>"><?= h($campaign->status) ?></span>
                    </div>
                    <h3 class="campaign-card-name"><?= h($campaign->name) ?></h3>
                    <p class="campaign-card-system"><?= h($campaign->system) ?></p>
                    <?php if (!empty($campaign->description)): ?>
                        <p class="campaign-card-desc"><?= h(mb_strimwidth($campaign->description, 0, 80, '…')) ?></p>
                    <?php endif; ?>
                    <div class="campaign-card-footer">
                        <span class="campaign-card-meta">
                            <?= count($campaign->campaign_participants) ?>
                            <?= count($campaign->campaign_participants) === 1 ? 'jogador' : 'jogadores' ?>
                        </span>
                    </div>
                </a>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

