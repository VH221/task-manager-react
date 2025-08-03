# Task Manager - Gerenciador de Tarefas Fullstack

Esse é um projeto pessoal que desenvolvi para praticar uma aplicação fullstack com React no frontend, Node.js + Express no backend e PostgreSQL como banco de dados. Ele funciona como um gerenciador de tarefas (To-Do List), onde é possível adicionar, editar, listar e excluir tarefas com status.

## Tecnologias utilizadas

- React (frontend)
- Node.js com Express (backend)
- PostgreSQL (banco de dados)
- API REST
- Git e GitHub para versionamento

## Como rodar o projeto

### Backend

1. Vá para a pasta `backend`  
2. Instale as dependências:  
   ```bash
   npm install
   ```
3. Configure o banco de dados no arquivo `src/database.js` com seu usuário e senha do PostgreSQL.
4. Execute esse script SQL para criar a tabela (exemplo usando psql ou qualquer cliente):

   ```sql
   CREATE TABLE tasks (
     id SERIAL PRIMARY KEY,
     title VARCHAR(100) NOT NULL,
     description TEXT,
     status VARCHAR(20) NOT NULL DEFAULT 'pendente'
   );
   ```
5. Inicie o servidor:  
   ```bash
   npm run dev
   ```

### Frontend

1. Vá para a pasta `frontend`  
2. Instale as dependências:  
   ```bash
   npm install
   ```
3. Inicie a aplicação:  
   ```bash
   npm start
   ```
4. A aplicação estará disponível em http://localhost:3000

## Observações

Esse projeto foi feito com fins de aprendizado, mas já conta com as principais funcionalidades de um sistema básico de tarefas. Ainda pretendo evoluí-lo com autenticação de usuário, filtros e melhorias na interface.
(Para os morcegos eu adicionei um modo dark para ajudar o uso um abraço)
