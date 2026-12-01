import { useEffect, useState } from "react";

// Mesma chave do script do index.html, que aplica o tema antes do React carregar
const STORAGE_KEY = "portfolioTheme";
const lightQuery = "(prefers-color-scheme: light)";

// Escolha feita no botão, ou null se a pessoa nunca clicou
function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  return window.matchMedia(lightQuery).matches ? "light" : "dark";
}

// Tema do site: escolha salva ou, sem ela, o tema do sistema de quem visita
export function useTheme() {
  const [theme, setTheme] = useState(
    () => readSavedTheme() ?? systemTheme()
  );

  // O CSS troca as cores pelo atributo data-theme do <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Sem escolha salva, acompanha quando o sistema troca de tema com a página aberta
  useEffect(() => {
    const media = window.matchMedia(lightQuery);
    function handleChange(event) {
      if (!readSavedTheme()) setTheme(event.matches ? "light" : "dark");
    }
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Navegador sem localStorage: troca agora, mas não lembra na próxima visita
    }
  }

  return { theme, toggleTheme };
}
