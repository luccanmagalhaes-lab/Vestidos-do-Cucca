/* ==========================================================
   principal.js — catálogo: cartões, filtros das abas,
   upload de foto e formulário de contato.
   ========================================================== */

// ----- Elementos da página -----
const lista        = document.getElementById("lista-vestidos");
const busca        = document.getElementById("busca");
const filtroCat    = document.getElementById("filtro-categoria");
const precoMax     = document.getElementById("preco-max");
const saidaPreco   = document.getElementById("saida-preco");
const semResultado = document.getElementById("sem-resultado");
const formVestido  = document.getElementById("form-vestido");
const formContato  = document.getElementById("form-contato");

// Número do WhatsApp da loja (55 + DDD + número, só dígitos). TROQUE pelo real.
const WHATSAPP = "5561900000000";

// ----- Imagem reserva: vestido desenhado em SVG com a cor do produto -----
function vestidoSVG(cor) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400">
    <rect width="300" height="400" fill="#f7f5f6"/>
    <path d="M125 70 L175 70 L170 160 L235 360 L65 360 L130 160 Z" fill="${cor}"/>
    <path d="M125 70 L135 30 M175 70 L165 30" stroke="${cor}" stroke-width="6" fill="none"/>
    <rect x="128" y="150" width="44" height="10" fill="rgba(255,255,255,.35)"/></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// ----- 459.9 -> R$ 459,90 -----
const formatarPreco = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

// ----- Cria o cartão de UM vestido -----
function criarCard(v) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-lg-4";
  col.innerHTML = `
    <article class="card card-vestido">
      <img>
      <div class="card-body">
        <span class="categoria"></span>
        <h3 class="card-title h5 mt-1"></h3>
        <p class="preco"></p>
        <a class="btn btn-rosa btn-sm" target="_blank" rel="noopener">Tenho interesse</a>
      </div>
    </article>`;

  // textContent (e não innerHTML) evita injetar HTML vindo do formulário
  col.querySelector(".categoria").textContent = v.categoria;
  col.querySelector(".card-title").textContent = v.nome;
  col.querySelector(".preco").textContent = formatarPreco(v.preco);
  col.querySelector("a").href =
    `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(`Olá! Tenho interesse no ${v.nome}.`);

  // Foto com texto alternativo (WCAG); se não carregar, usa o desenho SVG
  const img = col.querySelector("img");
  img.alt = `${v.nome}, vestido ${v.categoria.toLowerCase()}`;
  img.onerror = () => { img.onerror = null; img.src = vestidoSVG(v.cor); };
  img.src = v.imagem;
  return col;
}

// ----- Aplica os 3 filtros (nome + categoria + preço) e desenha a lista -----
function mostrarVestidos() {
  const texto = busca.value.toLowerCase().trim();
  const cat   = filtroCat.value;
  const max   = Number(precoMax.value);
  saidaPreco.textContent = formatarPreco(max);

  const filtrados = produtos.filter(v =>
    v.nome.toLowerCase().includes(texto) &&
    (cat === "todas" || v.categoria === cat) &&
    v.preco <= max
  );

  lista.innerHTML = "";
  filtrados.forEach(v => lista.appendChild(criarCard(v)));
  semResultado.hidden = filtrados.length > 0;
}

// ----- Upload: adiciona vestido novo com a foto escolhida -----
formVestido.addEventListener("submit", e => {
  e.preventDefault();
  const leitor = new FileReader();
  leitor.onload = () => {
    produtos.push({
      id: Date.now(),
      nome: document.getElementById("nome").value,
      categoria: document.getElementById("categoria").value,
      preco: parseFloat(document.getElementById("preco").value),
      cor: "#b3124f",
      imagem: leitor.result            // foto em base64
    });
    precoMax.max = Math.max(precoMax.max, Math.ceil(produtos.at(-1).preco / 10) * 10); // garante que o novo apareça
    formVestido.reset();
    mostrarVestidos();
    document.getElementById("catalogo").scrollIntoView();
  };
  leitor.readAsDataURL(document.getElementById("foto").files[0]);
});

// ----- Contato: valida e mostra confirmação (simulação, sem servidor) -----
formContato.addEventListener("submit", e => {
  e.preventDefault();
  formContato.classList.add("was-validated");
  const msg = document.getElementById("msg-contato");
  if (formContato.checkValidity()) {
    msg.className = "col-12 alert alert-success";
    msg.textContent = "Mensagem enviada! Responderemos em breve.";
    formContato.reset();
    formContato.classList.remove("was-validated");
  }
});

// ----- Eventos dos filtros e primeira renderização -----
[busca, filtroCat, precoMax].forEach(el => el.addEventListener("input", mostrarVestidos));
mostrarVestidos();