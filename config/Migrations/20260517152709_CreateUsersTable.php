<?php
declare(strict_types=1);

use Migrations\BaseMigration;

class CreateUsersTable extends BaseMigration
{
    public function up(): void
    {
        $this->execute('CREATE EXTENSION IF NOT EXISTS "pgcrypto"');

        if ($this->hasTable('users')) {
            return;
        }

        $this->table('users', ['id' => false, 'primary_key' => ['id']])
            ->addColumn('id', 'uuid', [
                'default' => null,
                'null' => false,
            ])
            ->addColumn('name', 'string', [
                'limit' => 255,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('email', 'string', [
                'limit' => 255,
                'null' => false,
            ])
            ->addColumn('password', 'string', [
                'limit' => 255,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('provider', 'string', [
                'limit' => 50,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('provider_id', 'string', [
                'limit' => 255,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('avatar_url', 'string', [
                'limit' => 500,
                'null' => true,
                'default' => null,
            ])
            ->addColumn('email_verified', 'boolean', [
                'default' => false,
                'null' => false,
            ])
            ->addColumn('created', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addColumn('modified', 'timestamp', [
                'default' => 'CURRENT_TIMESTAMP',
                'null' => false,
            ])
            ->addIndex(['email'], ['unique' => true, 'name' => 'uq_users_email'])
            ->addIndex(['provider', 'provider_id'], ['unique' => true, 'name' => 'uq_users_provider'])
            ->create();

        $this->execute("ALTER TABLE users ALTER COLUMN id SET DEFAULT gen_random_uuid()");
    }

    public function down(): void
    {
        $this->table('users')->drop()->save();
    }
}
