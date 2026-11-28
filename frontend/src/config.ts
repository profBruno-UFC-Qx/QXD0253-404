/**Endereço do Strapi*/
export const API_URL = "http://localhost:1337";

/**Rotas da API*/
export const ROUTES = {
  login: "/api/auth/local",
  me: "/api/users/me?populate=role",

  catalogo: "/api/catalogo",

  livros: "/api/livros",
  livrosLista: "/api/livros?sort=titulo&pagination[pageSize]=100",

  minhaTurma: "/api/emprestimos/minha-turma",
} as const;

export const ROLES = {
  bibliotecaria: "bibliotecaria",
  professor: "professor",
} as const;

export const STORAGE_KEYS = {
  token: "jwt",
  role: "role",
} as const;

export const PAGES = {
  catalogo: "index.html",
  login: "login.html",
  livros: "livros.html",
  alunos: "alunos.html",
  emprestimos: "emprestimos.html",
  minhaTurma: "professor.html",
} as const;
