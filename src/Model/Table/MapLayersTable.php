<?php
declare(strict_types=1);

namespace App\Model\Table;

use App\Model\Entity\MapLayer;
use Cake\ORM\Table;
use Cake\Validation\Validator;

class MapLayersTable extends Table
{
    public function initialize(array $config): void
    {
        parent::initialize($config);

        $this->setTable('map_layers');
        $this->setEntityClass(MapLayer::class);
        $this->setPrimaryKey('id');

        $this->belongsTo('Campaigns', [
            'foreignKey' => 'campaign_id',
            'joinType'   => 'INNER',
        ]);

        $this->addBehavior('Timestamp');
    }

    public function validationDefault(Validator $validator): Validator
    {
        $validator
            ->uuid('id')
            ->allowEmptyString('id', null, 'create');

        $validator
            ->scalar('name')
            ->maxLength('name', 100)
            ->requirePresence('name', 'create')
            ->notEmptyString('name');

        $validator
            ->scalar('type')
            ->inList('type', MapLayer::TYPES)
            ->requirePresence('type', 'create')
            ->notEmptyString('type');

        $validator
            ->uuid('campaign_id')
            ->notEmptyString('campaign_id');

        $validator
            ->boolean('visible')
            ->allowEmptyString('visible');

        $validator
            ->boolean('dm_only')
            ->allowEmptyString('dm_only');

        $validator
            ->integer('sort_order')
            ->allowEmptyString('sort_order');

        return $validator;
    }
}
