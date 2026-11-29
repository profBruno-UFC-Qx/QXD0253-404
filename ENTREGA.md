# :package: Entrega Final

## :computer: Como executar o projeto

**Pré-requisitos:** Node.js LTS (versões 22 a 26), npm e Python 3.

Suba primeiro o backend e depois o frontend.

**1. Backend (Strapi, porta 1337)**

```bash
cd backend
npm install     
cp .env.example .env
npm run develop
```

- Painel de administração: http://localhost:1337/admin
- API: http://localhost:1337/api

**2. Frontend (porta 3000)**

```bash
cd frontend
npm install
npx tsc                     
python3 -m http.server 3000  
```

Abra http://localhost:3000.

## :key: Credenciais de acesso para teste

Na tela de login, use o e-mail e a senha.

| Papel | Usuário | E-mail | Senha |
| --- | --- | --- | --- |
| Bibliotecária | maria_leticia | biblioteca@biblio.com | 123456 |
| Professor | john_lemon | professor@biblio.com | 123456 |
| Administrador do Strapi (`/admin`) | | viniciusilva.m23@gmail.com | AaBb1234$ |
| Visitante | não precisa de login (acessa só o Catálogo) | | |

## :robot: Uso de ferramentas de Inteligência Artificial

Sim, usamos ferramentas de IA no desenvolvimento.

- Claude e DeepSeek. Planejamento do passo a passo do trabalho, entender relações e erros do Strapi (permitir papeis verem roles), gerar a base de partes do código (controller de livros e telas de login, alunos e empréstimos). O código gerado foi adaptado, testado e revisado. Essas ferramentas se utilizadas corretamente aumentam muito a produtividade e aprendizado.

## :construction: Maiores dificuldades encontradas

- **Permissões por papel no Strapi:** configurar o que cada papel (Public, Bibliotecária e Professor) pode acessar e fazer o front descobrir quem está logado, tive que fazer os papeis enxergarem role.

- **Lógica de controllers customizados (impedir exclusão e tratar erros):** Foi bem complicado fazer o backend barrar a exclusão de um aluno que ainda estava com um livro e fazer algumas telas trocarem null por aluno excluído.

- **Integrar front e back da equipe:** o front foi feito antes do backend existir, então depois ajustamos as rotas.

## :warning: Limitações conhecidas

- O prazo de devolução é fixo em 7 dias a partir do empréstimo.
- A regra de exemplares é aplicada só na tela (a lista de livros do empréstimo mostra apenas os disponíveis); a API em si não bloqueia um empréstimo sem exemplar.
- O filtro de turma do professor é feito no front, usando a turma cadastrada no usuário dele.
- Bibliotecária e professor são criados pelo painel do Strapi.

<!-- kit:fim-secoes-genericas -->

## :desktop_computer: Tecnologias e bibliotecas utilizadas

- **Frontend:** HTML, CSS, Bootstrap e TypeScript, compilado com `tsc` para módulos JavaScript em `frontend/dist`.
- **Backend:** Strapi (Node.js), API REST.
- **Banco de dados:** SQLite padrão do Strapi.
- **Controle de versão:** Git e GitHub.