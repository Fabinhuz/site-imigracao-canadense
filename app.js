// Site - Profissões Regulamentadas no Canadá
// Carrega o JSON de ocupações, renderiza cards e aplica filtros.

let ocupacoes = [];
const filtroBusca = document.getElementById("busca");
const filtroCategoria = document.getElementById("categoria");
const filtroProvincia = document.getElementById("provincia");
const filtroDemanda = document.getElementById("demanda");
const filtroRegulamentada = document.getElementById("regulamentada");
const grid = document.getElementById("grid");
const info = document.getElementById("info");
const btnLimpar = document.getElementById("limpar-filtros");

// Os dados vêm de js/data.js (variável global OCUPACOES), então não há fetch
// que falhe ao abrir o index.html diretamente no navegador (file://).
ocupacoes = OCUPACOES;

// Preenche selects de filtro com valores únicos
function preencherFiltros() {
  const categorias = [...new Set(ocupacoes.map(o => o.categoria))].sort();
  const provincias = [...new Set(ocupacoes.flatMap(o => Array.isArray(o.provincia) ? o.provincia : [o.provincia]))].sort();

  categorias.forEach(c => {
    const op = document.createElement("option");
    op.value = c;
    op.textContent = c;
    filtroCategoria.appendChild(op);
  });

  provincias.forEach(p => {
    const op = document.createElement("option");
    op.value = p;
    op.textContent = p;
    filtroProvincia.appendChild(op);
  });
}

// Aplica todos os filtros
function render() {
  const termo = filtroBusca.value.toLowerCase().trim();
  const cat = filtroCategoria.value;
  const prov = filtroProvincia.value;
  const dem = filtroDemanda.value;
  const reg = filtroRegulamentada.value;

  const filtrados = ocupacoes.filter(o => {
    const texto = `${o.ocupacao} ${o.ocupacao_en} ${o.orgao_regulador} ${o.certificacao}`.toLowerCase();
    const buscaOk = termo === "" || texto.includes(termo);
    const catOk = cat === "" || o.categoria === cat;
    const demOk = dem === "" || o.demanda === dem;
    const regOk = reg === "" || (reg === "sim" ? o.regulamentada === true : o.regulamentada === false);

    let provOk = true;
    if (prov !== "") {
      provOk = Array.isArray(o.provincia) ? o.provincia.includes(prov) : o.provincia === prov;
    }

    return buscaOk && catOk && demOk && regOk && provOk;
  });

  info.textContent = `${filtrados.length} ${filtrados.length === 1 ? "ocupação" : "ocupações"} encontrada(s)`;
  grid.innerHTML = "";

  if (filtrados.length === 0) {
    grid.innerHTML = `
      <div class="vazio">
        <p>Nenhuma ocupação encontrada com os filtros selecionados.</p>
      </div>`;
    return;
  }

  filtrados.forEach(o => {
    const card = document.createElement("article");
    card.className = "card";

    const demandaTag = `<span class="tag tag-${o.demanda.toLowerCase()}">${o.demanda}</span>`;
    const regulado = o.regulamentada
      ? `<span class="regulado sim">● Regulamentada</span>`
      : `<span class="regulado nao">○ Não regulamentada</span>`;

    const passosHTML = o.caminho_documentacao
      .map(p => `<li>${escapeHtml(p)}</li>`)
      .join("");

    const equivalenciaHTML = o.equivalencia_diploma
      ? `<h4>Equivalência / validação de diploma</h4><ul>${o.equivalencia_diploma.map(e => `<li>${escapeHtml(e)}</li>`).join("")}</ul>`
      : "";

    card.innerHTML = `
      <div class="topo">
        ${demandaTag}
        <span class="noc">${o.noc}</span>
      </div>
      <h3>${escapeHtml(o.ocupacao)}</h3>
      <p><strong>Categoria:</strong> ${escapeHtml(o.categoria)}</p>
      <p><strong>Província:</strong> ${Array.isArray(o.provincia) ? o.provincia.join(", ") : o.provincia}</p>
      <p><strong>Certificação:</strong> ${escapeHtml(o.certificacao)}</p>
      ${regulado}
      <div class="acoes">
        <button class="btn btn-outline btn-detalhes" data-id="${o.id}">Ver caminho</button>
        <a href="${escapeHtml(o.link_oficial)}" target="_blank" rel="noopener noreferrer" class="btn btn-primario">Fonte oficial</a>
      </div>

      <div class="detalhes" id="detalhes-${o.id}">
        ${equivalenciaHTML}
        <h4>Caminho da documentação</h4>
        <ul>${passosHTML}</ul>
        <div class="como-aplicar"><strong>Como aplicar:</strong> ${escapeHtml(o.como_aplicar)}</div>
        ${o.notas ? `<div class="como-aplicar" style="margin-top:0.5rem;"><strong>Nota:</strong> ${escapeHtml(o.notas)}</div>` : ""}
        <div class="link"><a href="${escapeHtml(o.link_oficial)}" target="_blank" rel="noopener noreferrer">→ Acessar fonte oficial</a></div>
      </div>
    `;

    const btn = card.querySelector(".btn-detalhes");
    const painel = card.querySelector(".detalhes");
    let aberto = false;
    btn.addEventListener("click", () => {
      aberto = !aberto;
      painel.classList.toggle("aberto", aberto);
      btn.textContent = aberto ? "Ocultar caminho" : "Ver caminho";
    });

    grid.appendChild(card);
  });
}

// Escapa HTML para evitar injeção de texto mal formado no JSON
function escapeHtml(texto) {
  if (!texto) return "";
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

// Limpa filtros
function limparFiltros() {
  filtroBusca.value = "";
  filtroCategoria.value = "";
  filtroProvincia.value = "";
  filtroDemanda.value = "";
  filtroRegulamentada.value = "";
  render();
}

// Inicializa
document.addEventListener("DOMContentLoaded", () => {
  preencherFiltros();
  render();
  filtroBusca.addEventListener("input", render);
  filtroCategoria.addEventListener("change", render);
  filtroProvincia.addEventListener("change", render);
  filtroDemanda.addEventListener("change", render);
  filtroRegulamentada.addEventListener("change", render);
  btnLimpar.addEventListener("click", limparFiltros);
});
