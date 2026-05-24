<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\Campaign $campaign
 * @var array $gameSystems
 * @var array $statuses
 */
$this->assign('title', 'Nova campanha');
?>
<div class="form-wrap">
    <div class="form-card">
        <div style="display:flex;align-items:center;gap:var(--space-3);margin-bottom:var(--space-5);">
            <?= $this->Html->link('← Campanhas', ['action' => 'index'], ['class' => 'btn btn-ghost btn-sm']) ?>
        </div>

        <h1 class="auth-title" style="text-align:left;margin-bottom:var(--space-5);">Nova campanha</h1>

        <?= $this->Form->create($campaign, ['class' => 'campaign-form']) ?>

            <div class="field">
                <label class="lab" for="name">Nome da campanha</label>
                <?= $this->Form->control('name', [
                    'label'       => false,
                    'id'          => 'name',
                    'class'       => 'input',
                    'placeholder' => 'Ex: A Maldição de Strahd',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="system">Sistema de jogo</label>
                <?= $this->Form->select('system', $gameSystems, [
                    'id'    => 'system',
                    'class' => 'input',
                    'value' => $campaign->system ?? 'D&D 5e',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="description">Descrição <span style="color:var(--ink-400);font-weight:400;">(opcional)</span></label>
                <?= $this->Form->textarea('description', [
                    'label'       => false,
                    'id'          => 'description',
                    'class'       => 'input',
                    'rows'        => 4,
                    'placeholder' => 'Breve descrição da campanha para os jogadores…',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="status">Status</label>
                <?= $this->Form->select('status', array_combine($statuses, $statuses), [
                    'id'    => 'status',
                    'class' => 'input',
                    'value' => 'draft',
                ]) ?>
            </div>

            <div style="display:flex;gap:var(--space-3);margin-top:var(--space-5);">
                <?= $this->Form->button('Criar campanha', ['class' => 'btn btn-primary']) ?>
                <?= $this->Html->link('Cancelar', ['action' => 'index'], ['class' => 'btn btn-ghost']) ?>
            </div>

        <?= $this->Form->end() ?>
    </div>
</div>

