<?php
declare(strict_types=1);

namespace App\Model\Table;

use Cake\ORM\Table;
use Cake\Validation\Validator;
use Cake\ORM\RulesChecker;

class UsersTable extends Table
{
    public function initialize(array $config): void
    {
        parent::initialize($config);

        $this->setTable('users');
        $this->setEntityClass('App\Model\Entity\User');

        $this->addBehavior('Timestamp');
    }

    public function validationDefault(Validator $validator): Validator
    {
        $validator
            ->notEmptyString('email', 'E-mail é obrigatório')
            ->email('email', false, 'E-mail inválido')
            ->maxLength('email', 255);

        $validator
            ->allowEmptyString('name')
            ->maxLength('name', 255);

        $validator
            ->allowEmptyString('password', null, 'create')
            ->minLength('password', 8, 'Senha deve ter no mínimo 8 caracteres', 'create');

        return $validator;
    }

    public function buildRules(RulesChecker $rules): RulesChecker
    {
        $rules->add($rules->isUnique(['email']), ['errorField' => 'email', 'message' => 'E-mail já cadastrado']);

        return $rules;
    }
}
