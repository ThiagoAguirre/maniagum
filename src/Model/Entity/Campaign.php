<?php
declare(strict_types=1);

namespace App\Model\Entity;

use Cake\ORM\Entity;

class Campaign extends Entity
{
    protected array $_accessible = [
        'name'        => true,
        'description' => true,
        'user_id'    => true,
        'system' => true,
        'status'      => true,
        'invite_code' => true,
        'settings'    => true,
    ];

    public const STATUSES = ['draft', 'active', 'archived'];

    public const GAME_SYSTEMS = [
        'D&D 5e'         => 'D&D 5e',
        'Pathfinder 2e'  => 'Pathfinder 2e',
        'Call of Cthulhu'=> 'Call of Cthulhu',
        'Vampire: TM'    => 'Vampire: TM',
        'Custom'         => 'Custom',
    ];
}

