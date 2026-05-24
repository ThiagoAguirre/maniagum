<?php
declare(strict_types=1);

namespace App\Controller;

use Cake\Http\Response;

class HomeController extends AppController
{
    public function index(): ?Response
    {
        return $this->redirect(['controller' => 'Campaigns', 'action' => 'index']);
    }
}
