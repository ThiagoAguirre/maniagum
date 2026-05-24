# Design Arquitetural - Plataforma de Tabletop RPG
**Versão:** 1.0  
**Data:** 2026-05-23  
**Stack:** CakePHP 5 + WebSockets (Real-time)

---

## 1. VISÃO GERAL DO PROJETO

### 1.1 Objetivo
Desenvolver uma plataforma web para tabletop RPG que permita:
- Criação de campanhas/mesas
- Gerenciamento de personagens e tokens
- Whiteboard interativa para colocar e mover tokens
- Sistema de ações para tokens (ataque, magia, movimento, etc.)
- Sincronização em tempo real entre múltiplos jogadores

### 1.2 Contexto Atual
- Sistema de autenticação: ✅ Login, Registro, Recuperação de Senha
- Homepage: ✅ Dashboard principal
- Framework: CakePHP 5
- Funcionalidades a Implementar: ⏳ Sistema de campanhas, tokens e whiteboard

### 1.3 Tecnologias Recomendadas
- **Backend:** CakePHP 5 (API REST + WebSockets)
- **Frontend:** React/Vue.js (para a whiteboard interativa)
- **Real-time:** Socket.io ou WebSockets nativos
- **Banco de Dados:** MySQL/PostgreSQL (já utilizado)
- **Canvas:** Fabric.js ou Konva.js (para manipulação de tokens)

---

## 2. ARQUITETURA DE MÓDULOS

### 2.1 Módulos Principais

```
├── Auth (Existente)
│   ├── Login
│   ├── Registro
│   └── Recuperação de Senha
│
├── Campaign (Novo)
│   ├── Criar Campanha
│   ├── Gerenciar Participantes
│   ├── Configurações da Campanha
│   └── Listar Campanhas do Usuário
│
├── Character (Novo)
│   ├── Criar Personagem
│   ├── Editar Personagem
│   ├── Listar Personagens
│   ├── Atributos e Habilidades
│   └── Importar de Ficha
│
├── Token (Novo)
│   ├── Criar Token a partir de Personagem
│   ├── Customizar Aparência
│   ├── Propriedades do Token
│   └── Estado do Token (HP, Buffs, etc.)
│
├── Whiteboard (Novo)
│   ├── Canvas Principal
│   ├── Gerenciamento de Camadas
│   ├── Snap to Grid
│   ├── Fog of War (Névoa de Guerra)
│   └── Gerenciar Fundo (terreno)
│
├── Action (Novo)
│   ├── Catálogo de Ações
│   ├── Resolver Ações (dados)
│   ├── Histórico de Ações
│   └── Sistema de Turnos
│
└── Shared (Existente/Expandido)
    ├── Autenticação
    ├── Autorização (Permissões)
    └── WebSocket Connection Manager
```

---

## 3. MODELOS DE DADOS

### 3.1 Users (Existente - Expandir)
```
users
├── id (PK)
├── email
├── password_hash
├── username
├── avatar_url
├── created_at
├── updated_at
└── is_active
```

### 3.2 Campaigns (Novo)
```
campaigns
├── id (PK)
├── name
├── description
├── owner_id (FK → users)
├── game_system (D&D5e, Pathfinder, Custom)
├── status (active, archived, draft)
├── created_at
├── updated_at
├── settings_json (configurações customizadas)
└── invite_code (para convites)
```

### 3.3 Campaign Participants (Novo)
```
campaign_participants
├── id (PK)
├── campaign_id (FK)
├── user_id (FK)
├── role (owner, dm, player)
├── is_active
├── joined_at
└── color (cor do jogador na whiteboard)
```

### 3.4 Characters (Novo)
```
characters
├── id (PK)
├── user_id (FK)
├── campaign_id (FK)
├── name
├── class
├── race
├── level
├── attributes_json (STR, DEX, CON, INT, WIS, CHA)
├── skills_json
├── hit_points
├── armor_class
├── experience_points
├── created_at
└── updated_at
```

### 3.5 Tokens (Novo)
```
tokens
├── id (PK)
├── character_id (FK) ou null (token genérico)
├── campaign_id (FK)
├── name
├── x_position (coordenada)
├── y_position (coordenada)
├── size (1, 2, 3, etc - em "squares")
├── rotation (graus)
├── current_hp
├── max_hp
├── conditions_json (poisoned, stunned, etc)
├── visibility (visible, hidden, invisible)
├── image_url
├── is_player_character
├── created_by_id (FK → users)
├── created_at
└── updated_at
```

### 3.6 Whiteboards (Novo)
```
whiteboards
├── id (PK)
├── campaign_id (FK - UQ)
├── width
├── height
├── grid_size (em pixels)
├── grid_enabled
├── background_image_url
├── fog_of_war_json (dados de névoa de guerra)
├── created_at
└── updated_at
```

### 3.7 Actions (Novo)
```
actions
├── id (PK)
├── campaign_id (FK)
├── actor_token_id (FK → tokens)
├── actor_user_id (FK → users)
├── action_type (attack, spell, skill_check, movement)
├── target_token_id (FK → tokens, nullable)
├── description
├── roll_type (d20, d100, custom)
├── dice_formula
├── roll_result
├── success
├── narrative_result
├── created_at
└── turn_number
```

### 3.8 Turns/Rounds (Novo)
```
turns
├── id (PK)
├── campaign_id (FK)
├── whiteboard_id (FK)
├── round_number
├── current_turn_token_id (FK → tokens)
├── turn_order_json (array ordenado de token_ids)
├── status (active, paused, ended)
├── created_at
└── updated_at
```

---

## 4. ENDPOINTS DA API

### 4.1 Campaigns
```
POST   /api/campaigns                    (criar campanha)
GET    /api/campaigns                    (listar minhas campanhas)
GET    /api/campaigns/:id                (detalhes da campanha)
PATCH  /api/campaigns/:id                (atualizar campanha)
DELETE /api/campaigns/:id                (deletar campanha)
POST   /api/campaigns/:id/invite         (gerar convite)
POST   /api/campaigns/:id/join           (entrar com código)
POST   /api/campaigns/:id/participants   (listar participantes)
```

### 4.2 Characters
```
POST   /api/characters                   (criar personagem)
GET    /api/characters                   (listar meus personagens)
GET    /api/characters/:id               (detalhes)
PATCH  /api/characters/:id               (atualizar)
DELETE /api/characters/:id               (deletar)
POST   /api/campaigns/:id/characters     (listar personagens da campanha)
```

### 4.3 Tokens
```
POST   /api/whiteboards/:id/tokens       (criar token no whiteboard)
GET    /api/whiteboards/:id/tokens       (listar tokens do whiteboard)
PATCH  /api/tokens/:id                   (atualizar posição/estado)
DELETE /api/tokens/:id                   (remover token)
PATCH  /api/tokens/:id/position          (mover token)
PATCH  /api/tokens/:id/hp                (atualizar HP)
PATCH  /api/tokens/:id/conditions        (atualizar condições)
```

### 4.4 Whiteboards
```
GET    /api/campaigns/:id/whiteboard     (obter whiteboard da campanha)
PATCH  /api/whiteboards/:id              (atualizar configurações)
POST   /api/whiteboards/:id/fog-of-war   (atualizar névoa de guerra)
```

### 4.5 Actions
```
POST   /api/campaigns/:id/actions        (executar ação)
GET    /api/campaigns/:id/actions        (histórico de ações)
POST   /api/campaigns/:id/actions/resolve (resolver dado/teste)
```

### 4.6 Turns
```
POST   /api/campaigns/:id/turns/start    (iniciar turno)
PATCH  /api/campaigns/:id/turns/current  (próximo turno)
GET    /api/campaigns/:id/turns/order    (obter ordem de turno)
PATCH  /api/campaigns/:id/turns/order    (reordenar turnos)
```

---

## 5. FLUXOS PRINCIPAIS

### 5.1 Fluxo de Sessão (Whiteboard)

```
1. Usuário acessa campanha
   └─> Autenticação (JWT token)

2. Carrega whiteboard
   └─> GET /api/campaigns/:id/whiteboard
   └─> Carrega tokens, terreno, névoa de guerra

3. Conecta WebSocket
   └─> ws://server/campaigns/:id/whiteboard
   └─> Inicia listener para mudanças em tempo real

4. Interações do Usuário
   ├─> Mover token
   │   └─> Emit: token:move {tokenId, x, y}
   │   └─> Broadcast para outros usuários
   │
   ├─> Realizar ação
   │   └─> POST /api/actions
   │   └─> Resolve dados
   │   └─> Broadcast resultado
   │
   └─> Atualizar estado token (HP, condições)
       └─> PATCH /api/tokens/:id
       └─> Broadcast mudança
```

### 5.2 Fluxo de Criar Campanha

```
1. Usuário clica "Nova Campanha"
2. Preenche formulário (nome, sistema de jogo, descrição)
3. POST /api/campaigns
4. Sistema cria:
   - Registro em campaigns
   - Registro em whiteboards
   - Adiciona creator como owner em campaign_participants
5. Redireciona para página da campanha
```

### 5.3 Fluxo de Colocar Token no Whiteboard

```
1. Usuário seleciona personagem (seu ou NPC)
2. Arrasta para whiteboard
3. POST /api/whiteboards/:id/tokens
   ├─> Valida permissões
   ├─> Cria registro em tokens
   └─> Retorna token com posição
4. WebSocket broadcast para todos na sessão
5. Token aparece na whiteboard de todos em tempo real
```

### 5.4 Fluxo de Ação (Ataque/Magia)

```
1. Token A executa ação contra Token B
2. Usuário clica em "Ataque" ou "Magia"
3. Sistema calcula modificadores
4. POST /api/campaigns/:id/actions
   ├─> actor_token_id: Token A
   ├─> target_token_id: Token B
   ├─> action_type: "attack"
   ├─> roll_result: resultado do d20 + mods
   └─> success: comparar contra AC
5. Resultado é:
   ├─> Guardado em actions (histórico)
   ├─> Broadcast via WebSocket
   └─> Se hit → pode aplicar dano
6. Se dano → PATCH /api/tokens/:id/hp
```

### 5.5 Fluxo de Turno

```
1. DM inicia turno: POST /api/campaigns/:id/turns/start
2. Sistema cria registro de turno com order_turn_json
3. Destaca primeiro token na ordem
4. WebSocket notifica todos os participantes
5. Jogador do turno atual pode executar ações
6. DM clica "Próximo Turno"
7. PATCH /api/campaigns/:id/turns/current
8. Sistema incrementa, destaca próximo token
```

---

## 6. COMPONENTES FRONTEND

### 6.1 Estrutura de Componentes (React/Vue)

```
├── CampaignDashboard
│   ├── CampaignList
│   ├── CreateCampaignForm
│   └── JoinCampaignModal
│
├── WhiteboardView
│   ├── Canvas (Fabric.js/Konva)
│   ├── TokenLayer
│   │   ├── Token (componente draggable)
│   │   ├── TokenContextMenu
│   │   └── TokenProperties
│   │
│   ├── GridLayer
│   ├── FogOfWarLayer
│   ├── BackgroundLayer
│   │
│   ├── Toolbar
│   │   ├── SelectionTool
│   │   ├── DrawingTools
│   │   ├── MeasurementTool
│   │   └── GridToggle
│   │
│   ├── TokenPanel (sidebar)
│   │   ├── TokenList
│   │   ├── TokenSelector
│   │   └── QuickActions
│   │
│   ├── ActionPanel
│   │   ├── ActionButtons
│   │   ├── DiceRoller
│   │   └── ActionHistory
│   │
│   ├── TurnTracker
│   │   ├── RoundDisplay
│   │   ├── TurnOrder
│   │   └── CurrentActorHighlight
│   │
│   └── Chat/Log
│       ├── ActionLog
│       └── RollResults
│
├── CharacterSheet
│   ├── Attributes
│   ├── Skills
│   ├── Inventory
│   └── Spells
│
└── Settings
    ├── CampaignSettings
    ├── ParticipantManagement
    └── FogOfWarSettings
```

### 6.2 Bibliotecas Frontend
- **Canvas**: Fabric.js ou Konva.js (manipulação de tokens)
- **State Management**: Redux/Vuex ou Context API
- **Real-time**: Socket.io client
- **UI**: Material-UI, Tailwind CSS ou equivalente
- **Drag & Drop**: React DnD ou Vue.Draggable
- **Forms**: Formik ou VeeValidate

---

## 7. FUNCIONALIDADES DETALHADAS

### 7.1 Whiteboard
- ✅ Grid ajustável (5ft, 10ft, etc)
- ✅ Snap-to-grid para tokens
- ✅ Zoom e pan
- ✅ Múltiplas camadas
- ✅ Fog of War (revelação seletiva)
- ✅ Backgroundimage (mapa)
- ✅ Medição de distância
- ✅ Desenho livre (anotações)
- ✅ Undo/Redo

### 7.2 Sistema de Tokens
- ✅ Atributos: tamanho, posição, HP, AC, nome
- ✅ Condições: poisoned, stunned, prone, invisible, etc
- ✅ Visibilidade: visible, hidden, invisible to players
- ✅ Speed/Movement
- ✅ Custom image upload
- ✅ Quick actions (ataque, magia, etc)

### 7.3 Sistema de Ações
- ✅ Attack roll (d20 + modificadores)
- ✅ Saving throws
- ✅ Skill checks
- ✅ Spell casting (com verificação de slot)
- ✅ Movement (verificar disponibilidade)
- ✅ Damage application
- ✅ Custom actions
- ✅ Dice roller customizável

### 7.4 Gerenciamento de Turnos
- ✅ Ordem de iniciativa automática (roll ou manual)
- ✅ Destaque do turno atual
- ✅ Timer de turno (opcional)
- ✅ Round counter
- ✅ Histórico de turnos

### 7.5 Permissões
```
Owner:
├─ Criar/editar/deletar campanha
├─ Gerenciar participantes
├─ Controlar todos os tokens
├─ Gerenciar whiteboard
└─ Deletar campanha

DM:
├─ Controlar todos os tokens
├─ Ver tudo
├─ Gerenciar whiteboard
└─ Executar ações de NPCs

Player:
├─ Controlar apenas seus tokens
├─ Ver apenas o revelado (fog of war)
├─ Executar ações com seu token
└─ Não pode editar campanha
```

---

## 8. INFRAESTRUTURA

### 8.1 WebSocket Events

```
// Emitir
token:move          {tokenId, x, y}
token:update        {tokenId, state}
action:execute      {actionData}
action:result       {actionId, result}
fog-of-war:update   {fogData}
turn:start          {turnData}
turn:next           {}
condition:add       {tokenId, condition}
condition:remove    {tokenId, condition}

// Receber
token:moved         {tokenId, x, y}
token:updated       {tokenId, state}
action:resolved     {actionId, result}
turn:changed        {turnData}
participant:joined  {userId}
participant:left    {userId}
```

### 8.2 Autenticação
- JWT tokens via Auth existente
- Refresh tokens
- WebSocket authentication via token na conexão
- Autorização por role (owner/dm/player)

### 8.3 Estrutura de Pasta CakePHP

```
src/
├── Controller/
│   ├── Api/
│   │   ├── CampaignsController.php
│   │   ├── CharactersController.php
│   │   ├── TokensController.php
│   │   ├── WhiteboardsController.php
│   │   ├── ActionsController.php
│   │   └── TurnsController.php
│   │
│   └── PagesController.php (existente)
│
├── Model/
│   ├── Table/
│   │   ├── UsersTable.php
│   │   ├── CampaignsTable.php
│   │   ├── CampaignParticipantsTable.php
│   │   ├── CharactersTable.php
│   │   ├── TokensTable.php
│   │   ├── WhiteboardsTable.php
│   │   ├── ActionsTable.php
│   │   └── TurnsTable.php
│   │
│   ├── Entity/
│   │   ├── User.php
│   │   ├── Campaign.php
│   │   ├── Character.php
│   │   ├── Token.php
│   │   ├── Whiteboard.php
│   │   ├── Action.php
│   │   └── Turn.php
│   │
│   └── Behavior/
│       ├── TokenBehavior.php
│       └── CampaignBehavior.php
│
├── Service/
│   ├── CampaignService.php
│   ├── TokenService.php
│   ├── ActionService.php
│   ├── DiceRoller.php
│   ├── PermissionService.php
│   └── WebSocketService.php
│
├── Utility/
│   ├── TokenCalculator.php
│   ├── DistanceCalculator.php
│   └── ModifierCalculator.php
│
├── Middleware/
│   ├── JwtMiddleware.php
│   └── CampaignAuthMiddleware.php
│
└── Plugin/
    └── WebSocket/ (ou usar extensão)
```

---

## 9. FASES DE DESENVOLVIMENTO

### Fase 1: Estrutura Base (1-2 sprints)
- [ ] Criar migrations para todas as tabelas
- [ ] Implementar Controllers e Models
- [ ] Endpoints de Campanha (CRUD)
- [ ] Endpoints de Character (CRUD)
- [ ] Testes de API

### Fase 2: Whiteboard Básica (2-3 sprints)
- [ ] Componente Canvas básico
- [ ] Carregar/salvar tokens
- [ ] Movimento de tokens (drag & drop)
- [ ] Grid snap
- [ ] Sincronização básica via WebSocket

### Fase 3: Turnos e Ações (2 sprints)
- [ ] Sistema de turnos
- [ ] Ordem de iniciativa
- [ ] Sistema de ações (roll, resolve)
- [ ] Histórico de ações

### Fase 4: Refinamentos (1-2 sprints)
- [ ] Fog of War
- [ ] Condições de tokens
- [ ] Permissões granulares
- [ ] UI polish

### Fase 5: Features Avançadas (Futuros)
- [ ] Macros/Scripts
- [ ] Import de personagens D&D Beyond
- [ ] Compêndio de itens/magia
- [ ] Animações avançadas
- [ ] Sistema de chat

---

## 10. CRITÉRIOS DE ACEITAÇÃO

### 10.1 Funcionalidades Críticas
- [ ] Usuário pode criar campanha
- [ ] Usuário pode convidar players
- [ ] Players veem whiteboard sincronizada em tempo real
- [ ] Tokens podem ser movidos e atualizações aparecem para todos
- [ ] Ações podem ser executadas com cálculo de modificadores
- [ ] Turnos funcionam corretamente
- [ ] Permissões são respeitadas

### 10.2 Performance
- [ ] Latência de movimento < 100ms
- [ ] WebSocket mantém conexão estável
- [ ] Canvas rende 60 FPS com 20+ tokens
- [ ] API responde em < 200ms

### 10.3 Segurança
- [ ] Validação de entrada em todos endpoints
- [ ] Verificação de permissões antes de ações
- [ ] XSS prevention
- [ ] CSRF protection

---

## 11. TECNOLOGIAS ESPECÍFICAS RECOMENDADAS

### Backend WebSocket
- **Option A**: Socket.io com Node.js server paralelo
- **Option B**: Ratchet (PHP WebSocket)
- **Option C**: Laravel Reverb (se mudar para Laravel)

### Canvas Library
- **Fabric.js**: Mais maduro, melhor suporte
- **Konva.js**: Mais moderno, melhor performance

### Real-time Sync
- Implementar otimistic updates no frontend
- Conflict resolution para edições simultâneas
- Vector de versão (versioning) para estado do canvas

---

## 12. EXEMPLO DE PAYLOAD WebSocket

```json
{
  "event": "token:move",
  "data": {
    "tokenId": "token_123",
    "x": 640,
    "y": 480,
    "campaignId": "campaign_456",
    "userId": "user_789",
    "timestamp": "2026-05-23T10:30:00Z"
  }
}
```

---

## 13. DIAGRAMA DE ENTIDADES (ER)

```
users (existente)
    │
    ├─── campaigns
    │       │
    │       ├─── campaign_participants
    │       │       └─── (user_id FK)
    │       │
    │       ├─── characters
    │       │       └─── tokens
    │       │
    │       ├─── whiteboards
    │       │       └─── tokens (FK)
    │       │
    │       ├─── actions
    │       │       ├─── actor_token_id (FK)
    │       │       └─── target_token_id (FK)
    │       │
    │       └─── turns
    │           └─── turn_order (JSON com token_ids)
    │
    ├─── characters
    │       └─── tokens
    │
    └─── created tokens/actions
```

---

## 14. PRÓXIMOS PASSOS

1. ✅ **Este documento**: Design e arquitetura
2. ⏳ **Code Design**: Gerar estrutura base do projeto
3. ⏳ **Migrations**: Criar todas as tabelas
4. ⏳ **Models & Controllers**: Implementar a lógica
5. ⏳ **Frontend**: Desenvolver componentes React/Vue
6. ⏳ **WebSocket**: Integrar sincronização
7. ⏳ **Testes**: Coverage de testes

---

## 15. NOTAS IMPORTANTES

- Manter compatibilidade com sistema de auth existente
- Usar padrões CakePHP (conventions over configuration)
- Implementar soft deletes onde apropriado
- Criar seeders para dados de teste
- Documentar API com OpenAPI/Swagger
- Implementar rate limiting para WebSocket
- Cache para queries frequentes (campanha, tokens)
- Logging detalhado de ações (audit trail)

---

**Documento pronto para Code Design gerar a arquitetura completa!**
