<?php
/**
 * @var \App\View\AppView $this
 */
$this->assign('title', 'Bem-vindo');
?>
<style>
.home-hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 70vh;
    text-align: center;
    padding: 2rem;
}
.home-hero h1 {
    font-size: 3rem;
    margin-bottom: 0.5rem;
}
.home-hero p {
    font-size: 1.2rem;
    color: #666;
    margin-bottom: 2.5rem;
}
.auth-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
    margin-bottom: 1.5rem;
}
.auth-buttons .button {
    min-width: 140px;
}
.divider {
    color: #aaa;
    margin: 0.5rem 0 1.5rem;
    font-size: 0.9rem;
}
.social-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    justify-content: center;
}
.btn-google {
    background-color: #4285F4;
    color: #fff;
    border: none;
}
.btn-google:hover { background-color: #3367d6; color: #fff; }
.btn-github {
    background-color: #24292e;
    color: #fff;
    border: none;
}
.btn-github:hover { background-color: #111; color: #fff; }
</style>

<div class="home-hero">
    <h1>Maniagum</h1>
    <p>Sua plataforma começa aqui.</p>

    <div class="auth-buttons">
        <?= $this->Html->link('Entrar', ['controller' => 'Users', 'action' => 'login'], ['class' => 'button']) ?>
        <?= $this->Html->link('Cadastrar', ['controller' => 'Users', 'action' => 'register'], ['class' => 'button button-outline']) ?>
    </div>

    <div class="divider">— ou entre com —</div>

    <div class="social-buttons">
        <?= $this->Html->link('Google', '/auth/google', ['class' => 'button btn-google']) ?>
        <?= $this->Html->link('GitHub', '/auth/github', ['class' => 'button btn-github']) ?>
    </div>
</div>
