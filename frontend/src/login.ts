import "./navbar.js";
import { PAGES, ROLES, ROUTES, STORAGE_KEYS } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface Usuario {
  turma?: string | null;
  role?: { name: string } | null; 
}

const form = document.getElementById("form-login") as HTMLFormElement;
const campoEmail = document.getElementById("email") as HTMLInputElement;
const campoSenha = document.getElementById("senha") as HTMLInputElement;

form.addEventListener("submit", async (evento) => {
  evento.preventDefault();

  try {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.role);
    localStorage.removeItem(STORAGE_KEYS.turma);

    const login = await chamar<{ jwt: string }>(ROUTES.login, "POST", {
      identifier: campoEmail.value.trim(),
      password: campoSenha.value,
    });
    localStorage.setItem(STORAGE_KEYS.token, login.jwt);

    const eu = await chamar<Usuario>(ROUTES.me);
    
    const papel = (eu.role?.name ?? "").toLowerCase(); 
    
    if (papel !== ROLES.professor && papel !== ROLES.bibliotecaria) {
      throw new Error("Seu usuário não tem um perfil de acesso disponível.");
    }

    localStorage.setItem(STORAGE_KEYS.role, papel);
    localStorage.setItem(STORAGE_KEYS.turma, eu.turma ?? "");

    window.location.href = papel === ROLES.professor ? PAGES.minhaTurma : PAGES.livros;
  } catch (erro) {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.role);
    localStorage.removeItem(STORAGE_KEYS.turma);

    const mensagem = (erro as Error).message;
    mostrarMensagem(mensagem === "Invalid identifier or password" ? "E-mail ou senha inválidos." : mensagem, "danger");
  }
});
