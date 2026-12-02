/* ==========================================================
   login.js — validação do formulário de login.
   ATENÇÃO: é só uma SIMULAÇÃO no navegador (não há servidor).
   ========================================================== */
   const form = document.getElementById("form-login");
   const msg  = document.getElementById("msg-login");
   
   // Checkbox "Mostrar senha": troca o tipo do campo
   document.getElementById("ver-senha").addEventListener("change", e => {
     document.getElementById("senha").type = e.target.checked ? "text" : "password";
   });
   
   form.addEventListener("submit", e => {
     e.preventDefault();
     form.classList.add("was-validated");               // mostra os erros do Bootstrap
     if (form.checkValidity()) {
       msg.className = "mt-3 alert alert-success";
       msg.textContent = "Login realizado (simulação).";
     } else {
       msg.className = "mt-3";
       msg.textContent = "";
     }
   });