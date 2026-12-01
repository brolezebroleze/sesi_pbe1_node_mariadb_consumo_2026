# Registro de Consumo de Energia

## Descrição
API para o SESI registrar equipamentos e locais, acompanhar o consumo energético e identificar desperdícios.

### Funcionalidades
- [RF001] CRUD de usuários
- [RF002] Login
- [RF003] CRUD de consumo
- [RF004] Resumo: média de consumo de energia em kwh

## Diagrama de Classes
![Diagrama de Classes](./docs/diagrama_classes.png)

## MER DER
![MER DER](./docs/der_energia.png)

## Tecnologias
- Node.js
- Express
- MariaDB (XAMPP)
- mysql2
- cors
- dotenv

## Estrutura
```
backend_energia/
├── db/script.sql
├── docs/
├── src/
│   ├── config/db.js
│   ├── controllers/
│   ├── models/
│   └── routes/
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

## Passo a passo para testar
1. Instale o [Node.js](https://nodejs.org) e o XAMPP.
2. No XAMPP, inicie o **MySQL**.
3. Execute o arquivo `db/script.sql` (Shell, phpMyAdmin ou HeidiSQL). Ele apaga e recria o banco `gestao_consumo`.
4. No terminal, dentro da pasta do projeto:
```bash
npm install
npm run dev
```
5. Se o seu banco tiver senha ou outra porta, copie `.env.example` para `.env` e ajuste.
6. No Insomnia ou Postman, importe `docs/colecao_testes.json` e execute as requisições na ordem.

> Os ids `4` (usuário) e `6` (consumo) valem para um banco recém-criado pelo script. Se forem diferentes, ajuste a URL.
>
> Os usuários do script usam a senha `senha123`.

## Rotas
Endereço base: `http://localhost:3000`

| Ação | Método | Rota | Body (JSON) |
|---|---|---|---|
| Cadastrar usuário | `POST` | `/usuarios/cadastrar` | `{"nome": "Maria Silva", "email": "maria@email.com", "senha": "123456"}` |
| Login | `POST` | `/usuarios/login` | `{"email": "maria@email.com", "senha": "123456"}` |
| Listar usuários | `GET` | `/usuarios/listar` | - |
| Buscar usuário | `GET` | `/usuarios/buscar/4` | - |
| Atualizar usuário | `PATCH` | `/usuarios/atualizar/4` | `{"nome": "Maria Silva Santos"}` |
| Excluir usuário | `DELETE` | `/usuarios/excluir/4` | - |
| Cadastrar (consumo) | `POST` | `/consumos/cadastrar` | `{"usuarioId": 1, "local": "Laboratório 3", "equipamento": "Computador", "consumoKwh": 52.3, "mesReferencia": "2026-10", "status": "Normal"}` |
| Listar (consumo) | `GET` | `/consumos/listar` | - |
| Buscar (consumo) | `GET` | `/consumos/buscar/6` | - |
| Atualizar (consumo) | `PATCH` | `/consumos/atualizar/6` | `{"status": "Elevado"}` |
| Excluir (consumo) | `DELETE` | `/consumos/excluir/6` | - |
| Resumo (consumo) | `GET` | `/consumos/resumo` | - |

Resposta do resumo com os dados iniciais do script:
```json
{ "mediaConsumoKwh": 118.42 }
```

## Prints dos testes

### Usuários

**Cadastrar usuário**

![Cadastrar usuário](./docs/cadastrar.png)

**Login**

![Login](./docs/login.png)

**Listar usuários**

![Listar usuários](./docs/listar.png)

**Buscar usuário**

![Buscar usuário](./docs/buscar.png)

**Atualizar usuário**

![Atualizar usuário](./docs/patch.png)

**Excluir usuário**

![Excluir usuário](./docs/delete.png)

### Consumo

**Cadastrar consumo**

![Cadastrar consumo](./docs/cadastrarconsumo.png)

**Listar consumos**

![Listar consumos](./docs/listarconsumo.png)

**Buscar consumo**

![Buscar consumo](./docs/buscarconsumo.png)

**Atualizar consumo**

![Atualizar consumo](./docs/atualizarconsumo.png)

**Excluir consumo**

![Excluir consumo](./docs/deleteconsumo.png)

**Resumo (média de consumo)**

![Resumo (média de consumo)](./docs/consumomedio.png)
