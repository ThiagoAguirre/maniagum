<?php
declare(strict_types=1);

namespace App\Controller;

use Cake\Http\Response;

class SessionsController extends AppController
{
    private const PLAYER_COLORS = [
        '#56714A', '#36548A', '#7A5A22', '#4A6FA5',
        '#6F8B5A', '#B98A38', '#5C1E1D', '#1F365A',
    ];

    public function play(string $id): ?Response
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        $campaign = $this->fetchTable('Campaigns')
            ->findById($id)
            ->contain(['CampaignParticipants' => ['Users']])
            ->first();

        if (!$campaign) {
            $this->Flash->error('Campanha não encontrada.');
            return $this->redirect(['controller' => 'Campaigns', 'action' => 'index']);
        }

        // Verificar acesso
        $isOwner = $campaign->user_id === $userId;
        $isMember = $this->fetchTable('CampaignParticipants')->exists([
            'campaign_id' => $id,
            'user_id'     => $userId,
        ]);

        if (!$isOwner && !$isMember) {
            $this->Flash->error('Você não faz parte desta campanha.');
            return $this->redirect(['controller' => 'Campaigns', 'action' => 'index']);
        }

        // Montar actores a partir dos participantes
        $actors = [];
        $colorIndex = 0;
        foreach ($campaign->campaign_participants as $p) {
            $user  = $p->user;
            $name  = $user->name ?? explode('@', $user->email)[0];
            $token = mb_strtoupper(mb_substr($name, 0, 2));
            $color = $p->color ?? self::PLAYER_COLORS[$colorIndex % count(self::PLAYER_COLORS)];
            $colorIndex++;

            // Posição inicial em grid 24x16 espalhados pelo mapa
            $col = 3 + ($colorIndex * 3) % 18;
            $row = 4 + ($colorIndex * 2) % 8;

            $actors[] = [
                'id'         => $p->user_id,
                'name'       => $name,
                'init'       => 0,
                'hp'         => 10,
                'hpMax'      => 10,
                'ac'         => 10,
                'kind'       => $p->role === 'owner' || $p->role === 'dm' ? 'npc' : 'pc',
                'color'      => $color,
                'token'      => $token,
                'x'          => $col,
                'y'          => $row,
                'conditions' => [],
                'stats'      => ['STR' => 10, 'DEX' => 10, 'CON' => 10, 'INT' => 10, 'WIS' => 10, 'CHA' => 10],
                'mods'       => ['STR' => '+0', 'DEX' => '+0', 'CON' => '+0', 'INT' => '+0', 'WIS' => '+0', 'CHA' => '+0'],
                'summary'    => ucfirst($p->role),
                'attacks'    => [],
            ];
        }

        // Se não houver participantes, colocar o próprio usuário
        if (empty($actors)) {
            $identity = $this->Authentication->getIdentity();
            $name  = $identity->get('name') ?? explode('@', $identity->get('email'))[0];
            $actors[] = [
                'id'         => $userId,
                'name'       => $name,
                'init'       => 0,
                'hp'         => 10,
                'hpMax'      => 10,
                'ac'         => 10,
                'kind'       => 'pc',
                'color'      => self::PLAYER_COLORS[0],
                'token'      => mb_strtoupper(mb_substr($name, 0, 2)),
                'x'          => 5,
                'y'          => 5,
                'conditions' => [],
                'stats'      => ['STR' => 10, 'DEX' => 10, 'CON' => 10, 'INT' => 10, 'WIS' => 10, 'CHA' => 10],
                'mods'       => ['STR' => '+0', 'DEX' => '+0', 'CON' => '+0', 'INT' => '+0', 'WIS' => '+0', 'CHA' => '+0'],
                'summary'    => 'Owner',
                'attacks'    => [],
            ];
        }

        $sessionData = [
            'apiBase' => $this->request->getAttribute('base') ?: '',
            'scene' => [
                'campaignId' => $campaign->id,
                'isDM'       => $isOwner,
                'name'       => $campaign->name,
                'chapter'    => $campaign->system ?? 'Custom',
                'round'      => 1,
                'map'        => [
                    'cols'   => 24,
                    'rows'   => 16,
                    'fog'    => [],
                    'walls'  => [],
                    'lights' => [['x' => 12, 'y' => 8, 'r' => 6]],
                ],
            ],
            'actors' => $actors,
            'log'    => [],
        ];

        $this->viewBuilder()->setLayout('vtt');
        $this->set(compact('campaign', 'sessionData'));

        return null;
    }
}
