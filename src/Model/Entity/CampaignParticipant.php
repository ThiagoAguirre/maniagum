<?php
declare(strict_types=1);

namespace App\Model\Entity;

use Cake\ORM\Entity;

class CampaignParticipant extends Entity
{
    protected array $_accessible = [
        'campaign_id' => true,
        'user_id'     => true,
        'role'        => true,
        'color'       => true,
    ];

    public const ROLES = ['owner', 'dm', 'player'];
}
