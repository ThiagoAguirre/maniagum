<?php
/**
 * @var \App\View\AppView $this
 */
$this->assign('title', 'Entrar');
?>
<style>
.auth-container {
    max-width: 400px;
    margin: 4rem auto;
    padding: 2rem;
}
.auth-container h2 { text-align: center; margin-bottom: 2rem; }
.auth-divider {
    text-align: center;
    color: #aaa;
    margin: 1.5rem 0;
    font-size: 0.9rem;
}
.social-buttons {
    display: flex;
    gap: 1rem;
}
.social-buttons .button { flex: 1; text-align: center; }
.btn-google { background-color: #4285F4; color: #fff; border: none; }
.btn-google:hover { background-color: #3367d6; color: #fff; }
.btn-github { background-color: #24292e; color: #fff; border: none; }
.btn-github:hover { background-color: #111; color: #fff; }
.auth-footer { text-align: center; margin-top: 1.5rem; font-size: 0.9rem; }
</style>

<div class="auth-container">
    <h2>Entrar</h2>

    <?= $this->Flash->render() ?>

    <?= $this->Form->create(null, ['url' => ['controller' => 'Users', 'action' => 'login']]) ?>
        <?= $this->Form->control('email', [
            'label' => 'E-mail',
            'type' => 'email',
            'required' => true,
            'placeholder' => 'seu@email.com',
        ]) ?>
        <?= $this->Form->control('password', [
            'label' => 'Senha',
            'type' => 'password',
            'required' => true,
            'placeholder' => '••••••••',
        ]) ?>
        <?= $this->Form->button('Entrar', ['class' => 'button', 'style' => 'width:100%']) ?>
    <?= $this->Form->end() ?>

    <div class="auth-divider">— ou entre com —</div>

    <div class="social-buttons">
        <?= $this->Html->link('Google', '/auth/google', ['class' => 'button btn-google']) ?>
        <?= $this->Html->link('GitHub', '/auth/github', ['class' => 'button btn-github']) ?>
    </div>

    <div class="auth-footer">
        Não tem conta? <?= $this->Html->link('Cadastre-se', ['controller' => 'Users', 'action' => 'register']) ?>
    </div>
</div>
