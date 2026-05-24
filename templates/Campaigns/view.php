<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\Campaign $campaign
 * @var bool $isOwner
 * @var string $userId
 */
$this->assign('title', $campaign->name);
?>
<div class="main-content">
    <div class="campaign-view-header">
        <div>
            <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-2);">
                <?= $this->Html->link('← Campanhas', ['action' => 'index'], ['class' => 'btn btn-ghost btn-sm']) ?>
                <span class="status-badge status-<?= h($campaign->status) ?>"><?= h($campaign->status) ?></span>
            </div>
            <h1 class="campaign-view-title"><?= h($campaign->name) ?></h1>
            <p class="campaign-view-system"><?= h($campaign->system) ?></p>
        </div>
        <div style="display:flex;gap:var(--space-3);align-items:flex-start;">
            <?php if ($isOwner): ?>
                <?= $this->Html->link('Editar', ['action' => 'edit', $campaign->id], ['class' => 'btn btn-secondary']) ?>
            <?php endif; ?>
            <?= $this->Html->link('Entrar na sessão', ['controller' => 'Sessions', 'action' => 'play', $campaign->id], ['class' => 'btn btn-primary']) ?>
        </div>
    </div>

    <div class="campaign-view-body">
        <?php if (!empty($campaign->description)): ?>
            <div class="read-aloud" style="margin-bottom:var(--space-5);">
                <?= nl2br(h($campaign->description)) ?>
            </div>
        <?php endif; ?>

        <div class="campaign-view-grid">
            <!-- Participantes -->
            <div class="panel-sleeve">
                <h4 class="panel-title">Participantes</h4>
                <?php if (!empty($campaign->campaign_participants)): ?>
                    <ul class="participants-list">
                        <?php foreach ($campaign->campaign_participants as $p): ?>
                            <li class="participant-row">
                                <div class="participant-avatar"><?= mb_strtoupper(mb_substr($p->user->name ?? $p->user->email, 0, 1)) ?></div>
                                <div class="participant-info">
                                    <span class="participant-name"><?= h($p->user->name ?? $p->user->email) ?></span>
                                    <span class="participant-role"><?= h($p->role) ?></span>
                                </div>
                            </li>
                        <?php endforeach; ?>
                    </ul>
                <?php else: ?>
                    <p style="color:var(--ink-400);font:var(--t-small);">Nenhum participante ainda.</p>
                <?php endif; ?>
            </div>

            <!-- Convite -->
            <?php if ($isOwner): ?>
            <div class="panel-sleeve">
                <h4 class="panel-title">Código de convite</h4>
                <p style="color:var(--ink-300);font:var(--t-small);margin-bottom:var(--space-3);">
                    Compartilhe este código para convidar jogadores.
                </p>
                <div style="display:flex;align-items:center;gap:var(--space-3);">
                    <code class="invite-code" id="invite-code"><?= h($campaign->invite_code) ?></code>
                    <button class="btn btn-ghost btn-sm" onclick="copyInviteCode()" id="copy-btn">Copiar</button>
                </div>
            </div>
            <?php endif; ?>
        </div>

        <!-- Zona de perigo -->
        <?php if ($isOwner): ?>
        <div class="danger-zone">
            <h4 class="panel-title" style="color:var(--vermillion-100);">Zona de perigo</h4>
            <?= $this->Form->postLink(
                'Deletar campanha',
                ['action' => 'delete', $campaign->id],
                [
                    'class'   => 'btn btn-danger',
                    'confirm' => 'Deletar "' . h($campaign->name) . '"? Esta ação não pode ser desfeita.',
                ]
            ) ?>
        </div>
        <?php endif; ?>
    </div>
</div>

<script>
function copyInviteCode() {
    var code = document.getElementById('invite-code').textContent.trim();
    navigator.clipboard.writeText(code).then(function() {
        var btn = document.getElementById('copy-btn');
        btn.textContent = 'Copiado';
        setTimeout(function() { btn.textContent = 'Copiar'; }, 2000);
    });
}
</script>

