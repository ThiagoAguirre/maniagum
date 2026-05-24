<?php
declare(strict_types=1);

use Migrations\BaseMigration;

class CreateMapLayersTable extends BaseMigration
{
    public function up(): void
    {
        if ($this->hasTable('map_layers')) {
            return;
        }

        $this->table('map_layers', ['id' => false, 'primary_key' => ['id']])
            ->addColumn('id', 'uuid', [
                'default' => null,
                'null' => false,
            ])
            ->addColumn('campaign_id', 'uuid', [
                'null' => false,
            ])
            ->addColumn('name', 'string', [
                'limit' => 100,
                'null' => false,
            ])
            ->addColumn('type', 'string', [
                'limit' => 20,
                'null' => false,
                'default' => 'base',
            ])
            ->addColumn('image_path', 'string', [
                'limit' => 500,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('visible', 'boolean', [
                'null' => false,
                'default' => true,
            ])
            ->addColumn('dm_only', 'boolean', [
                'null' => false,
                'default' => false,
            ])
            ->addColumn('sort_order', 'integer', [
                'null' => false,
                'default' => 0,
            ])
            ->addColumn('data_json', 'json', [
                'null' => true,
                'default' => null,
            ])
            ->addColumn('created', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addColumn('modified', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addIndex(['campaign_id'], ['name' => 'idx_map_layers_campaign'])
            ->addIndex(['campaign_id', 'sort_order'], ['name' => 'idx_map_layers_order'])
            ->addForeignKey('campaign_id', 'campaigns', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->create();

        $this->execute("ALTER TABLE map_layers ALTER COLUMN id SET DEFAULT gen_random_uuid()");
    }

    public function down(): void
    {
        $this->table('map_layers')->drop()->save();
    }
}
