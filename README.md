# 👗 Célia Neves · Vestidos de Festa

Site de catálogo para a loja de vestidos de festa **Célia Neves**, feito com HTML, CSS e JavaScript para a disciplina de **Desenvolvimento de Interfaces** (Prof. Dr. Felipe Batista da Silva, 2/2026).

---

## 🎤 Pitch

**O problema.** Quem procura um vestido para casamento, formatura ou festa quer três coisas: ver os modelos, achar o certo sem perder tempo e conversar com quem entende do assunto. Muitas lojas pequenas ainda dependem só de fotos soltas em rede social, sem filtro, sem preço organizado e sem um caminho claro até a compra.

**A solução.** O site da Célia Neves reúne a coleção em um só lugar. A cliente pesquisa por **nome, categoria ou preço**, vê cada vestido em um cartão com foto e valor, e com **um clique** chama a loja no WhatsApp com a mensagem já pronta, citando o modelo escolhido. Depois é só marcar a prova.

**O diferencial.**
- **Fácil de usar:** catálogo com abas de pesquisa e filtros que funcionam juntos.
- **Para todo mundo:** modo claro/escuro, fonte ajustável e contraste que atende ao padrão **WCAG AA**.
- **Fácil de manter:** a loja adiciona um vestido novo enviando a foto por um formulário.
- **Identidade própria:** paleta em tons de rosa, que transmite elegância, delicadeza e cuidado.

**Em uma frase:** *o caminho mais curto entre o vestido certo e a festa especial.*

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| Carrossel | 3 destaques da coleção (longos, madrinhas e curtos) |
| Abas de pesquisa | Busca por nome, categoria e preço máximo |
| Cartões | Foto, categoria, preço e botão "Tenho interesse" (WhatsApp) |
| Cartões explicativos | "Como funciona" em 3 passos |
| Adicionar vestido | Formulário com upload de foto |
| Contato | Formulário com validação e mensagem de confirmação |
| Login | Página de entrada com validação |
| Acessibilidade | Modo claro/escuro, fonte maior/menor, link "pular conteúdo", foco visível |
| Rodapé | Contato e links úteis |

> ⚠️ **Login e contato são simulações no navegador.** Não existe servidor: nenhum dado é enviado ou guardado. Os vestidos adicionados pelo formulário somem ao recarregar a página.

---

## 🛠️ Tecnologias

- **HTML5** (estrutura semântica)
- **CSS3** (variáveis de cor, modo escuro, layout responsivo)
- **JavaScript** (filtros, upload de imagem, tema, validação)
- **Bootstrap 5.3** (framework CSS: grid, abas, carrossel e formulários)
- **Google Fonts** (Playfair Display e Poppins)

---

## 📁 Estrutura

```
celia-neves/
├── index.html          → página principal
├── login.html          → página de login (simulada)
├── css/
│   └── estilo.css      → cores, modo claro/escuro, layout, acessibilidade
├── js/
│   ├── produtos.js     → dados dos vestidos
│   ├── tema.js         → modo claro/escuro e tamanho da fonte
│   ├── principal.js    → cartões, filtros, upload de foto e contato
│   └── login.js        → validação do login
└── imagens/            → vestido1–6.jpg e carrossel1–3.jpg
```

---

## ▶️ Como rodar

1. Baixe ou clone o repositório.
2. Mantenha as pastas `css/`, `js/` e `imagens/` ao lado do `index.html`.
3. Abra o `index.html` no navegador. Não precisa instalar nada.
4. Para trocar as imagens, substitua os arquivos em `imagens/` mantendo os mesmos nomes.
5. Para trocar o WhatsApp da loja, edite a constante `WHATSAPP` em `js/principal.js`.

**Publicar no GitHub Pages:** no repositório, vá em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

---

## 🎨 Paleta e acessibilidade

| Papel | Claro | Escuro |
|---|---|---|
| Fundo | `#ffffff` | `#1c1b1d` |
| Texto | `#2b2b2b` | `#f1eef0` |
| Marca (rosa) | `#b3124f` | `#f48fb1` |
| Cartões | `#f7f5f6` | `#2a282b` |

Razões de contraste medidas (mínimo WCAG AA: 4,5:1):

| Combinação | Claro | Escuro |
|---|---|---|
| Texto / fundo | 14,16:1 | 14,89:1 |
| Rosa / fundo | 6,74:1 | 7,69:1 |
| Texto secundário / fundo | 6,76:1 | 8,24:1 |
| Rosa / cartão | 6,21:1 | 6,55:1 |

Outras medidas de acessibilidade: texto alternativo nas imagens, rótulos em todos os campos, foco visível por teclado, `aria-live` nas mensagens de resultado e respeito à preferência de reduzir animações.

---

## 🔨 Construção passo a passo

*(Escreva aqui, com as suas palavras, como você construiu o site: planejamento, escolha das cores, estrutura HTML, estilos, scripts, testes e dificuldades.)*

---

## 🤖 Créditos e uso de IA

- Código-base, ilustrações dos vestidos e rascunho deste README gerados com auxílio do **Claude (Anthropic)**.
- As imagens são **ilustrações**, não fotografias. Podem ser trocadas por fotos reais da loja.

---

## 👤 Autor

**Seu nome** · RA: `00000000`
Desenvolvimento de Interfaces · 2/2026
