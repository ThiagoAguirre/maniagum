<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\Campaign $campaign
 * @var array $gameSystems
 * @var array $statuses
 */
$this->assign('title', 'Editar campanha');
?>
<div class="form-wrap">
    <div class="form-card">
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-5);">
            <?= $this->Html->link('← Campanha', ['action' => 'view', $campaign->id], ['class' => 'btn btn-ghost btn-sm']) ?>
        </div>

        <h1 class="auth-title" style="text-align:left;margin-bottom:var(--space-5);">Editar campanha</h1>

        <?= $this->Form->create($campaign, [
            'url'   => ['action' => 'edit', $campaign->id],
            'class' => 'campaign-form',
        ]) ?>

            <div class="field">
                <label class="lab" for="name">Nome da campanha</label>
                <?= $this->Form->control('name', [
                    'label' => false,
                    'id'    => 'name',
                    'class' => 'input',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="system">Sistema de jogo</label>
                <?= $this->Form->select('system', $gameSystems, [
                    'id'    => 'system',
                    'class' => 'input',
                    'value' => $campaign->system,
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="description">Descrição</label>
                <?= $this->Form->textarea('description', [
                    'label' => false,
                    'id'    => 'description',
                    'class' => 'input',
                    'rows'  => 4,
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="status">Status</label>
                <?= $this->Form->select('status', array_combine($statuses, $statuses), [
                    'id'    => 'status',
                    'class' => 'input',
                    'value' => $campaign->status,
                ]) ?>
            </div>

            <div style="display:flex;gap:var(--space-3);margin-top:var(--space-5);">
                <?= $this->Form->button('Salvar', ['class' => 'btn btn-primary']) ?>
                <?= $this->Html->link('Cancelar', ['action' => 'view', $campaign->id], ['class' => 'btn btn-ghost']) ?>
            </div>

        <?= $this->Form->end() ?>
    </div>
</div>

