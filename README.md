
# Avaliação 2 – Frameworks Modernos para Desenvolvimento de Sistemas

## Universidade do Estado de Mato Grosso – UNEMAT
**Disciplina:** Frameworks Modernos para Desenvolvimento de Sistemas  
**Curso:** Sistemas de Informação – Campus de Sinop

## Integrantes do Grupo
- João Victor dos Santos
- Vinicius Lanaro Greco
- Victor Antônio Nunes

## Descrição do Sistema

Sistema web com autenticação de usuários via Firebase Authentication.  
Usuários podem se registrar, fazer login e acessar uma área protegida.  
O backend possui uma rota segura que verifica o token JWT do Firebase.  
Front-end construído com Vue.js 3 (Composition API), Vuetify e Pinia.  
Back-end em Express.js com integração simulada com SQLite (pode ser adaptado para MySQL facilmente).

---

## Funcionalidades
- Cadastro e login com Firebase Authentication
- Rotas públicas (login, cadastro) e privadas (dashboard)
- Proteção de rotas com middleware JWT
- Armazenamento de estado global com Pinia
- Interface moderna com Vuetify
- Backend Express com verificação de token e API REST

---

## Instalação e Execução

### 🔧 Backend

1. Acesse a pasta `backend`
2. Instale as dependências:
```bash
npm install
```

3. Cole seu arquivo real de `firebase-admin.json` no lugar do exemplo

4. Execute o servidor:
```bash
node index.js
```

---

### 🖥️ Frontend

1. Acesse a pasta `frontend`
2. Instale as dependências:
```bash
npm install
```

3. Inicie a aplicação:
```bash
npm run dev
```

---

## Observações Finais

- O projeto está preparado para conectar ao MySQL futuramente (atualmente com SQLite simulado).
- O Firebase Authentication deve estar ativo no console do Firebase com Email/Senha habilitado.
