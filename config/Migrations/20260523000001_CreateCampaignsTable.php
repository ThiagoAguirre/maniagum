<?php
declare(strict_types=1);

use Migrations\BaseMigration;

class CreateCampaignsTable extends BaseMigration
{
    public function up(): void
    {
        if ($this->hasTable('campaigns')) {
            return;
        }

        $this->table('campaigns', ['id' => false, 'primary_key' => ['id']])
            ->addColumn('id', 'uuid', [
                'default' => null,
                'null' => false,
            ])
            ->addColumn('name', 'string', [
                'limit' => 255,
                'null' => false,
            ])
            ->addColumn('description', 'text', [
                'null' => true,
                'default' => null,
            ])
            ->addColumn('user_id', 'uuid', [
                'null' => false,
            ])
            ->addColumn('system', 'string', [
                'limit' => 100,
                'null' => false,
                'default' => 'D&D 5e',
            ])
            ->addColumn('status', 'string', [
                'limit' => 20,
                'null' => false,
                'default' => 'draft',
            ])
            ->addColumn('invite_code', 'string', [
                'limit' => 12,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('settings', 'json', [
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
            ->addIndex(['user_id'], ['name' => 'idx_campaigns_user'])
            ->addIndex(['invite_code'], ['unique' => true, 'name' => 'uq_campaigns_invite_code'])
            ->addForeignKey('user_id', 'users', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->create();

        $this->execute("ALTER TABLE campaigns ALTER COLUMN id SET DEFAULT gen_random_uuid()");
    }

    public function down(): void
    {
        $this->table('campaigns')->drop()->save();
    }
}


