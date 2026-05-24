<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\User $user
 */
$this->assign('title', 'Criar conta');
?>
<div class="auth-wrap">
    <div class="auth-card">
        <div class="auth-mark">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96" role="img" aria-label="Maniagum" style="height:48px;width:48px;">
              <defs>
                <radialGradient id="rm-bg" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stop-color="#1F242C"/>
                  <stop offset="100%" stop-color="#0F1115"/>
                </radialGradient>
                <linearGradient id="rm-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#F6E4B5"/>
                  <stop offset="100%" stop-color="#7A5A22"/>
                </linearGradient>
              </defs>
              <circle cx="48" cy="48" r="46" fill="url(#rm-bg)" stroke="url(#rm-bevel)" stroke-width="2"/>
              <g transform="translate(48 48)">
                <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="#0F1115" stroke="#E2B45C" stroke-width="1.5"/>
                <polygon points="0,-30 26,-15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <polygon points="0,-30 -26,-15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <polygon points="26,-15 26,15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <polygon points="-26,-15 -26,15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <polygon points="0,30 26,15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <polygon points="0,30 -26,15 0,0" fill="none" stroke="#B59866" stroke-width="0.75"/>
                <text x="0" y="6" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="14" font-weight="700" fill="#E2B45C" letter-spacing="0.06em">XX</text>
              </g>
            </svg>
        </div>

        <h1 class="auth-title">Criar conta</h1>

        <?= $this->Flash->render() ?>

        <?= $this->Form->create($user, [
            'url'   => ['controller' => 'Users', 'action' => 'register'],
            'class' => 'auth-form',
        ]) ?>

            <div class="field">
                <label class="lab" for="name">Nome</label>
                <?= $this->Form->control('name', [
                    'label'       => false,
                    'required'    => false,
                    'placeholder' => 'Seu nome',
                    'id'          => 'name',
                    'class'       => 'input',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="email">E-mail</label>
                <?= $this->Form->control('email', [
                    'label'       => false,
                    'type'        => 'email',
                    'required'    => true,
                    'placeholder' => 'seu@email.com',
                    'id'          => 'email',
                    'class'       => 'input',
                ]) ?>
            </div>

            <div class="field">
                <label class="lab" for="password">Senha</label>
                <?= $this->Form->control('password', [
                    'label'       => false,
                    'type'        => 'password',
                    'required'    => true,
                    'placeholder' => 'Mínimo 8 caracteres',
                    'id'          => 'password',
                    'class'       => 'input',
                ]) ?>
            </div>

            <?= $this->Form->button('Criar conta', [
                'class' => 'btn btn-primary btn-full',
                'type'  => 'submit',
            ]) ?>

        <?= $this->Form->end() ?>

        <div class="auth-footer">
            Já tem conta? <?= $this->Html->link('Entrar', ['controller' => 'Users', 'action' => 'login']) ?>
        </div>
    </div>
</div>
