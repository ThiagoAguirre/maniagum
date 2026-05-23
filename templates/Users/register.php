<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\User $user
 */
$this->assign('title', 'Cadastrar');
?>
<style>
.auth-container {
    max-width: 400px;
    margin: 4rem auto;
    padding: 2rem;
}
.auth-container h2 { text-align: center; margin-bottom: 2rem; }
.auth-footer { text-align: center; margin-top: 1.5rem; font-size: 0.9rem; }
</style>

<div class="auth-container">
    <h2>Criar Conta</h2>

    <?= $this->Flash->render() ?>

    <?= $this->Form->create($user, ['url' => ['controller' => 'Users', 'action' => 'register']]) ?>
        <?= $this->Form->control('name', [
            'label' => 'Nome',
            'required' => false,
            'placeholder' => 'Seu nome',
        ]) ?>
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
            'placeholder' => 'Mínimo 8 caracteres',
        ]) ?>
        <?= $this->Form->button('Criar Conta', ['class' => 'button', 'style' => 'width:100%']) ?>
    <?= $this->Form->end() ?>

    <div class="auth-footer">
        Já tem conta? <?= $this->Html->link('Entrar', ['controller' => 'Users', 'action' => 'login']) ?>
    </div>
</div>
