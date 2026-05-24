<?php
declare(strict_types=1);

namespace App\Model\Table;

use App\Model\Entity\CampaignParticipant;
use Cake\ORM\Table;
use Cake\Validation\Validator;

class CampaignParticipantsTable extends Table
{
    public function initialize(array $config): void
    {
        parent::initialize($config);

        $this->setTable('campaign_participants');
        $this->setEntityClass(CampaignParticipant::class);

        $this->addBehavior('Timestamp', [
            'events' => [
                'Model.beforeSave' => [
                    'joined'   => 'new',
                    'modified' => 'always',
                ],
            ],
        ]);

        $this->belongsTo('Campaigns', ['foreignKey' => 'campaign_id']);
        $this->belongsTo('Users',     ['foreignKey' => 'user_id']);
    }

    public function validationDefault(Validator $validator): Validator
    {
        $validator
            ->inList('role', CampaignParticipant::ROLES, 'Papel inválido.')
            ->notEmptyString('role');

        return $validator;
    }
}
