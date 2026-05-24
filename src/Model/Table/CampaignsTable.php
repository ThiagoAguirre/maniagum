<?php
declare(strict_types=1);

namespace App\Model\Table;

use App\Model\Entity\Campaign;
use Cake\ORM\Table;
use Cake\Validation\Validator;
use Cake\ORM\RulesChecker;

class CampaignsTable extends Table
{
    public function initialize(array $config): void
    {
        parent::initialize($config);

        $this->setTable('campaigns');
        $this->setEntityClass(Campaign::class);

        $this->addBehavior('Timestamp');

        $this->belongsTo('Users', [
            'foreignKey' => 'user_id',
            'joinType'   => 'INNER',
        ]);

        $this->hasMany('CampaignParticipants', [
            'foreignKey' => 'campaign_id',
            'dependent'  => true,
        ]);
    }

    public function validationDefault(Validator $validator): Validator
    {
        $validator
            ->notEmptyString('name', 'O nome da campanha é obrigatório.')
            ->minLength('name', 3, 'O nome deve ter ao menos 3 caracteres.')
            ->maxLength('name', 255, 'O nome deve ter no máximo 255 caracteres.');

        $validator
            ->allowEmptyString('description');

        $validator
            ->inList('status', Campaign::STATUSES, 'Status inválido.')
            ->notEmptyString('status');

        $validator
            ->maxLength('system', 120, 'Sistema de jogo muito longo.')
            ->notEmptyString('system', 'O sistema de jogo é obrigatório.');

        return $validator;
    }

    public function buildRules(RulesChecker $rules): RulesChecker
    {
        $rules->add($rules->existsIn('user_id', 'Users'), [
            'errorField' => 'user_id',
            'message'    => 'Usuário não encontrado.',
        ]);

        return $rules;
    }

    public function generateInviteCode(): string
    {
        $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        do {
            $code = '';
            for ($i = 0; $i < 6; $i++) {
                $code .= $chars[random_int(0, strlen($chars) - 1)];
            }
        } while ($this->exists(['invite_code' => $code]));

        return $code;
    }

    public function findForUser(mixed $query, string $userId): mixed
    {
        return $query
            ->leftJoinWith('CampaignParticipants', function ($q) use ($userId) {
                return $q->where(['CampaignParticipants.user_id' => $userId]);
            })
            ->where([
                'OR' => [
                    'Campaigns.user_id' => $userId,
                    'CampaignParticipants.user_id' => $userId,
                ],
            ])
            ->contain(['CampaignParticipants' => ['Users']])
            ->orderBy(['Campaigns.created' => 'DESC']);
    }
}

