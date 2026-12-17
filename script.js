"use strict";

(() => {
  const { products, categories, contacts, images, delivery, extraDough, benefits } = shopData;
  const byId = new Map(products.map(product => [product.id, product]));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);

  // Контурные значки встроены в страницу, поэтому работают и без веб-сервера.
  const shapes = {
    basket: '<path d="M2 9h20l-2.1 10a2 2 0 0 1-2 1.6H6.1a2 2 0 0 1-2-1.6L2 9Zm4.2 0 3.6-6m8 6-3.6-6M8 13l.6 4m3.4-4v4m4-4-.6 4"/>',
    phone: '<path d="M6.5 2.8c.5 0 1 .3 1.3.8l1.9 4.2c.2.5.1 1.1-.3 1.5l-1.7 1.8a14.6 14.6 0 0 0 5.3 5.2l1.7-1.7c.4-.4 1-.5 1.5-.3l4.2 1.9c.5.2.8.8.8 1.3v2a2 2 0 0 1-2.1 2A18.2 18.2 0 0 1 2.5 4.9a2 2 0 0 1 2-2.1h2Z"/>',
    whatsapp: '<path d="M3.3 17.1a9.9 9.9 0 1 1 3.8 3.7L2 22l1.3-4.9Z"/><path fill="currentColor" stroke="none" d="M8.6 6.8c-.3 0-.6.1-.9.4-1.9 2-.3 4.6.1 5.1 1 1.5 3.3 4.4 6.6 4.9 1.6.3 3.1-.7 3.2-2.1.1-.6 0-.7-.3-.8l-2.4-1.2c-.3-.1-.5-.1-.8.2l-.9 1.1c-.2.2-.4.2-.7.1a8.6 8.6 0 0 1-3.2-2.9c-.2-.3-.2-.5 0-.7l.8-1c.2-.3.2-.5.1-.8l-.9-2c-.1-.3-.3-.3-.7-.3Z"/>',
    telegram: '<path d="M21.5 3 2 10.7l5.1 2.1 2.2 6.7 3.8-3.4 5.4 4L21.5 3ZM7.1 12.8 17 7.3l-6.7 6.6-.9 5.4m.9-5.4 2.8 2.2"/>',
    search: '<circle cx="10.6" cy="10.6" r="7.5"/><path d="m16 16 5 5"/>',
    menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
    catalog: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    close: '<path d="m5 5 14 14M19 5 5 19"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    up: '<path d="M12 21V3m-7 7 7-7 7 7"/>',
    down: '<path d="M12 3v18m-7-7 7 7 7-7"/>',
    "up-right": '<path d="M5 19 19 5M6 5h13v13"/>',
    plus: '<path d="M4.5 12h15M12 4.5v15"/>',
    minus: '<path d="M4.5 12h15"/>',
    trash: '<path d="M3 6h18M6 6l1 14c.05.7.5 1 1.1 1H16c.6 0 1-.3 1.1-1L18 6M9 6V3h6v3m-5 4v7m4-7v7"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    "check-circle": '<circle cx="12" cy="12" r="9.5"/><path d="m7.5 12 3 3 6-6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1"/>',
    chat: '<path d="M3 12a9 9 0 1 1 4.7 8L2 21.5l1.6-5.8A9 9 0 0 1 3 12Z"/><path d="M8 12h.2m3.7 0h.2m3.7 0h.2" stroke-width="2.6"/>',
    home: '<path d="M2 11 12 2l10 9M4.5 9v10.5q0 1.5 1.5 1.5h12q1.5 0 1.5-1.5V9"/><path d="M12 17.6c-1.4-1.3-4-2.9-4-5 0-2.3 3.1-2.8 4-.7.9-2.1 4-1.6 4 .7 0 2.1-2.6 3.7-4 5Z"/>',
    heart: '<path d="M12 21C9 18 2 13.3 2 8a5.4 5.4 0 0 1 10-2.5A5.4 5.4 0 0 1 22 8c0 5.3-7 10-10 13Z"/><path d="M5.5 8A2 2 0 0 1 7 6.2"/>',
    cloche: '<path d="M1.5 18h21M4 21h16M3 18a9 9 0 0 1 18 0M12 9V6m-2 0h4M7 15c.4-1 1.2-1.9 2-2.3M5 7C3 5 6 4 5 2m14 5c-2-2 1-3 0-5"/>',
    clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2.5"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
    cash: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3.1"/><path d="M6 12h.1m11.8 0h.1"/>',
    card: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="M2 9.5h20M6 15h4"/>',
    truck: '<path d="M2 17V5h12v12H9m5-9h4l4 6v3h-2m-6 0h1m-13 0h2"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M3 9h7m-7 4h4"/>',
  };
  function icon(name) {
    return `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">${shapes[name] || shapes.heart}</svg>`;
  }
  const receiptTemplate = $("#receipt-options");
  for (const root of [document, receiptTemplate.content]) {
    $$("[data-icon]", root).forEach(node => { node.outerHTML = icon(node.dataset.icon); });
  }

  // При ошибке загрузки фото сначала показываем рисунок, затем запасной знак.
  function picture(item, eager = false) {
    const art = item.art || categories.find(category => category.id === item.category)?.art;
    const label = item.name || item.alt;
    const image = new Image();
    image.loading = eager ? "eager" : "lazy";
    image.decoding = eager ? "sync" : "async";
    if (eager) image.fetchPriority = "high";
    const fallback = () => {
      image.className = "illustration";
      image.alt = "Иллюстрация — " + label;
      image.onerror = () => {
        image.onerror = null;
        image.className = "fallback";
        image.alt = label;
        image.src = "assets/icons/logo.svg";
      };
      if (art) image.src = "assets/images/illustrations/" + art;
      else image.onerror();
    };
    if (item.photo) {
      image.alt = label;
      image.className = "photo";
      image.onerror = fallback;
      image.src = "assets/images/products/" + item.photo;
    } else fallback();
    return image;
  }
  $$("[data-image]").forEach(container => {
    const key = container.dataset.image;
    container.append(picture(images[key], key === "hero"));
  });

  // Ссылки не отправляют сообщение без участия покупателя.
  const phoneDigits = contacts.phone.replace(/\D/g, "");
  const phoneHref = "tel:+" + phoneDigits.replace(/^8(?=\d{10}$)/, "7");
  const username = contacts.telegram.trim().replace(/^@/, "");
  const telegram = /^[a-z][a-z\d_]{3,30}[a-z\d]$/i.test(username)
    ? "https://t.me/" + username : "";
  const greeting = "Здравствуйте! Хочу сделать заказ.";
  const deliveryQuestion = "Здравствуйте! Подскажите, пожалуйста, условия доставки и самовывоза.";
  const whatsapp = message => "https://wa.me/" + contacts.whatsapp + "?text=" + encodeURIComponent(message);

  $$("[data-number]").forEach(node => { node.textContent = contacts.phone; });
  $$("[data-phone]").forEach(link => {
    link.href = phoneHref;
    link.setAttribute("aria-label", "Позвонить " + contacts.phone);
  });
  $$("[data-wa], [data-tg]").forEach(link => {
    if (link.hasAttribute("data-tg") && !telegram) return;
    link.href = link.hasAttribute("data-tg") ? telegram
      : whatsapp(link.dataset.wa === "delivery" ? deliveryQuestion : greeting);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = false;
  });
  $("#year").textContent = new Date().getFullYear();
  $("#seller").textContent = shopData.sellerInfo;
  $("#seller").hidden = !shopData.sellerInfo;
  $("#delivery-text").textContent = delivery.text;
  const fields = { pickup: "Адрес самовывоза", area: "Территория доставки", cost: "Стоимость доставки", hours: "Время работы", terms: "Условия получения" };
  Object.entries(fields).forEach(([key, title]) => {
    if (!delivery[key]) return;
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = title;
    detail.textContent = delivery[key];
    $("#delivery-info").append(term, detail);
  });
  $("#benefits").innerHTML = benefits.map(item =>
    `<article>${icon(item.icon)}<h3>${escape(item.title)}</h3><p>${escape(item.text)}</p></article>`
  ).join("");
  $("#extra-kinds").innerHTML = extraDough.map(item => `<li>${escape(item)}</li>`).join("");

  const rubles = amount => String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " ₽";
  const forms = new Intl.PluralRules("ru");
  function counted(count, one, few, many) {
    return count + " " + ({ one, few }[forms.select(count)] || many);
  }
  const positionCount = n => counted(n, "позиция", "позиции", "позиций");
  const storageKey = "rumisa.cart.v1";
  function loadCart() {
    // Цены всегда берутся из актуального каталога. Сохраняются только id и количество.
    try {
      const pairs = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return new Map(pairs.filter(([id, n]) => byId.has(id) && Number.isSafeInteger(n) && n > 0));
    } catch { return new Map(); }
  }
  let cart = loadCart();
  function total(items) {
    return [...items].reduce((sum, [id, count]) => sum + byId.get(id).price * count, 0);
  }
  function productLines(items) {
    return [...items].map(([id, count]) => {
      const { name, unit, price } = byId.get(id);
      return `${name}${unit ? ", " + unit : ""} × ${count} — ${rubles(price * count)}.`;
    }).join("\n");
  }
  function formatRussianPhone(value) {
    const compact = value.replace(/\s/g, "").replace(/[‐‑‒–—−]/g, "-");
    // Проверяем запись до удаления разделителей, чтобы не пропустить буквы и лишние знаки.
    if (!/^(?:\+7|8)-?(?:\(\d{3,5}\)-?)?\d(?:-?\d)*$/.test(compact)) return "";
    const digits = compact.replace(/\D/g, "");
    const parts = digits.match(/^[78]([3489]\d{2})(\d{3})(\d{2})(\d{2})$/);
    return parts ? `+7 ${parts[1]} ${parts[2]}-${parts[3]}-${parts[4]}` : "";
  }
  function messageFor(items, { method, address, phone, payment }) {
    const isDelivery = method === "delivery";
    const blocks = [
      "Здравствуйте! Хочу оформить заказ.",
      productLines(items),
      `Общая стоимость товаров: ${rubles(total(items))}.`,
      `Способ получения: ${isDelivery ? "доставка" : "самовывоз"}.`,
    ];
    if (isDelivery) {
      const { city, street, house, apartment, entrance, comment } = address;
      const parts = [city, street, "д. " + house];
      if (apartment) parts.push("кв. " + apartment);
      const sentence = text => /[.!?…]$/u.test(text) ? text : text + ".";
      let line = sentence("Адрес: " + parts.join(", "));
      if (entrance) line += "\n" + sentence("Подъезд и этаж: " + entrance);
      blocks.push(line);
      if (comment) blocks.push(sentence("Комментарий: " + comment));
    }
    blocks.push(`Телефон: ${phone}\nСпособ оплаты: ${payment}`);
    blocks.push(isDelivery
      ? "Подскажите, пожалуйста, стоимость доставки и когда можно получить заказ?"
      : "Подскажите, пожалуйста, адрес и время получения заказа.");
    return blocks.join("\n\n");
  }

  let toastTimer;
  function notify(message) {
    const toast = $("#toast");
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("shown");
    toastTimer = setTimeout(() => toast.classList.remove("shown"), 2300);
  }
  function stepper(id, count, quick = false) {
    const name = escape(byId.get(id).name);
    return `<div class="stepper" data-id="${id}" ${quick ? "data-quick-count" : ""}>
      <button data-change="-1" aria-label="Уменьшить количество — ${name}" ${quick && count === 1 ? "disabled" : ""}>${icon("minus")}</button>
      <output aria-label="Количество — ${name}">${count}</output>
      <button data-change="1" aria-label="Увеличить количество — ${name}">${icon("plus")}</button>
    </div>`;
  }
  function addControl(product) {
    if (cart.has(product.id)) return stepper(product.id, cart.get(product.id));
    return `<button class="btn add" data-add="${product.id}" aria-label="В корзину — ${escape(product.name)}">${icon("plus")}В корзину</button>`;
  }
  function refreshCart() {
    const count = [...cart.values()].reduce((sum, n) => sum + n, 0);
    $("#cart-count").textContent = count;
    $(".cart-toggle").setAttribute("aria-label", "Корзина, " + positionCount(count));
    $$(".purchase").forEach(node => {
      const product = byId.get(Number(node.dataset.id));
      if (node.dataset.count !== String(cart.get(product.id) || 0)) {
        node.innerHTML = addControl(product);
        node.dataset.count = cart.get(product.id) || 0;
      }
    });
  }
  function saveCart() {
    try { localStorage.setItem(storageKey, JSON.stringify([...cart])); }
    catch { notify("Корзина доступна только до обновления страницы"); }
    refreshCart();
  }

  // Каталог. Фильтры и поиск работают одновременно.
  const filters = $("#filters");
  const query = $("#query");
  const grid = $("#products");
  let selected = "all";
  const normalize = value => value.toLocaleLowerCase("ru").replace(/ё/g, "е").trim().replace(/\s+/g, " ");
  function card(product) {
    const { id, name, price, unit } = product;
    const node = document.createElement("article");
    node.className = "card";
    node.dataset.product = id;
    node.innerHTML = `
      <div class="card-art"></div>
      <div class="card-copy">
        <h3>${escape(name)}</h3>
        ${product.note ? `<p class="card-note">${escape(product.note)}</p>` : ""}
        <div class="card-meta"><strong>${rubles(price)}</strong>${unit ? `<span>${escape(unit)}</span>` : ""}</div>
        <div class="purchase" data-id="${id}" data-count="${cart.get(id) || 0}">${addControl(product)}</div>
        <button class="quick-link" data-quick="${id}" aria-label="Быстрый заказ — ${escape(name)}">Быстрый заказ${icon("up-right")}</button>
      </div>`;
    $(".card-art", node).append(picture(product));
    return node;
  }
  function updateResults() {
    const search = normalize(query.value);
    const matches = products.filter(product =>
      (selected === "all" || product.category === selected) && normalize(product.name).includes(search)
    );
    grid.replaceChildren(...matches.map(card));
    const showExtra = extraDough.length && ["all", "dough"].includes(selected) &&
      extraDough.some(kind => normalize("тесто " + kind).includes(search));
    $("#results").textContent = !matches.length && showExtra
      ? "Цена по запросу" : counted(matches.length, "товар", "товара", "товаров");
    $("#clear-search").hidden = !query.value;
    $("#no-results").hidden = Boolean(matches.length || showExtra);
    $("#extra").hidden = !showExtra;
    $("#art-note").hidden = !matches.length || matches.every(product => product.photo);
  }
  function selectCategory(button) {
    selected = button.dataset.category;
    $$("button", filters).forEach(item => item.setAttribute("aria-pressed", item === button));
    filters.scrollTo({ left: button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2 });
    updateResults();
  }
  const allCategories = [{ id: "all", name: "Все товары" }, ...categories];
  filters.innerHTML = allCategories.map(({ id, name }) =>
    `<button class="chip" data-category="${escape(id)}" aria-pressed="${id === selected}">${id === "all" ? icon("catalog") : ""}${escape(name)}</button>`
  ).join("");
  filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) selectCategory(button);
  });
  const prev = $(".prev");
  const next = $(".next");
  function updateArrows() {
    prev.hidden = filters.scrollLeft < 2;
    next.hidden = filters.scrollLeft + filters.clientWidth >= filters.scrollWidth - 2;
  }
  filters.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  document.fonts.ready.then(updateArrows);
  prev.addEventListener("click", () => filters.scrollBy({ left: -filters.clientWidth * 0.72 }));
  next.addEventListener("click", () => filters.scrollBy({ left: filters.clientWidth * 0.72 }));
  query.addEventListener("input", updateResults);
  query.addEventListener("keydown", event => {
    if (event.key === "Enter") query.blur();
  });
  $("#clear-search").addEventListener("click", () => {
    query.value = "";
    updateResults();
    query.focus();
  });
  $("#reset").addEventListener("click", () => {
    query.value = "";
    selectCategory(filters.firstElementChild);
    filters.firstElementChild.focus();
  });
  updateResults();
  updateArrows();
  refreshCart();

  // Одна нативная модальная панель управляет фокусом и закрывается по Escape.
  const panel = $("#panel");
  const heading = $("#panel-title");
  const body = $("#panel-body");
  const foot = $("#panel-foot");
  const focusQuietly = node => node?.focus({ preventScroll: true });
  let quickItem;
  let quickCount;
  function show(view, title, content, actions = "") {
    panel.dataset.view = view;
    heading.textContent = title;
    $("[data-back]").hidden = !["checkout", "clear"].includes(view);
    body.innerHTML = content;
    foot.innerHTML = actions;
    foot.hidden = !actions;
    if (!panel.open) {
      panel.showModal();
      document.documentElement.classList.add("locked");
    }
    $(".panel-layout").scrollTop = 0;
    body.scrollTop = 0;
    focusQuietly(heading);
  }
  function closePanel() {
    panel.close();
    // Данные покупателя остаются только в открытой форме.
    if ($(".receipt", body)) body.replaceChildren();
    document.documentElement.classList.remove("locked");
  }
  panel.addEventListener("cancel", event => {
    event.preventDefault();
    closePanel();
  });
  let backdropPress = false;
  panel.addEventListener("pointerdown", event => { backdropPress = event.target === panel; });
  panel.addEventListener("click", event => {
    if (event.target === panel && backdropPress) closePanel();
    if (event.target.closest('a[href^="#"]')) closePanel();
  });

  function orderRow(product, count, quick = false) {
    const { id, name, unit, price } = product;
    return `<div class="order-row" data-row="${id}">
      <div class="thumb"></div>
      <div class="order-data">
        <h3>${escape(name)}</h3>
        <div class="unit-price">${unit ? escape(unit) + " · " : ""}${rubles(price)}</div>
        <div class="row-total">${stepper(id, count, quick)}<strong>${rubles(price * count)}</strong></div>
      </div>
      ${quick ? "" : `<button class="remove round" data-delete="${id}" aria-label="Удалить из корзины — ${escape(name)}">${icon("trash")}</button>`}
    </div>`;
  }
  function fillThumbs() {
    $$("[data-row]", body).forEach(row => {
      $(".thumb", row).append(picture(byId.get(Number(row.dataset.row))));
    });
  }
  function showCart() {
    if (!cart.size) {
      show("cart", "Корзина", `<div class="empty">
        ${icon("basket")}<h3>Корзина пока пуста</h3>
        <p>Выберите любимые блюда в каталоге.</p>
        <a class="btn primary" href="#catalog">Смотреть ассортимент</a>
      </div>`);
      return;
    }
    const rows = [...cart].map(([id, count]) => orderRow(byId.get(id), count)).join("");
    show("cart", "Корзина", `
      <div class="cart-top"><span>${positionCount([...cart.values()].reduce((a, b) => a + b, 0))}</span>
      <button class="clear-cart" data-clear>${icon("trash")}Очистить корзину</button></div>
      ${rows}
      <p class="hint">Кнопки «+» и «−» меняют число позиций. Вес и количество штук указаны для одной позиции.</p>`,
    `<div class="total" aria-live="polite">Итого<strong>${rubles(total(cart))}</strong></div>
      <button class="btn primary" data-checkout>Оформить заказ${icon("right")}</button>
      <button class="continue" data-close>Продолжить покупки</button>`);
    fillThumbs();
  }

  function messengerLinks(text, order = false) {
    const tg = telegram ? `<a class="btn outline" href="${telegram}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener noreferrer">${icon("telegram")}Telegram</a>` : "";
    return `<a class="btn primary" href="${whatsapp(text)}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")}${order ? "Отправить в WhatsApp" : "Написать в WhatsApp"}</a>
      ${tg}
      ${order ? `<button class="btn outline" data-copy>${icon("copy")}Скопировать текст</button>` : ""}
      <a class="phone" href="${phoneHref}">${icon("phone")}${escape(contacts.phone)}</a>`;
  }
  function showPrice() {
    const text = "Здравствуйте! Подскажите, пожалуйста, сколько стоит готовое тесто?\n\n" + extraDough.join("\n");
    show("price", "Стоимость теста", `
      <h3 class="message-label">Текст сообщения</h3>
      <div class="message" tabindex="0" role="region" aria-label="Текст сообщения">${escape(text)}</div>
      <p class="hint">Отправьте вопрос в мессенджере или позвоните Румисе.</p>`,
    `<div class="copy-status" role="status"></div>${messengerLinks(text, true)}`);
  }

  function showCheckout(quick = false) {
    show(quick ? "quick" : "checkout", quick ? "Быстрый заказ" : "Оформление заказа", `
      ${quick ? orderRow(quickItem, quickCount, true) : ""}
      ${receiptTemplate.innerHTML}
      <div class="order-preview">
        <h3 class="message-label" id="preview-title"></h3>
        <div class="message" tabindex="0" role="region" aria-labelledby="preview-title"></div>
        <p class="hint">Отправьте сообщение в мессенджере. Заказ подтверждается в переписке.</p>
      </div>`,
    `<div class="total" aria-live="polite">Сумма товаров<strong></strong></div>
      <button class="btn primary" data-send="whatsapp">${icon("whatsapp")}Отправить в WhatsApp</button>
      ${telegram ? `<button class="btn outline" data-send="telegram">${icon("telegram")}Отправить в Telegram</button>` : ""}
      <div class="order-actions">
        <button data-copy>${icon("copy")}Скопировать текст</button>
        <a href="${phoneHref}">${icon("phone")}${escape(contacts.phone)}</a>
      </div>
      <div class="copy-status" role="status"></div>`);
    if (quick) fillThumbs();
    updateOrder();
  }

  // Быстрый заказ и корзина используют одни поля, проверку и текст сообщения.
  function updateOrder(submitting = false, blurredField = null) {
    const quick = panel.dataset.view === "quick";
    const items = quick ? new Map([[quickItem.id, quickCount]]) : cart;
    const method = $('[name="method"]:checked', body)?.value;
    const deliverySelected = method === "delivery";
    const addressBlock = $(".address-block", body);
    addressBlock.disabled = !deliverySelected;
    const hint = deliverySelected ? "Стоимость и время доставки согласовываются при подтверждении заказа."
      : method ? "Адрес и время самовывоза уточняются при подтверждении заказа." : "";
    if ($("#method-hint").textContent !== hint) $("#method-hint").textContent = hint;

    let missing = null;
    const address = {};
    function validate(field, invalid) {
      if (invalid && !missing) missing = field;
      const showError = invalid && (submitting || field === blurredField || field.hasAttribute("aria-invalid"));
      $("#" + field.name + "-error").hidden = !showError;
      if (showError) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    }
    validate($('[name="method"]', body), !method);
    $$("input, textarea", addressBlock).forEach(field => {
      const value = deliverySelected ? field.value.trim() : "";
      if (field.required) validate(field, deliverySelected && !value);
      if (value) address[field.name] = value;
    });

    const phoneField = $("#customer-phone", body);
    const phone = formatRussianPhone(phoneField.value);
    const payment = $('[name="payment"]:checked', body)?.value;
    phoneField.setCustomValidity(phone ? "" : $("#phone-error").textContent);
    validate(phoneField, !phone);
    validate($('[name="payment"]', body), !payment);

    const text = missing ? "" : messageFor(items, { method, address, phone, payment });
    const amount = $(".total strong", foot);
    const price = rubles(total(items));
    if (amount.textContent !== price) amount.textContent = price;
    $(".copy-status", foot).textContent = "";
    $(".order-preview", body).hidden = quick && !text;
    $(".order-preview .hint", body).hidden = !text;
    $("#preview-title").textContent = text ? "Текст сообщения" : "Ваш заказ";
    const preview = $(".message", body);
    const content = text || productLines(items);
    if (preview.textContent !== content) {
      preview.innerHTML = escape(content).replace(/\b\d{1,3}(?: \d{3})* ₽/g, '<span class="amount">$&</span>');
    }
    if (submitting && missing) {
      focusQuietly(missing);
      missing.scrollIntoView({ block: "center", behavior: "instant" });
    }
    return text;
  }

  body.addEventListener("change", event => {
    if (event.target.matches('input[type="radio"]')) updateOrder();
  });
  body.addEventListener("input", event => {
    if (event.target.closest(".address-fields, .customer-phone")) updateOrder();
  });
  body.addEventListener("focusout", event => {
    if (event.target.id === "customer-phone") updateOrder(false, event.target);
  });
  body.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing) return;
    if (event.target.id === "customer-phone") {
      event.target.blur();
      return;
    }
    if (!event.target.matches(".address-fields input")) return;
    event.preventDefault();
    const controls = $$(".address-fields input, .address-fields textarea", body);
    controls[controls.indexOf(event.target) + 1]?.focus();
  });
  // Ссылка с данными покупателя создаётся только при нажатии на выбранный мессенджер.
  function sendOrder(channel) {
    const text = updateOrder(true);
    if (!text) return;
    const link = channel === "telegram" ? telegram + "?text=" + encodeURIComponent(text) : whatsapp(text);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  $(".hero-actions [data-wa]").addEventListener("click", event => {
    if (!cart.size) return;
    event.preventDefault();
    showCheckout();
  });

  async function copyMessage() {
    const target = $(".message", body);
    const status = $(".copy-status", foot);
    const text = target.textContent;
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Текст скопирован";
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(target);
      focusQuietly(target);
      selection.removeAllRanges();
      selection.addRange(range);
      let copied = false;
      try { copied = document.execCommand("copy"); } catch { /* Можно скопировать вручную. */ }
      if (copied) selection.removeAllRanges();
      else target.scrollIntoView({ block: "nearest" });
      status.textContent = copied ? "Текст скопирован" : "Скопируйте выделенный текст вручную";
    }
  }
  function showContact() {
    show("contact", "Связаться с Румисой", `
      <p>Позвоните или напишите Румисе, чтобы сделать заказ или задать вопрос.</p>
      <div class="stack">${messengerLinks(greeting)}</div>
      <a class="text-link" href="#catalog">Перейти в каталог${icon("down")}</a>`);
  }

  function changeQuantity(button) {
    const step = button.closest(".stepper");
    const id = Number(button.dataset.add || button.dataset.delete || step.dataset.id);
    const delta = Number(button.dataset.change || 1);
    const direction = `[data-change="${delta}"]`;
    if (step?.hasAttribute("data-quick-count")) {
      quickCount = Math.max(1, quickCount + delta);
      $("output", step).textContent = quickCount;
      $(".row-total strong", body).textContent = rubles(quickItem.price * quickCount);
      $('[data-change="-1"]', step).disabled = quickCount === 1;
      if (button.disabled) focusQuietly($('[data-change="1"]', step));
      updateOrder();
      return;
    }
    const amount = button.hasAttribute("data-delete") ? 0 : (cart.get(id) || 0) + delta;
    if (amount > 0) cart.set(id, amount);
    else cart.delete(id);
    saveCart();

    if (panel.open) {
      const offset = body.scrollTop;
      const previousIndex = $$("[data-row]", body).findIndex(row => row.dataset.row === String(id));
      showCart();
      body.scrollTop = offset;
      const rows = $$("[data-row]", body);
      const row = rows[Math.min(previousIndex, rows.length - 1)];
      if (row) focusQuietly($(amount ? direction : "[data-delete]", row));
    } else {
      const control = $(`.purchase[data-id="${id}"]`);
      focusQuietly($(amount ? direction : "[data-add]", control));
      if (button.hasAttribute("data-add")) notify(byId.get(id).name + " — в корзине");
      if (!amount) notify("Товар удалён из корзины");
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset;
    if ("close" in action) closePanel();
    else if ("menu" in action) {
      show("menu", "Меню", $("#mobile-nav").innerHTML, messengerLinks(greeting));
    } else if ("cart" in action || "back" in action) showCart();
    else if ("order" in action) cart.size ? showCart() : showContact();
    else if ("contact" in action) showContact();
    else if ("add" in action || "change" in action || "delete" in action) changeQuantity(button);
    else if ("clear" in action) {
      show("clear", "Очистить корзину?", `
        <p>Из корзины будут удалены все выбранные товары.</p>
        <div class="stack"><button class="btn primary" data-confirm>Удалить все товары</button>
        <button class="btn outline" data-back>Оставить в корзине</button></div>`);
    } else if ("confirm" in action) {
      cart.clear();
      saveCart();
      showCart();
    } else if ("checkout" in action) showCheckout();
    else if ("quick" in action) {
      quickItem = byId.get(Number(action.quick));
      quickCount = 1;
      showCheckout(true);
    } else if ("send" in action) sendOrder(action.send);
    else if ("copy" in action) {
      if (panel.dataset.view === "price" || updateOrder(true)) copyMessage();
    } else if (button.id === "ask-price") showPrice();
  });

  window.addEventListener("storage", event => {
    if (event.key !== storageKey && event.key !== null) return;
    cart = loadCart();
    refreshCart();
    if (panel.open && ["cart", "checkout", "clear"].includes(panel.dataset.view)) showCart();
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appeared");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px 60px" });
    $$("[data-reveal]").forEach(section => observer.observe(section));
  }
})();
