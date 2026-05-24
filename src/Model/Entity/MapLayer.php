<?php
declare(strict_types=1);

namespace App\Model\Entity;

use Cake\ORM\Entity;

class MapLayer extends Entity
{
    public const TYPES = ['base', 'dm', 'drawing'];

    protected array $_accessible = [
        'campaign_id' => true,
        'name'        => true,
        'type'        => true,
        'image_path'  => true,
        'visible'     => true,
        'dm_only'     => true,
        'sort_order'  => true,
        'data_json'   => true,
    ];
}
