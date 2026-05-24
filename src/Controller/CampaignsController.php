<?php
declare(strict_types=1);

namespace App\Controller;

use App\Model\Entity\Campaign;

class CampaignsController extends AppController
{
    public function index(): void
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        $campaigns = $this->fetchTable('Campaigns')
            ->find('forUser', userId: $userId)
            ->all();

        $this->set(compact('campaigns'));
    }

    public function add(): void
    {
        $campaignsTable = $this->fetchTable('Campaigns');
        $campaign = $campaignsTable->newEmptyEntity();

        if ($this->request->is('post')) {
            $userId = $this->Authentication->getIdentity()->getIdentifier();
            $data   = $this->request->getData();

            $data['user_id']    = $userId;
            $data['status']      = $data['status'] ?? 'draft';
            $data['invite_code'] = $campaignsTable->generateInviteCode();

            $campaign = $campaignsTable->patchEntity($campaign, $data);

            if ($campaignsTable->save($campaign)) {
                $this->fetchTable('CampaignParticipants')->save(
                    $this->fetchTable('CampaignParticipants')->newEntity([
                        'campaign_id' => $campaign->id,
                        'user_id'     => $userId,
                        'role'        => 'owner',
                    ])
                );

                $this->Flash->success('Campanha criada.');
                $this->redirect(['action' => 'view', $campaign->id]);
                return;
            }

            $this->Flash->error('Não foi possível criar a campanha. Verifique os dados.');
        }

        $gameSystems = Campaign::GAME_SYSTEMS;
        $statuses    = Campaign::STATUSES;
        $this->set(compact('campaign', 'gameSystems', 'statuses'));
    }

    public function view(string $id): void
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        $campaign = $this->fetchTable('Campaigns')->findById($id)
            ->contain([
                'Users',
                'CampaignParticipants' => ['Users'],
            ])
            ->firstOrFail();

        $isOwner = $campaign->user_id === $userId;
        $isMember = $this->fetchTable('CampaignParticipants')->exists([
            'campaign_id' => $id,
            'user_id'     => $userId,
        ]);

        if (!$isOwner && !$isMember) {
            $this->Flash->error('Você não faz parte desta campanha.');
            $this->redirect(['action' => 'index']);
            return;
        }

        $this->set(compact('campaign', 'isOwner', 'userId'));
    }

    public function edit(string $id): void
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();
        $campaignsTable = $this->fetchTable('Campaigns');

        $campaign = $campaignsTable->findById($id)->firstOrFail();

        if ($campaign->user_id !== $userId) {
            $this->Flash->error('Apenas o criador pode editar esta campanha.');
            $this->redirect(['action' => 'view', $id]);
            return;
        }

        if ($this->request->is(['post', 'put', 'patch'])) {
            $campaign = $campaignsTable->patchEntity($campaign, $this->request->getData());

            if ($campaignsTable->save($campaign)) {
                $this->Flash->success('Salvo.');
                $this->redirect(['action' => 'view', $id]);
                return;
            }

            $this->Flash->error('Não foi possível salvar as alterações.');
        }

        $gameSystems = Campaign::GAME_SYSTEMS;
        $statuses    = Campaign::STATUSES;
        $this->set(compact('campaign', 'gameSystems', 'statuses'));
    }

    public function delete(string $id): void
    {
        $this->request->allowMethod(['post']);

        $userId = $this->Authentication->getIdentity()->getIdentifier();
        $campaignsTable = $this->fetchTable('Campaigns');

        $campaign = $campaignsTable->findById($id)->firstOrFail();

        if ($campaign->user_id !== $userId) {
            $this->Flash->error('Apenas o criador pode deletar esta campanha.');
            $this->redirect(['action' => 'index']);
            return;
        }

        if ($campaignsTable->delete($campaign)) {
            $this->Flash->success('Campanha removida.');
        } else {
            $this->Flash->error('Não foi possível remover a campanha.');
        }

        $this->redirect(['action' => 'index']);
    }

    public function join(): void
    {
        if ($this->request->is('post')) {
            $userId = $this->Authentication->getIdentity()->getIdentifier();
            $code   = strtoupper(trim((string)$this->request->getData('invite_code')));

            $campaign = $this->fetchTable('Campaigns')
                ->findByInviteCode($code)
                ->first();

            if (!$campaign) {
                $this->Flash->error('Código inválido. Verifique e tente novamente.');
                return;
            }

            $alreadyIn = $this->fetchTable('CampaignParticipants')->exists([
                'campaign_id' => $campaign->id,
                'user_id'     => $userId,
            ]);

            if ($alreadyIn) {
                $this->redirect(['action' => 'view', $campaign->id]);
                return;
            }

            $this->fetchTable('CampaignParticipants')->save(
                $this->fetchTable('CampaignParticipants')->newEntity([
                    'campaign_id' => $campaign->id,
                    'user_id'     => $userId,
                    'role'        => 'player',
                ])
            );

            $this->Flash->success('Você entrou na campanha.');
            $this->redirect(['action' => 'view', $campaign->id]);
            return;
        }
    }
}


