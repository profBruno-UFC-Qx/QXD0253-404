/**Endereço do Strapi*/
export const API_URL = "http://localhost:1337";
/**Rotas da API*/
export const ROUTES = {
    login: "/api/auth/local",
    me: "/api/users/me?populate=role",
    catalogo: "/api/livros?sort=titulo&pagination[pageSize]=100",
    livros: "/api/livros",
    livrosLista: "/api/livros?sort=titulo&pagination[pageSize]=100",
    alunos: "/api/alunos",
    alunosLista: "/api/alunos?sort=nome&pagination[pageSize]=100",
    emprestimos: "/api/emprestimos",
};
export const ROLES = {
    bibliotecaria: "bibliotecaria",
    professor: "professor",
};
export const STORAGE_KEYS = {
    token: "jwt",
    role: "role",
    turma: "turma",
};
export const PAGES = {
    catalogo: "index.html",
    login: "login.html",
    livros: "livros.html",
    alunos: "alunos.html",
    emprestimos: "emprestimos.html",
    minhaTurma: "professor.html",
};
