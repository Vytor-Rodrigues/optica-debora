/* =========================================================
   Débora Ribeiro — Visagista
   Para editar o WhatsApp, troque o número abaixo (só dígitos, com 55 + DDD).
   ========================================================= */
const WHATSAPP = "555196902333";

document.documentElement.classList.add("js");
document.getElementById("ano").textContent = new Date().getFullYear();

/* ---------- links de WhatsApp ---------- */
function linkWhats(texto) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}
function ligarWhats(raiz = document) {
  raiz.querySelectorAll("[data-whats]").forEach((a) => {
    a.href = linkWhats(a.dataset.whats);
    a.target = "_blank";
    a.rel = "noopener";
  });
}
ligarWhats();

/* ---------- cabeçalho e menu ---------- */
const cabecalho = document.getElementById("cabecalho");
const menu = document.getElementById("menu");
const menuBotao = document.getElementById("menu-botao");

const aoRolar = () => cabecalho.classList.toggle("rolou", window.scrollY > 30);
aoRolar();
window.addEventListener("scroll", aoRolar, { passive: true });

function fecharMenu() {
  menu.classList.remove("aberto");
  cabecalho.classList.remove("menu-aberto");
  menuBotao.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}
menuBotao.addEventListener("click", () => {
  const abrir = !menu.classList.contains("aberto");
  menu.classList.toggle("aberto", abrir);
  cabecalho.classList.toggle("menu-aberto", abrir);
  menuBotao.setAttribute("aria-expanded", String(abrir));
  document.body.style.overflow = abrir ? "hidden" : "";
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", fecharMenu));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharMenu(); });

/* menu ativo conforme a seção */
const links = [...menu.querySelectorAll("a")];
const secoes = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const obsMenu = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((a) => a.classList.toggle("ativo", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
secoes.forEach((s) => obsMenu.observe(s));

/* ---------- revelar ao rolar ---------- */
const obsRevelar = new IntersectionObserver((entradas) => {
  entradas.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("visivel"); obsRevelar.unobserve(en.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".revelar").forEach((el) => obsRevelar.observe(el));

/* =========================================================
   Seu rosto: formato + intenção → sugestões de armação
   ========================================================= */

/* desenhos de rosto (viewBox 0 0 80 100) */
const ROSTOS = {
  oval:       '<ellipse cx="40" cy="50" rx="27" ry="40"/>',
  redondo:    '<ellipse cx="40" cy="50" rx="33" ry="36"/>',
  quadrado:   '<rect x="9" y="14" width="62" height="72" rx="13"/>',
  alongado:   '<rect x="16" y="5" width="48" height="90" rx="20"/>',
  coracao:    '<path d="M9 32C9 12 22 7 40 7s31 5 31 25c0 26-16 46-31 61C25 78 9 58 9 32z"/>',
  losango:    '<path d="M40 5c8 10 24 28 30 42 1 3 1 5 0 8-6 14-22 30-30 40C32 85 16 69 10 55c-1-3-1-5 0-8C16 33 32 15 40 5z"/>',
};

/* desenhos de armação: só a lente esquerda (viewBox 0 0 200 70); a direita é espelhada */
const LENTES = {
  gatinho:     '<path d="M16 16 L88 22 Q93 24 90 36 Q85 60 56 60 Q31 60 24 42 Q19 30 16 16Z"/>',
  redonda:     '<circle cx="56" cy="38" r="28"/>',
  oval:        '<ellipse cx="56" cy="38" rx="33" ry="22"/>',
  quadrada:    '<rect x="22" y="16" width="66" height="44" rx="7"/>',
  retangular:  '<rect x="18" y="22" width="72" height="34" rx="6"/>',
  aviador:     '<path d="M20 20 Q55 12 90 20 Q92 46 72 58 Q52 66 35 56 Q18 44 20 20Z"/>',
  hexagonal:   '<path d="M32 14 L80 14 L92 38 L80 62 L32 62 L20 38Z"/>',
  oversized:   '<rect x="12" y="8" width="78" height="58" rx="16"/>',
  clubmaster:  '<path d="M22 22 L90 22 Q90 56 58 60 Q24 58 22 22Z"/><path d="M18 21 L92 21" stroke-width="8"/>',
  borboleta:   '<path d="M14 14 Q52 8 90 20 Q92 40 80 54 Q62 66 40 58 Q20 50 14 14Z"/>',
};
const NOMES_ARMACAO = {
  gatinho: "Gatinho", redonda: "Redonda", oval: "Oval", quadrada: "Quadrada",
  retangular: "Retangular", aviador: "Aviador", hexagonal: "Hexagonal",
  oversized: "Oversized", clubmaster: "Clubmaster", borboleta: "Borboleta",
};
function desenhoArmacao(tipo) {
  const lente = LENTES[tipo];
  return `<svg viewBox="0 0 200 70" aria-hidden="true">
    <g>${lente}</g>
    <g transform="translate(200 0) scale(-1 1)">${lente}</g>
    <path d="M89 30 Q100 22 111 30"/>
  </svg>`;
}

const FORMATOS = {
  oval: {
    nome: "Oval",
    desc: "Proporções equilibradas: testa um pouco mais larga que o queixo e linhas suaves. É o formato que aceita quase tudo — então a escolha passa a ser sobre estilo e mensagem.",
    armacoes: ["gatinho", "oversized", "hexagonal"],
    evite: "Armações muito maiores que a largura do rosto, que escondem a harmonia natural dos traços.",
  },
  redondo: {
    nome: "Redondo",
    desc: "Largura e comprimento parecidos, maçãs cheias e contornos curvos. Linhas retas e ângulos criam contraste e alongam o rosto.",
    armacoes: ["retangular", "quadrada", "gatinho"],
    evite: "Armações pequenas e totalmente redondas, que repetem a curva do rosto.",
  },
  quadrado: {
    nome: "Quadrado",
    desc: "Testa e maxilar largos e marcados, com ângulos bem definidos. Curvas suavizam e trazem leveza à expressão.",
    armacoes: ["redonda", "oval", "aviador"],
    evite: "Armações muito retas e angulosas, que reforçam o maxilar.",
  },
  alongado: {
    nome: "Alongado",
    desc: "Comprimento bem maior que a largura, com laterais mais retas. Armações com altura e presença equilibram o rosto na horizontal.",
    armacoes: ["oversized", "quadrada", "clubmaster"],
    evite: "Armações estreitas e baixas, que deixam o rosto ainda mais comprido.",
  },
  coracao: {
    nome: "Coração",
    desc: "Testa mais larga, queixo fino e delicado. A ideia é trazer peso para a parte de baixo e suavizar a linha da testa.",
    armacoes: ["aviador", "oval", "borboleta"],
    evite: "Armações com a parte de cima muito pesada ou enfeitada.",
  },
  losango: {
    nome: "Losango",
    desc: "Maçãs do rosto em destaque, com testa e queixo mais estreitos. Armações que acompanham as sobrancelhas valorizam o olhar e abrem a parte de cima.",
    armacoes: ["gatinho", "oval", "clubmaster"],
    evite: "Armações estreitas, que acentuam a largura das maçãs.",
  },
};

const INTENCOES = {
  autoridade:  { nome: "Autoridade",  dica: "Para transmitir autoridade, prefira acetato encorpado em tons escuros — preto, tartaruga escura, vinho — e linhas mais definidas." },
  leveza:      { nome: "Leveza",      dica: "Para transmitir leveza, aposte em metal fino, acetato translúcido ou tons claros e nude, com espessura delicada." },
  criatividade:{ nome: "Criatividade",dica: "Para transmitir criatividade, ouse na cor, nas mesclas e nos detalhes da haste — a armação pode ser o ponto focal do visual." },
  credibilidade:{ nome: "Credibilidade", dica: "Para transmitir credibilidade, busque tons neutros e clássicos, acabamento impecável e proporção certinha ao rosto — nada que distraia da sua fala." },
  delicadeza:  { nome: "Delicadeza",  dica: "Para transmitir delicadeza, escolha curvas suaves, tons rosados, dourados ou champanhe e armações finas." },
};

const estado = { formato: null, intencao: null };
const elFormatos = document.getElementById("formatos");
const elIntencoes = document.getElementById("intencoes");
const elResultado = document.getElementById("resultado");

Object.entries(FORMATOS).forEach(([chave, f]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "formato";
  b.dataset.chave = chave;
  b.setAttribute("aria-pressed", "false");
  b.innerHTML = `<svg viewBox="0 0 80 100" aria-hidden="true">${ROSTOS[chave]}</svg><span>${f.nome}</span>`;
  b.addEventListener("click", () => escolher("formato", chave, elFormatos));
  elFormatos.appendChild(b);
});
Object.entries(INTENCOES).forEach(([chave, i]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "intencao";
  b.dataset.chave = chave;
  b.setAttribute("aria-pressed", "false");
  b.textContent = i.nome;
  b.addEventListener("click", () => escolher("intencao", chave, elIntencoes));
  elIntencoes.appendChild(b);
});

function escolher(tipo, chave, grupo) {
  estado[tipo] = estado[tipo] === chave && tipo === "intencao" ? null : chave;
  grupo.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.chave === estado[tipo])));
  mostrarResultado();
  /* no celular o resultado fica abaixo das opções: leva a pessoa até ele */
  if (tipo === "formato" && window.matchMedia("(max-width: 900px)").matches) {
    elResultado.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function mostrarResultado() {
  if (!estado.formato) return;
  const f = FORMATOS[estado.formato];
  const i = estado.intencao ? INTENCOES[estado.intencao] : null;
  const msg = `Olá, Débora! Fiz o teste no site: meu rosto parece ${f.nome.toLowerCase()}` +
    (i ? ` e quero transmitir ${i.nome.toLowerCase()}` : "") +
    `. Posso te mandar uma foto para você analisar?`;

  elResultado.innerHTML = `
    <p class="resultado-sub">Rosto ${f.nome.toLowerCase()}</p>
    <h3 class="resultado-titulo">Armações que <em>conversam</em> com você</h3>
    <p class="resultado-desc">${f.desc}</p>
    <div class="armacoes">
      ${f.armacoes.map((a) => `<div class="armacao">${desenhoArmacao(a)}<span>${NOMES_ARMACAO[a]}</span></div>`).join("")}
    </div>
    <p class="resultado-sub">Com cuidado</p>
    <p class="resultado-evite">${f.evite}</p>
    ${i ? `<p class="resultado-sub">${i.nome}</p><p class="resultado-intencao">${i.dica}</p>`
        : `<p class="resultado-intencao"><em>Escolha também o que você quer transmitir para uma dica de cor e material.</em></p>`}
    <a class="botao botao-claro" data-whats="${msg.replace(/"/g, "&quot;")}" href="#">Mandar foto para a Débora</a>
  `;
  ligarWhats(elResultado);
}
