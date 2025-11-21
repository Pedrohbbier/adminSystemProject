# Sistema de Gerenciamento de Usuários

Um sistema completo de gerenciamento de usuários com autenticação JWT, desenvolvido com Laravel (Backend) e Vue 3 + Quasar 2 (Frontend).

## Funcionalidades

### Backend (Laravel)
- Autenticação JWT usando tymon/jwt-auth
- Operações CRUD de usuários com controle de acesso baseado em funções
- Sistema de funções (Admin/Usuário)
- Seeders de banco de dados com dados de exemplo
- Job de fila para emails de boas-vindas
- Arquitetura de API RESTful
- Padrão DTO para segurança de tipos
- Camada de serviço para lógica de negócio

### Frontend (Vue 3 + Quasar 2)
- Página de login com validação
- Dashboard página inicial
- Gerenciamento completo de usuários (Criar, Ler, Atualizar, Deletar)
- UI baseada em funções (ações exclusivas para Admin)
- Rotas protegidas com guardas de autenticação
- Design responsivo com componentes Quasar

## Stack de Tecnologia

- **Backend**: Laravel 11, PHP 8.2, MySQL 8.0, Redis
- **Frontend**: Vue 3, Quasar 2, Pinia, Axios
- **Autenticação**: JWT (tymon/jwt-auth)
- **Containerização**: Docker, Docker Compose

## Pré-requisitos

- Docker
- Git

## Início Rápido

### 1. Clone o repositório

```bash
git clone <url-do-repositório>
cd adminSystemProject
```

### 2. Configurar Arquivos de Ambiente

#### Backend (.env)

```bash
# Copiar arquivo de exemplo
cp backend/.env.example backend/.env
```

Edite o arquivo `backend/.env` com as seguintes configurações (podem ser alteradas dependendo o cenário):

```env
APP_NAME="User Management System"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost

LOG_CHANNEL=stack
LOG_DEPRECATIONS_CHANNEL=null
LOG_LEVEL=debug

DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=laravel
DB_USERNAME=laravel
DB_PASSWORD=laravel

BROADCAST_DRIVER=log
CACHE_DRIVER=file
FILESYSTEM_DISK=local
QUEUE_CONNECTION=sync
SESSION_DRIVER=file
SESSION_LIFETIME=120

MEMCACHED_HOST=127.0.0.1

REDIS_HOST=redis
REDIS_PASSWORD=null
REDIS_PORT=6379

MAIL_MAILER=smtp
MAIL_HOST=mailhog
MAIL_PORT=1025
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_ENCRYPTION=null
MAIL_FROM_ADDRESS="noreply@usermanagement.com"
MAIL_FROM_NAME="${APP_NAME}"

AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=us-east-1
AWS_BUCKET=
AWS_USE_PATH_STYLE_ENDPOINT=false

PUSHER_APP_ID=
PUSHER_APP_KEY=
PUSHER_APP_SECRET=
PUSHER_HOST=
PUSHER_PORT=443
PUSHER_SCHEME=https
PUSHER_APP_CLUSTER=mt1

VITE_APP_NAME="${APP_NAME}"
VITE_PUSHER_APP_KEY="${PUSHER_APP_KEY}"
VITE_PUSHER_HOST="${PUSHER_HOST}"
VITE_PUSHER_PORT="${PUSHER_PORT}"
VITE_PUSHER_SCHEME="${PUSHER_SCHEME}"
VITE_PUSHER_APP_CLUSTER="${PUSHER_APP_CLUSTER}"

MYSQL_DATABASE=laravel
MYSQL_USER=laravel
MYSQL_PASSWORD=laravel
MYSQL_ROOT_PASSWORD=root

PMA_HOST=mysql
PMA_PORT=3306
PMA_USER=root
PMA_PASSWORD=root

MYSQL_DATABASE=laravel
MYSQL_USER=laravel
MYSQL_PASSWORD=laravel
MYSQL_ROOT_PASSWORD=root

PMA_HOST=mysql
PMA_PORT=3306
PMA_USER=root
PMA_PASSWORD=root

JWT_SECRET=
```

#### Frontend (.env)

```bash
# Copiar arquivo de exemplo
cp frontend/.env.example frontend/.env
```

O arquivo `frontend/.env` será criado.

Edite o arquivo `backend/.env` com as seguintes configurações (podem ser alteradas dependendo o cenário):

```env
VITE_API_URL=http://localhost:8000/api
```

### 3. Iniciar com Docker Compose

```bash
# Iniciar todos os serviços
docker compose up -d

# Verificar se todos os containers estão rodando
docker compose ps

# Ver logs
docker compose logs -f

# Ver logs de serviço específico
docker compose logs -f backend
docker compose logs -f mysql
```

### 4. Configurar Backend

```bash
# Acessar container do backend
docker compose exec backend bash

# Instalar dependências (se necessário)
composer install

# Gerar chave da aplicação
php artisan key:generate

# Gerar secret do JWT
php artisan jwt:secret

# Executar migrations
php artisan migrate

# Popular banco de dados com usuários de exemplo
php artisan db:seed

# Iniciar queue worker (em outro terminal)
docker compose exec backend php artisan queue:work
```

### 5. Verificar Frontend

O frontend já está configurado no Docker Compose e será iniciado automaticamente:

```bash
# O frontend será iniciado automaticamente com docker compose up -d
# Para ver os logs:
docker compose logs -f frontend
```

O frontend estará disponível em: **http://localhost:5173**

**Para trabalhar no frontend manualmente:**
```bash
# Entrar no container do frontend
docker compose exec frontend sh

# Dentro do container:
npm install  # Se necessário
npm run dev
```

## 🐳 Trabalhando com Docker Containers

### Arquitetura do Projeto

Este projeto usa **containers Docker** para todos os serviços:

- **Backend (Docker)**: PHP 8.2 + Laravel + Composer rodando em container
- **Frontend (Docker)**: Node.js 20 + Vue 3 + TypeScript rodando em container
- **MySQL**: Banco de dados MySQL 8.0
- **Redis**: Cache e filas
- **MailHog**: Servidor de email para testes

### Como Trabalhar no Backend (PHP/Laravel)

O backend roda em Docker. Para trabalhar com ele:

```bash
# Entrar no container do backend
docker compose exec backend bash

# Dentro do container, você pode executar:
# (já estará em /app por padrão)
php artisan migrate
php artisan tinker
composer install
composer require pacote/nome
```

**Ou executar comandos diretamente sem entrar no container:**
```bash
docker compose exec backend php artisan migrate
docker compose exec backend composer install
docker compose exec backend php artisan route:list
```

### Como Trabalhar no Frontend (Node.js/Vue/TypeScript)

O frontend roda em Docker:

```bash
# Entrar no container do frontend
docker compose exec frontend sh

# Dentro do container:
cd /app
npm install
npm run dev
npm run build
```

**Ou executar comandos diretamente sem entrar no container:**
```bash
docker compose exec frontend npm install
docker compose exec frontend npm run dev
docker compose exec frontend npm run build
```

### 6. Acessar a aplicação

- **Frontend**: http://localhost:5173
- **API Backend**: http://localhost:8000
- **MailHog** (Interface de emails): http://localhost:8025
- **phpMyAdmin**: http://localhost:8081

### 7. Visualizar Emails com MailHog

O **MailHog** é um servidor de email de teste que captura todos os emails enviados pela aplicação durante o desenvolvimento. Isso permite testar funcionalidades de email sem enviar emails reais.

#### Como usar:

1. **Acesse a interface do MailHog:**
   - Abra seu navegador e acesse: **http://localhost:8025**

2. **Envie emails pela aplicação:**
   - Ao criar um novo usuário, um email de boas-vindas será enviado automaticamente
   - Todos os emails enviados pela aplicação aparecerão no MailHog

3. **Visualize os emails capturados:**
   - Na interface do MailHog, você verá uma lista de todos os emails enviados
   - Clique em qualquer email para ver:
     - **Remetente** e **Destinatário**
     - **Assunto**
     - **Conteúdo completo** (HTML e texto)
     - **Headers** e informações técnicas

### 8. Credenciais Padrão

**Usuário Admin:**
- Email: admin@teste.com
- Senha: 123456

**Usuários Regulares:**
- Email: user1@teste.com / Senha: 123456
- Email: user2@teste.com / Senha: 123456

## Endpoints da API

### Autenticação
- `POST /api/auth/login` - Login de usuário
- `POST /api/auth/logout` - Logout de usuário
- `GET /api/auth/me` - Obter usuário autenticado
- `POST /api/auth/refresh` - Renovar token JWT

### Usuários (Protegido)
- `GET /api/users` - Listar todos os usuários (Apenas Admin)
- `GET /api/users/stats` - Obter estatísticas de usuários
- `GET /api/users/{id}` - Obter detalhes do usuário
- `POST /api/users` - Criar usuário (Apenas Admin)
- `PUT /api/users/{id}` - Atualizar usuário (Apenas Admin)
- `DELETE /api/users/{id}` - Deletar usuário (Apenas Admin)