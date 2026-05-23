<?php
declare(strict_types=1);

namespace App\Controller;

use Cake\Core\Configure;
use League\OAuth2\Client\Provider\Github;
use League\OAuth2\Client\Provider\Google;

class UsersController extends AppController
{
    public function initialize(): void
    {
        parent::initialize();

        $this->Authentication->allowUnauthenticated(['login', 'register', 'socialLogin', 'socialCallback']);
    }

    public function login(): void
    {
        $result = $this->Authentication->getResult();

        if ($result->isValid()) {
            $redirect = $this->request->getQuery('redirect', '/home');
            $this->redirect($redirect);
            return;
        }

        if ($this->request->is('post') && !$result->isValid()) {
            $this->Flash->error('E-mail ou senha incorretos.');
        }
    }

    public function register(): void
    {
        $user = $this->fetchTable('Users')->newEmptyEntity();

        if ($this->request->is('post')) {
            $data = $this->request->getData();
            $user = $this->fetchTable('Users')->patchEntity($user, $data);

            if ($this->fetchTable('Users')->save($user)) {
                $this->Flash->success('Cadastro realizado! Faça login.');
                $this->redirect(['action' => 'login']);
                return;
            }

            $this->Flash->error('Não foi possível criar sua conta. Verifique os dados e tente novamente.');
        }

        $this->set(compact('user'));
    }

    public function logout(): void
    {
        $this->Authentication->logout();
        $this->redirect('/');
    }

    public function socialLogin(string $provider): void
    {
        $oauthProvider = $this->buildOAuthProvider($provider);

        $authUrl = $oauthProvider->getAuthorizationUrl();
        $this->request->getSession()->write('oauth2state.' . $provider, $oauthProvider->getState());

        $this->redirect($authUrl);
    }

    public function socialCallback(string $provider): void
    {
        $oauthProvider = $this->buildOAuthProvider($provider);

        $storedState = $this->request->getSession()->read('oauth2state.' . $provider);
        $returnedState = $this->request->getQuery('state');

        if (!$storedState || $storedState !== $returnedState) {
            $this->Flash->error('Estado inválido. Tente novamente.');
            $this->redirect('/');
            return;
        }

        $code = $this->request->getQuery('code');
        if (!$code) {
            $this->Flash->error('Autorização negada pelo provedor.');
            $this->redirect('/');
            return;
        }

        $token = $oauthProvider->getAccessToken('authorization_code', ['code' => $code]);
        $ownerDetails = $oauthProvider->getResourceOwner($token);

        $providerData = $this->normalizeProviderData($provider, $ownerDetails);

        $usersTable = $this->fetchTable('Users');

        $user = $usersTable->find()
            ->where(['provider' => $provider, 'provider_id' => $providerData['provider_id']])
            ->first();

        if (!$user && $providerData['email']) {
            $user = $usersTable->find()->where(['email' => $providerData['email']])->first();
        }

        if (!$user) {
            $user = $usersTable->newEntity(array_merge($providerData, [
                'provider' => $provider,
                'email_verified' => true,
            ]));
            $usersTable->saveOrFail($user);
        } else {
            $usersTable->patchEntity($user, [
                'provider' => $provider,
                'provider_id' => $providerData['provider_id'],
                'avatar_url' => $providerData['avatar_url'],
            ]);
            $usersTable->save($user);
        }

        $this->Authentication->setIdentity($user);

        $this->redirect('/');
    }

    private function buildOAuthProvider(string $provider): Github|Google
    {
        $config = Configure::read('OAuth.' . $provider);

        return match ($provider) {
            'google' => new Google([
                'clientId' => $config['clientId'],
                'clientSecret' => $config['clientSecret'],
                'redirectUri' => $config['redirectUri'],
            ]),
            'github' => new Github([
                'clientId' => $config['clientId'],
                'clientSecret' => $config['clientSecret'],
                'redirectUri' => $config['redirectUri'],
            ]),
            default => throw new \InvalidArgumentException("Provedor OAuth '{$provider}' não suportado."),
        };
    }

    private function normalizeProviderData(string $provider, mixed $owner): array
    {
        return match ($provider) {
            'google' => [
                'provider_id' => (string)$owner->getId(),
                'name' => $owner->getName(),
                'email' => $owner->getEmail(),
                'avatar_url' => $owner->getAvatar(),
            ],
            'github' => [
                'provider_id' => (string)$owner->getId(),
                'name' => $owner->getName() ?? $owner->getNickname(),
                'email' => $owner->getEmail(),
                'avatar_url' => $owner->getAvatar(),
            ],
            default => [],
        };
    }

    public function home(): void
    {
        $user = $this->Authentication->getIdentity();
        $this->set(compact('user'));
    }
}
