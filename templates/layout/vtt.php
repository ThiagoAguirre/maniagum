<?php
/**
 * VTT full-screen layout — no nav, no padding, 100vh.
 * @var \App\View\AppView $this
 */
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <?= $this->Html->charset() ?>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Maniagum — <?= $this->fetch('title') ?></title>
    <link rel="icon" href="<?= h($this->Url->assetUrl('favicon.ico')) ?>">
    <?= $this->Html->css('maniagum') ?>
    <style>
        html, body { height: 100%; margin: 0; overflow: hidden; }
        #root { height: 100vh; min-width: 1280px; min-height: 720px; }
    </style>
    <?= $this->fetch('meta') ?>
    <?= $this->fetch('css') ?>
</head>
<body>
    <div id="root"></div>

    <?= $this->fetch('session_data') ?>

    <script
        src="https://unpkg.com/react@18.3.1/umd/react.development.js"
        integrity="sha384-hD6/rw4ppMLGNu3tX5cjIb+uRZ7UkRJ6BPkLpg4hAu/6onKUg4lLsHAs9EBPT82L"
        crossorigin="anonymous"></script>
    <script
        src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js"
        integrity="sha384-u6aeetuaXnQ38mYT8rp6sbXaQe3NL9t+IBXmnYxwkUI2Hw4bsp2Wvmx4yRQF1uAm"
        crossorigin="anonymous"></script>
    <script
        src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js"
        integrity="sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y"
        crossorigin="anonymous"></script>

    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/icons.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/TopBar.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/InitiativeTracker.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/DrawingTools.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/Battlemap.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/ChatRail.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/DiceTray.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/StatBlock.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/LayerPanel.jsx')) ?>"></script>
    <script type="text/babel" src="<?= h($this->Url->assetUrl('js/vtt/app.jsx')) ?>"></script>
</body>
</html>
