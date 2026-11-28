import { API_URL, STORAGE_KEYS } from "./config.js";

export async function chamar<T>(caminho: string, metodo = "GET", corpo?: unknown): Promise<T> {
  const token = localStorage.getItem(STORAGE_KEYS.token);

  const resposta = await fetch(API_URL + caminho, {
    method: metodo,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: corpo ? JSON.stringify(corpo) : undefined,
  });

  if (resposta.status === 204) return undefined as T;

  const dados = await resposta.json().catch(() => null);
  if (!resposta.ok) {
    throw new Error(dados?.error?.message ?? "Erro " + resposta.status);
  }
  return dados as T;
}

//mostra mensagem no <div id="mensagem"> da página
export function mostrarMensagem(texto: string, tipo: "success" | "danger" | "warning"): void {
  const area = document.getElementById("mensagem");
  if (!area) return;
  const alerta = document.createElement("div");
  alerta.className = "alert alert-" + tipo;
  alerta.textContent = texto;
  area.replaceChildren(alerta);
}