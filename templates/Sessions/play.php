<?php
/**
 * @var \App\View\AppView $this
 * @var \App\Model\Entity\Campaign $campaign
 * @var array $sessionData
 */
$this->assign('title', h($campaign->name));
$csrfToken = $this->request->getAttribute('csrfToken') ?? '';
$this->assign('session_data',
    '<script>window.MGData = ' . json_encode($sessionData, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP | JSON_UNESCAPED_UNICODE) . ';' .
    'window._csrfToken = ' . json_encode($csrfToken) . ';</script>'
);
?>
