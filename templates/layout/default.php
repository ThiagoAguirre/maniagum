<?php
/**
 * @var \App\View\AppView $this
 */
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <?= $this->Html->charset() ?>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Maniagum — <?= $this->fetch('title') ?></title>
    <?= $this->Html->meta('icon') ?>
    <?= $this->Html->css(['maniagum', 'maniagum-app']) ?>
    <?= $this->fetch('meta') ?>
    <?= $this->fetch('css') ?>
    <?= $this->fetch('script') ?>
</head>
<body>
    <header class="top-bar">
        <a href="<?= $this->Url->build('/') ?>" class="top-bar-logo">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 96" width="420" height="96" role="img" aria-label="Maniagum" style="height:34px;width:auto;">
              <defs>
                <radialGradient id="tb-bg" cx="50%" cy="40%" r="65%">
                  <stop offset="0%" stop-color="#1F242C"/>
                  <stop offset="100%" stop-color="#0F1115"/>
                </radialGradient>
                <linearGradient id="tb-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#F6E4B5"/>
                  <stop offset="100%" stop-color="#7A5A22"/>
                </linearGradient>
              </defs>
              <g transform="translate(48 48)">
                <circle cx="0" cy="0" r="42" fill="url(#tb-bg)" stroke="url(#tb-bevel)" stroke-width="1.5"/>
                <polygon points="0,-27 23,-13 23,13 0,27 -23,13 -23,-13" fill="#0F1115" stroke="#E2B45C" stroke-width="1.3"/>
                <polygon points="0,-27 23,-13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
                <polygon points="0,-27 -23,-13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
                <polygon points="23,-13 23,13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
                <polygon points="-23,-13 -23,13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
                <polygon points="0,27 23,13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
                <polygon points="0,27 -23,13 0,0" fill="none" stroke="#B59866" stroke-width="0.6"/>
              </g>
              <text x="108" y="56" font-family="Cinzel, Georgia, serif" font-size="34" font-weight="600" fill="#F6E4B5" letter-spacing="2.2">MANIAGUM</text>
              <text x="110" y="76" font-family="Inter, system-ui, sans-serif" font-size="10" font-weight="500" fill="#8A8472" letter-spacing="2.4">A · VIRTUAL · TABLETOP</text>
            </svg>
        </a>
        <nav class="top-bar-nav">
            <?php if ($this->request->getAttribute('identity')): ?>
                <?= $this->Html->link('Campanhas', ['controller' => 'Campaigns', 'action' => 'index']) ?>
                <?= $this->Html->link('Sair', ['controller' => 'Users', 'action' => 'logout']) ?>
            <?php else: ?>
                <?= $this->Html->link('Entrar', ['controller' => 'Users', 'action' => 'login']) ?>
                <?= $this->Html->link('Criar conta', ['controller' => 'Users', 'action' => 'register']) ?>
            <?php endif; ?>
        </nav>
    </header>
    <main>
        <?= $this->Flash->render() ?>
        <?= $this->fetch('content') ?>
    </main>
</body>
</html>
