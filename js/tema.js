/* ==========================================================
   tema.js — ACESSIBILIDADE: modo claro/escuro e tamanho da fonte.
   Usado nas duas páginas. Guarda a escolha no localStorage.
   ========================================================== */
   const html     = document.documentElement;
   const btnTema  = document.getElementById("btn-tema");
   const btnMais  = document.getElementById("btn-mais");
   const btnMenos = document.getElementById("btn-menos");
   
   // ----- Tema: usa o salvo; se não houver, segue o do sistema -----
   let tema = localStorage.getItem("tema") ||
     (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
   
   function aplicarTema() {
     html.setAttribute("data-bs-theme", tema);          // o Bootstrap e o nosso CSS usam esse atributo
     btnTema.textContent = tema === "dark" ? "☀️ Modo claro" : "🌙 Modo escuro";
     btnTema.setAttribute("aria-pressed", tema === "dark");
   }
   btnTema.addEventListener("click", () => {
     tema = tema === "dark" ? "light" : "dark";
     localStorage.setItem("tema", tema);
     aplicarTema();
   });
   
   // ----- Fonte: porcentagem do tamanho padrão (entre 80% e 150%) -----
   let fonte = parseInt(localStorage.getItem("fonte")) || 100;
   
   function aplicarFonte() {
     html.style.fontSize = fonte + "%";                 // todo o site usa rem, então tudo acompanha
     localStorage.setItem("fonte", fonte);
   }
   btnMais.addEventListener("click",  () => { fonte = Math.min(150, fonte + 10); aplicarFonte(); });
   btnMenos.addEventListener("click", () => { fonte = Math.max(80,  fonte - 10); aplicarFonte(); });
   
   aplicarTema();
   aplicarFonte();