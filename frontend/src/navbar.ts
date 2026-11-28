import { PAGES, STORAGE_KEYS } from "./config.js";

export function papelAtual(): string {
  if (!localStorage.getItem(STORAGE_KEYS.token)) return "visitante";
  return localStorage.getItem(STORAGE_KEYS.role) ?? "visitante";
}

export function exigirPapel(permitido: string): boolean {
  if (papelAtual() !== permitido) {
    window.location.href = PAGES.login;
    return false;
  }
  return true;
}

const papel = papelAtual();

document.querySelectorAll<HTMLElement>("[data-papel]").forEach((item) => {
  const permitidos = (item.dataset.papel ?? "").split(" ");
  item.hidden = !permitidos.includes(papel);
});

document.getElementById("btn-sair")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEYS.token);
  localStorage.removeItem(STORAGE_KEYS.role);
  window.location.href = PAGES.login;
});