const imageBase = "imagenes de productos dxn app/";

const ranks = [
  { id: "6", label: "6%", rate: 0.06 },
  { id: "9", label: "9%", rate: 0.09 },
  { id: "12", label: "12%", rate: 0.12 },
  { id: "15", label: "15%", rate: 0.15 },
  { id: "18", label: "18%", rate: 0.18 },
  { id: "21", label: "21%", rate: 0.21 },
  { id: "25", label: "25% AS", rate: 0.25 },
  { id: "27", label: "27%", rate: 0.27 },
  { id: "29", label: "29%", rate: 0.29 },
  { id: "31", label: "31% Ruby", rate: 0.31 },
  { id: "33", label: "33%", rate: 0.33 },
  { id: "35", label: "35%", rate: 0.35 },
  { id: "37", label: "37% SD", rate: 0.37 },
];

const products = [
  product("cocozhi", "Cocozhi", "Café", 6, 38100, "Cocozhi.webp"),
  product("zhi-mocha", "Zhi Mocha", "Café", 5, 32700, "Zhi Mocha.webp"),
  product("lingzhi", "Lingzhi Black Coffee", "Café", 4.6, 28300, "Lingzhi Black Coffee.webp"),
  product("morinzhi", "Morinzhi", "Bebidas", 5.5, 27300, "DXN Morinzhi.webp"),
  product("rg-gl-90", "RG / GL 90 cápsulas", "Suplementos", 15.8, 112600, "RG.webp"),
  product("rg-gl-30", "RG / GL 30 cápsulas", "Suplementos", 5.6, 39500, "GL.webp"),
  product("spirulina", "Spirulina Tablet 120's", "Suplementos", 5, 39200, "DXN Spirulina Tablet 120's.webp"),
  product("oolong", "Té Oolong 30g", "Bebidas", 4.1, 20400, "DXN Oolong Tea Powder 30g.webp"),
  product("coconut", "Virgin Coconut Oil", "Cuidado", 13, 60800, "DXN Virgin Coconut Oil.webp"),
  product("zhi-tea", "Zhi Tea", "Bebidas", 5.5, 27600, "DXN Zhitea.webp"),
  product("roselle", "Roselle Juice", "Bebidas", 5.5, 27400, "DXN Roselle Juice.webp"),
  product("toothpaste", "Crema dental Ganozhi", "Cuidado", 3, 17800, "DXN Ganozhi Toothpaste.webp"),
  product("soap", "Jabón Ganozhi", "Cuidado", 1.5, 7900, "DXN Ganozhi Soap.webp"),
  product("tea-tree", "Tea Tree Cream", "Cuidado", 3.8, 20800, "Tea Tree Cream.webp"),
  product("shampoo", "Ganozhi Shampoo", "Cuidado", 5, 27900, "DXN Ganozhi Shampoo.webp"),
  product("massage-oil", "Aceite Gano", "Cuidado", 3.8, 19800, "Gano Massage Oil.webp"),
  product("lipstick", "Ganozhi Lipstick", "Cuidado", 9.45, 34700, "Ganozhi Lipstick.webp"),
  product("apple-jam", "Apple Fermented Jam", "Alimentos", 4.6, 18000, "DXN Apple Fermented Jam.webp"),
  product("apple-juice", "Apple Juice Drink", "Bebidas", 4.6, 55700, "DXN Apple Juice Drink.webp"),
];

function product(id, name, category, pv, sv, image) {
  return {
    id,
    name,
    category,
    pv,
    sv,
    image: `${imageBase}${image}`,
  };
}

const state = {
  rankId: "25",
  activeConsumerId: "consumer-1",
  category: "Todos",
  search: "",
  consumers: [
    {
      id: "consumer-1",
      name: "Consumidor 1",
      items: { cocozhi: 1, "zhi-mocha": 1, spirulina: 1 },
    },
    {
      id: "consumer-2",
      name: "Consumidor 2",
      items: { "rg-gl-90": 12, shampoo: 1 },
    },
  ],
};

const $ = (selector) => document.querySelector(selector);
const money = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });

const elements = {
  rankSelect: $("#rankSelect"),
  rankTrack: $("#rankTrack"),
  totalProfit: $("#totalProfit"),
  totalPv: $("#totalPv"),
  totalSv: $("#totalSv"),
  profitCaption: $("#profitCaption"),
  consumerCount: $("#consumerCount"),
  consumerList: $("#consumerList"),
  activeConsumerSelect: $("#activeConsumerSelect"),
  productSearch: $("#productSearch"),
  categoryTabs: $("#categoryTabs"),
  productGrid: $("#productGrid"),
  consumerChart: $("#consumerChart"),
  bestConsumer: $("#bestConsumer"),
  addConsumerBtn: $("#addConsumerBtn"),
};

function currentRank() {
  return ranks.find((rank) => rank.id === state.rankId) ?? ranks[0];
}

function gainFor(productItem, quantity = 1, rank = currentRank()) {
  return Math.round(productItem.sv * rank.rate * quantity);
}

function totalsForConsumer(consumer) {
  return Object.entries(consumer.items).reduce(
    (totals, [productId, quantity]) => {
      const item = products.find((entry) => entry.id === productId);
      if (!item || quantity <= 0) return totals;
      totals.pv += item.pv * quantity;
      totals.sv += item.sv * quantity;
      totals.profit += gainFor(item, quantity);
      totals.units += quantity;
      return totals;
    },
    { pv: 0, sv: 0, profit: 0, units: 0 },
  );
}

function grandTotals() {
  return state.consumers.reduce(
    (totals, consumer) => {
      const consumerTotals = totalsForConsumer(consumer);
      totals.pv += consumerTotals.pv;
      totals.sv += consumerTotals.sv;
      totals.profit += consumerTotals.profit;
      totals.units += consumerTotals.units;
      return totals;
    },
    { pv: 0, sv: 0, profit: 0, units: 0 },
  );
}

function renderRankControls() {
  elements.rankSelect.innerHTML = ranks
    .map((rank) => `<option value="${rank.id}">${rank.label}</option>`)
    .join("");
  elements.rankSelect.value = state.rankId;
  elements.rankTrack.innerHTML = ranks
    .map((rank) => `<span class="rank-dot ${rank.rate <= currentRank().rate ? "active" : ""}"></span>`)
    .join("");
}

function renderSummary() {
  const totals = grandTotals();
  const rank = currentRank();
  elements.totalProfit.textContent = money.format(totals.profit);
  elements.totalPv.textContent = `${number.format(totals.pv)} PV`;
  elements.totalSv.textContent = money.format(totals.sv);
  elements.consumerCount.textContent = state.consumers.length;
  elements.profitCaption.textContent = `${rank.label} aplicado sobre ${money.format(totals.sv)} SV`;
}

function renderConsumerOptions() {
  elements.activeConsumerSelect.innerHTML = state.consumers
    .map((consumer) => `<option value="${consumer.id}">${escapeHtml(consumer.name)}</option>`)
    .join("");
  elements.activeConsumerSelect.value = state.activeConsumerId;
}

function renderConsumers() {
  elements.consumerList.innerHTML = state.consumers.map(renderConsumerCard).join("");
}

function renderConsumerCard(consumer) {
  const totals = totalsForConsumer(consumer);
  const lines = Object.entries(consumer.items)
    .filter(([, quantity]) => quantity > 0)
    .map(([productId, quantity]) => {
      const item = products.find((entry) => entry.id === productId);
      return `
        <div class="line-item">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div>
            <b>${escapeHtml(item.name)}</b>
            <span>${quantity} und. · ${money.format(gainFor(item, quantity))}</span>
          </div>
          <div class="qty-control">
            <button data-action="decrease" data-consumer="${consumer.id}" data-product="${item.id}" aria-label="Quitar ${escapeHtml(item.name)}">-</button>
            <output>${quantity}</output>
            <button data-action="increase" data-consumer="${consumer.id}" data-product="${item.id}" aria-label="Agregar ${escapeHtml(item.name)}">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <article class="consumer-card ${consumer.id === state.activeConsumerId ? "active" : ""}" data-consumer-card="${consumer.id}">
      <div class="consumer-header">
        <input class="consumer-name" value="${escapeAttr(consumer.name)}" data-action="rename" data-consumer="${consumer.id}" aria-label="Nombre del consumidor" />
        <button class="delete-button" data-action="delete-consumer" data-consumer="${consumer.id}" title="Eliminar consumidor" aria-label="Eliminar consumidor">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M10 11v6M14 11v6M6 6l1 15h10l1-15"/></svg>
        </button>
      </div>
      <div class="consumer-stats">
        <div class="mini-stat"><span>Ganancia</span><strong>${money.format(totals.profit)}</strong></div>
        <div class="mini-stat"><span>PV</span><strong>${number.format(totals.pv)}</strong></div>
        <div class="mini-stat"><span>SV</span><strong>${money.format(totals.sv)}</strong></div>
      </div>
      <div class="order-lines">${lines || `<p class="empty-order">Selecciona este consumidor y agrega productos desde el catálogo.</p>`}</div>
    </article>
  `;
}

function renderCategories() {
  const categories = ["Todos", ...new Set(products.map((item) => item.category))];
  elements.categoryTabs.innerHTML = categories
    .map(
      (category) =>
        `<button class="filter-tab ${state.category === category ? "active" : ""}" data-category="${category}">${category}</button>`,
    )
    .join("");
}

function renderProducts() {
  const query = state.search.trim().toLowerCase();
  const filtered = products.filter((item) => {
    const matchesCategory = state.category === "Todos" || item.category === state.category;
    const matchesSearch = !query || item.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  elements.productGrid.innerHTML = filtered
    .map(
      (item) => `
        <article class="product-card">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <h3 class="product-title">${escapeHtml(item.name)}</h3>
          <div class="product-meta">
            <span class="chip">${number.format(item.pv)} PV</span>
            <span class="chip">${money.format(item.sv)} SV</span>
          </div>
          <div class="product-action">
            <div class="gain-preview">
              <span>Ganancia unidad</span>
              <strong>${money.format(gainFor(item))}</strong>
            </div>
            <button class="add-product" data-action="add-product" data-product="${item.id}" title="Agregar al pedido" aria-label="Agregar ${escapeHtml(item.name)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
            </button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderInsights() {
  const rows = state.consumers.map((consumer) => ({
    consumer,
    totals: totalsForConsumer(consumer),
  }));
  const maxProfit = Math.max(...rows.map((row) => row.totals.profit), 1);
  const best = rows.reduce((winner, row) => (row.totals.profit > winner.totals.profit ? row : winner), rows[0]);
  elements.bestConsumer.textContent = best && best.totals.profit > 0 ? `${best.consumer.name}: ${money.format(best.totals.profit)}` : "Sin pedidos";
  elements.consumerChart.innerHTML = rows
    .map((row) => {
      const width = Math.max(4, Math.round((row.totals.profit / maxProfit) * 100));
      return `
        <div class="chart-row">
          <span class="chart-name">${escapeHtml(row.consumer.name)}</span>
          <div class="chart-bar"><span style="width: ${width}%"></span></div>
          <span class="chart-value">${money.format(row.totals.profit)}</span>
        </div>
      `;
    })
    .join("");
}

function render() {
  renderRankControls();
  renderSummary();
  renderConsumerOptions();
  renderConsumers();
  renderCategories();
  renderProducts();
  renderInsights();
}

function addConsumer() {
  const nextNumber = state.consumers.length + 1;
  const id = `consumer-${Date.now()}`;
  state.consumers.push({ id, name: `Consumidor ${nextNumber}`, items: {} });
  state.activeConsumerId = id;
  render();
}

function addProductToActive(productId) {
  const consumer = state.consumers.find((entry) => entry.id === state.activeConsumerId);
  if (!consumer) return;
  consumer.items[productId] = (consumer.items[productId] ?? 0) + 1;
  render();
}

function updateQuantity(consumerId, productId, delta) {
  const consumer = state.consumers.find((entry) => entry.id === consumerId);
  if (!consumer) return;
  consumer.items[productId] = Math.max(0, (consumer.items[productId] ?? 0) + delta);
  if (consumer.items[productId] === 0) delete consumer.items[productId];
  render();
}

function deleteConsumer(consumerId) {
  if (state.consumers.length === 1) {
    state.consumers[0].items = {};
    render();
    return;
  }
  state.consumers = state.consumers.filter((entry) => entry.id !== consumerId);
  if (state.activeConsumerId === consumerId) {
    state.activeConsumerId = state.consumers[0].id;
  }
  render();
}

function bindEvents() {
  elements.rankSelect.addEventListener("change", (event) => {
    state.rankId = event.target.value;
    render();
  });

  elements.activeConsumerSelect.addEventListener("change", (event) => {
    state.activeConsumerId = event.target.value;
    render();
  });

  elements.productSearch.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  elements.addConsumerBtn.addEventListener("click", addConsumer);

  document.addEventListener("click", (event) => {
    const target = event.target.closest("[data-action], [data-category], [data-consumer-card]");
    if (!target) return;

    if (target.dataset.category) {
      state.category = target.dataset.category;
      renderCategories();
      renderProducts();
      return;
    }

    if (target.dataset.consumerCard && !event.target.closest("[data-action]")) {
      state.activeConsumerId = target.dataset.consumerCard;
      render();
      return;
    }

    const { action, consumer, product: productId } = target.dataset;
    if (action === "add-product") addProductToActive(productId);
    if (action === "increase") updateQuantity(consumer, productId, 1);
    if (action === "decrease") updateQuantity(consumer, productId, -1);
    if (action === "delete-consumer") deleteConsumer(consumer);
  });

  document.addEventListener("input", (event) => {
    if (event.target.dataset.action !== "rename") return;
    const consumer = state.consumers.find((entry) => entry.id === event.target.dataset.consumer);
    if (!consumer) return;
    consumer.name = event.target.value || "Consumidor";
    renderSummary();
    renderConsumerOptions();
    renderInsights();
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

bindEvents();
render();
