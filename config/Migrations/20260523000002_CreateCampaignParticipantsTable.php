<?php
declare(strict_types=1);

use Migrations\BaseMigration;

class CreateCampaignParticipantsTable extends BaseMigration
{
    public function up(): void
    {
        if ($this->hasTable('campaign_participants')) {
            return;
        }

        $this->table('campaign_participants', ['id' => false, 'primary_key' => ['id']])
            ->addColumn('id', 'uuid', [
                'default' => null,
                'null' => false,
            ])
            ->addColumn('campaign_id', 'uuid', [
                'null' => false,
            ])
            ->addColumn('user_id', 'uuid', [
                'null' => false,
            ])
            ->addColumn('role', 'string', [
                'limit' => 20,
                'null' => false,
                'default' => 'player',
            ])
            ->addColumn('color', 'string', [
                'limit' => 7,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('joined', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addColumn('modified', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addIndex(['campaign_id', 'user_id'], ['unique' => true, 'name' => 'uq_campaign_participants'])
            ->addIndex(['user_id'], ['name' => 'idx_participants_user'])
            ->addForeignKey('campaign_id', 'campaigns', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->addForeignKey('user_id', 'users', 'id', ['delete' => 'CASCADE', 'update' => 'NO_ACTION'])
            ->create();

        $this->execute("ALTER TABLE campaign_participants ALTER COLUMN id SET DEFAULT gen_random_uuid()");
    }

    public function down(): void
    {
        $this->table('campaign_participants')->drop()->save();
    }
}
