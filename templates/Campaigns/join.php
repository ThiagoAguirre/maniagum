<?php
/**
 * @var \App\View\AppView $this
 */
$this->assign('title', 'Entrar com código');
?>
<div class="auth-wrap">
    <div class="auth-card">
        <h1 class="auth-title">Entrar na campanha</h1>
        <p style="text-align:center;color:var(--ink-300);font:var(--t-small);margin-bottom:var(--space-5);">
            Peça o código de convite ao mestre da campanha.
        </p>

        <?= $this->Flash->render() ?>

        <?= $this->Form->create(null, ['url' => ['action' => 'join']]) ?>
            <div class="field">
                <label class="lab" for="invite_code">Código de convite</label>
                <?= $this->Form->control('invite_code', [
                    'label'       => false,
                    'id'          => 'invite_code',
                    'class'       => 'input',
                    'placeholder' => 'Ex: AB3K7M',
                    'maxlength'   => 12,
                    'style'       => 'font:var(--t-mono);text-transform:uppercase;letter-spacing:0.12em;',
                ]) ?>
            </div>

            <?= $this->Form->button('Entrar', ['class' => 'btn btn-primary btn-full']) ?>
        <?= $this->Form->end() ?>

        <div class="auth-footer">
            <?= $this->Html->link('← Voltar às campanhas', ['action' => 'index']) ?>
        </div>
    </div>
</div>
