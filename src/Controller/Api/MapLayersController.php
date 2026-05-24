<?php
declare(strict_types=1);

namespace App\Controller\Api;

use App\Controller\AppController;
use Cake\Http\Response;

class MapLayersController extends AppController
{
    private const ALLOWED_MIMES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    private const MAX_SIZE      = 10 * 1024 * 1024; // 10 MB

    // GET /api/campaigns/{id}/layers
    public function index(string $campaignId): Response
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        if (!$this->_canAccess($campaignId, $userId)) {
            return $this->_json(['error' => 'Acesso negado.'], 403);
        }

        $isDM    = $this->_isDM($campaignId, $userId);
        $layers  = $this->fetchTable('MapLayers')
            ->find()
            ->where(['campaign_id' => $campaignId])
            ->orderBy(['sort_order' => 'ASC', 'created' => 'ASC'])
            ->all()
            ->toArray();

        // Jogadores não veem camadas dm_only
        if (!$isDM) {
            $layers = array_values(array_filter($layers, fn($l) => !$l->dm_only));
        }

        return $this->_json(['layers' => array_map([$this, '_layerToArray'], $layers)]);
    }

    // POST /api/campaigns/{id}/layers
    public function add(string $campaignId): Response
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        if (!$this->_isDM($campaignId, $userId)) {
            return $this->_json(['error' => 'Apenas o DM pode gerenciar camadas.'], 403);
        }

        $data = [
            'campaign_id' => $campaignId,
            'name'        => $this->request->getData('name'),
            'type'        => $this->request->getData('type', 'base'),
            'visible'     => (bool)$this->request->getData('visible', true),
            'dm_only'     => (bool)$this->request->getData('dm_only', false),
            'sort_order'  => (int)$this->request->getData('sort_order', 0),
        ];

        // Upload de imagem (opcional)
        $file = $this->request->getUploadedFile('image');
        if ($file && $file->getError() === UPLOAD_ERR_OK) {
            $mime = $file->getClientMediaType();
            if (!in_array($mime, self::ALLOWED_MIMES, true)) {
                return $this->_json(['error' => 'Tipo de arquivo não permitido.'], 422);
            }
            if ($file->getSize() > self::MAX_SIZE) {
                return $this->_json(['error' => 'Arquivo muito grande (máx 10 MB).'], 422);
            }

            $ext      = strtolower(pathinfo($file->getClientFilename(), PATHINFO_EXTENSION));
            $filename = uniqid('map_', true) . '.' . $ext;
            $dir      = WWW_ROOT . 'uploads' . DS . 'maps' . DS . $campaignId . DS;

            if (!is_dir($dir)) {
                mkdir($dir, 0755, true);
            }

            $file->moveTo($dir . $filename);
            $data['image_path'] = 'uploads/maps/' . $campaignId . '/' . $filename;
        }

        $mapLayers = $this->fetchTable('MapLayers');
        $layer     = $mapLayers->newEntity($data);

        if (!$mapLayers->save($layer)) {
            return $this->_json(['error' => 'Erro ao salvar camada.', 'errors' => $layer->getErrors()], 422);
        }

        return $this->_json(['layer' => $this->_layerToArray($layer)], 201);
    }

    // PATCH /api/layers/{id}
    public function update(string $id): Response
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        $mapLayers = $this->fetchTable('MapLayers');
        $layer     = $mapLayers->findById($id)->first();

        if (!$layer) {
            return $this->_json(['error' => 'Camada não encontrada.'], 404);
        }

        if (!$this->_isDM($layer->campaign_id, $userId)) {
            return $this->_json(['error' => 'Apenas o DM pode editar camadas.'], 403);
        }

        $allowed = ['name', 'visible', 'dm_only', 'sort_order', 'data_json'];
        $patch   = [];
        foreach ($allowed as $field) {
            $value = $this->request->getData($field);
            if ($value !== null) {
                $patch[$field] = $value;
            }
        }

        $layer = $mapLayers->patchEntity($layer, $patch);

        if (!$mapLayers->save($layer)) {
            return $this->_json(['error' => 'Erro ao atualizar camada.', 'errors' => $layer->getErrors()], 422);
        }

        return $this->_json(['layer' => $this->_layerToArray($layer)]);
    }

    // DELETE /api/layers/{id}
    public function delete(string $id): Response
    {
        $userId = $this->Authentication->getIdentity()->getIdentifier();

        $mapLayers = $this->fetchTable('MapLayers');
        $layer     = $mapLayers->findById($id)->first();

        if (!$layer) {
            return $this->_json(['error' => 'Camada não encontrada.'], 404);
        }

        if (!$this->_isDM($layer->campaign_id, $userId)) {
            return $this->_json(['error' => 'Apenas o DM pode remover camadas.'], 403);
        }

        // Remover arquivo físico se existir
        if ($layer->image_path) {
            $fullPath = WWW_ROOT . str_replace('/', DS, $layer->image_path);
            if (file_exists($fullPath)) {
                unlink($fullPath);
            }
        }

        $mapLayers->delete($layer);

        return $this->_json(['deleted' => true]);
    }

    // ── Helpers ──────────────────────────────────────────────────────────────

    private function _canAccess(string $campaignId, string $userId): bool
    {
        return $this->fetchTable('CampaignParticipants')->exists([
            'campaign_id' => $campaignId,
            'user_id'     => $userId,
        ]) || $this->fetchTable('Campaigns')->exists([
            'id'      => $campaignId,
            'user_id' => $userId,
        ]);
    }

    private function _isDM(string $campaignId, string $userId): bool
    {
        return $this->fetchTable('Campaigns')->exists([
            'id'      => $campaignId,
            'user_id' => $userId,
        ]);
    }

    private function _layerToArray(object $layer): array
    {
        return [
            'id'          => $layer->id,
            'campaign_id' => $layer->campaign_id,
            'name'        => $layer->name,
            'type'        => $layer->type,
            'image_path'  => $layer->image_path,
            'visible'     => (bool)$layer->visible,
            'dm_only'     => (bool)$layer->dm_only,
            'sort_order'  => (int)$layer->sort_order,
            'data_json'   => $layer->data_json,
        ];
    }

    private function _json(array $data, int $status = 200): Response
    {
        return $this->response
            ->withStatus($status)
            ->withType('application/json')
            ->withStringBody(json_encode($data, JSON_UNESCAPED_UNICODE));
    }
}
