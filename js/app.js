(() => {
  'use strict';

  /* ---------- Content ---------- */

  const PREP_CLIP = 'video/preparacao.mp4';
  const SIZES = [
    { name: ['Pequeno', 'Small'], slices: ['8 fatias', '8 slices'], price: 30 },
    { name: ['Grande', 'Large'], slices: ['16 fatias', '16 slices'], price: 50 },
  ];
  const FILL_PRICE = 10;
  const FILLS = [
    ['doce', ['Doce de leite', 'Dulce de leche']],
    ['salgado', ['Caramelo salgado', 'Salted caramel']],
    ['branco', ['Chocolate branco', 'White chocolate']],
    ['pistacio', ['Pistácio', 'Pistachio']],
    ['frutos', ['Frutos vermelhos', 'Red berries']],
  ];
  // Customer reviews. Only real ones, with the customer's permission: text in PT and EN, first name, town.
  // Example: { text: ['O melhor bolo de chocolate que já comi.', 'The best chocolate cake I have ever had.'], name: 'Ana', place: 'Cascais' },
  // While this list is empty, the section does not appear.
  const REVIEWS = [
    { text: ['É o meu bolo favorito. Cremoso por dentro, intenso sem ser pesado. Pedimos o grande para um jantar e não sobrou nada.', 'My favourite cake. Creamy inside, intense without being heavy. We ordered the large one for a dinner and nothing was left.'], name: 'Lucila Marzocchini', place: 'Estoril' },
    { text: ['Ofereci um Ubolo no aniversário da minha mãe. A caixa e o cartão escrito à mão fizeram toda a diferença.', 'I gave a Ubolo for my mother\u2019s birthday. The box and the handwritten card made all the difference.'], name: 'Leonardo Sanchez', place: 'Cascais' },
    { text: ['Já provei muitos bolos de chocolate e este é diferente: textura de trufa e cacau de verdade.', 'I have tried many chocolate cakes and this one is different: a truffle texture and real cocoa.'], name: 'Madalena Carvalho', place: 'Palmela' },
  ];
  const ZONES = [
    { id: 'co', n: ['Cascais e Oeiras', 'Cascais and Oeiras'], fee: 0 },
    { id: 'st', n: ['Setúbal', 'Setúbal'], fee: 0 },
    { id: 'lx', n: ['Lisboa', 'Lisbon'], fee: 10 },
  ];
  // Pick-up points. The exact spot in Pinhal Novo is still to be confirmed. Delivery days too.
  const PICKUPS = [
    { id: 'estoril', n: ['Casino Estoril', 'Casino Estoril'] },
    { id: 'pinhal', n: ['Pinhal Novo, local a confirmar', 'Pinhal Novo, exact spot to be confirmed'] },
  ];
  const DAYS = [2, 3, 4, 5, 6];
  const LEAD_DAYS = 2;

  const I18N = {
    skip: ['Ir para a loja', 'Skip to the shop'],
    menu: ['Menu', 'Menu'],
    navCake: ['O bolo', 'The cake'],
    navGift: ['Oferecer', 'Gifts'],
    cart: ['Carrinho', 'Cart'],
    shopTitle: ['Bolo de chocolate trufado', 'Truffle chocolate cake'],
    taste: ['Intenso, cremoso e aveludado.', 'Intense, creamy and velvety.'],
    byTeresa: ['A receita de Teresa Xavier', 'Teresa Xavier’s recipe'],
    leadTime: ['Encomendas com 48 h de antecedência', 'Orders 48 hours in advance'],
    seeDelivery: ['Ver entregas', 'See delivery'],
    small: ['Pequeno', 'Small'],
    large: ['Grande', 'Large'],
    slices8: ['8 fatias', '8 slices'],
    slices16: ['16 fatias', '16 slices'],
    smallAlt: ['Ubolo Pequeno num prato de vidro verde', 'Small Ubolo on a green glass stand'],
    largeAlt: ['Ubolo Grande num prato de vidro verde', 'Large Ubolo on a green glass stand'],
    choose: ['Escolher', 'Choose'],
    sizeLegend: ['Tamanho', 'Size'],
    addFill: ['Adicionar recheio (+10 €)', 'Add a filling (+€10)'],
    fillLegend: ['Recheio', 'Filling'],
    isGift: ['É para oferecer', 'It’s a gift'],
    dedLabel: ['Dedicatória para o cartão', 'Message for the card'],
    total: ['Total', 'Total'],
    addToCart: ['Adicionar ao carrinho', 'Add to cart'],
    notice: ['48 h de antecedência', '48 h notice'],
    ingredientsLink: ['Ingredientes e alérgenos', 'Ingredients and allergens'],
    close: ['Fechar', 'Close'],
    diptychLabel: ['O primeiro corte e Para oferecer', 'The first cut and To give'],
    cutAlt: ['Uma fatia de Ubolo com uma framboesa, com o interior cremoso à vista', 'A slice of Ubolo with a raspberry, its creamy centre showing'],
    firstCut: ['O primeiro corte', 'The first cut'],
    giftAlt: ['Caixa kraft com laço, o Ubolo e um cartão escrito à mão: «Um bolo de chocolate para partilhar.»', 'Kraft box with a ribbon, the Ubolo and a handwritten card: “Um bolo de chocolate para partilhar.”'],
    giftTitle: ['Para oferecer', 'To give'],
    giftLead: ['Numa caixa kraft com laço, e as suas palavras no cartão.', 'In a kraft box with a ribbon, and your words on the card.'],
    giveUbolo: ['Oferecer um Ubolo', 'Give a Ubolo'],
    reviewsTitle: ['O que dizem', 'What people say'],
    quote: ['«O chocolate sempre foi a minha perdição. Provei bolos de chocolate pelo mundo inteiro e fiz o Ubolo para ser o melhor de todos.»', '“Chocolate has always been my weakness. I tasted chocolate cakes all over the world and made Ubolo to be the best of them.”'],
    teresaAlt: ['Teresa a verter a massa de chocolate na forma', 'Teresa pouring the chocolate batter into the tin'],
    kitchenTitle: ['Na cozinha da Teresa', 'In Teresa’s kitchen'],
    training: ['Teresa Xavier formou-se no Le Cordon Bleu e como Mestra Chocolateira na academia Callebaut, na Bélgica.', 'Teresa Xavier trained at Le Cordon Bleu and as a Master Chocolatier at the Callebaut academy in Belgium.'],
    watchPrep: ['Ver a preparação', 'Watch the preparation'],
    stopPrep: ['Parar o vídeo', 'Stop the video'],
    fillNote: ['Fotografia ilustrativa. A decoração pode variar.', 'Illustrative photo. The decoration may vary.'],
    cursorChoose: ['Escolher', 'Choose'],
    cursorGift: ['Oferecer', 'Gift it'],
    cursorPlay: ['Ver', 'Play'],
    cursorStop: ['Parar', 'Stop'],
    cursorOpen: ['Abrir', 'Open'],
    moreTitle: ['Também para encomendar', 'Also to order'],
    specialTitle: ['Edições especiais', 'Special editions'],
    specialText: ['Para uma data especial, o Ubolo pode ganhar outra forma e outra decoração. Diga-nos o que tem em mente e confirmamos o que é possível.', 'For a special day, Ubolo can take another shape and finish. Tell us what you have in mind and we will confirm what is possible.'],
    specialAlt: ['Ubolo em forma de coração, coberto de framboesas e com um coração de chocolate', 'Heart-shaped Ubolo covered in raspberries with a chocolate heart'],
    eventsTitle: ['Eventos e empresas', 'Events and companies'],
    eventsText: ['Para mesas maiores, reuniões ou encomendas em quantidade. Conte-nos a data e o número de pessoas e respondemos com a disponibilidade.', 'For bigger tables, meetings or larger orders. Tell us the date and the number of guests and we will reply with availability.'],
    eventsAlt: ['Ubolo com framboesas, cortado e servido em pratos', 'Ubolo with raspberries, sliced and served on plates'],
    askInstagram: ['Perguntar pelo Instagram', 'Ask on Instagram'],
    delTitle: ['Entregas e recolhas', 'Delivery and pick-up'],
    delP1: ['Entregamos em casa, na morada que indicar ao encomendar.', 'We deliver to your door, at the address you give when you order.'],
    delP2: ['Se preferir, pode recolher o seu Ubolo sem custo no Casino Estoril ou em Pinhal Novo.', 'If you prefer, you can collect your Ubolo free of charge at Casino Estoril or in Pinhal Novo.'],
    delP3: ['Cada Ubolo é feito à mão por encomenda, com 48 h de antecedência. No carrinho, escolha entrega ou recolha e o dia.', 'Every Ubolo is made by hand to order, with 48 hours’ notice. In the cart, choose delivery or pick-up and the day.'],
    feesHome: ['Entrega em casa', 'Home delivery'],
    feesPickup: ['Recolha', 'Pick-up'],
    spotTbc: ['local a confirmar', 'exact spot to be confirmed'],
    zoneCO: ['Cascais e Oeiras', 'Cascais and Oeiras'],
    zoneLX: ['Lisboa', 'Lisbon'],
    freeCap: ['Grátis', 'Free'],
    followUs: ['Siga-nos no Instagram', 'Follow us on Instagram'],
    instaStrip: ['Publicações do Ubolo no Instagram', 'Ubolo posts on Instagram'],
    igFlavours: ['Cinco Ubolos com coberturas diferentes: frutos vermelhos, pistácio, avelã e raspas de chocolate', 'Five Ubolos with different toppings: red berries, pistachio, hazelnut and chocolate shavings'],
    igPistachio: ['Ubolo coberto de pistácios', 'Ubolo topped with pistachios'],
    igDoce: ['Ubolo com rolinhos de chocolate e doce de leite', 'Ubolo with chocolate rolls and dulce de leche'],
    igHazelnut: ['Ubolo com avelãs picadas, visto de cima', 'Ubolo with chopped hazelnuts, seen from above'],
    igSpoons: ['Colheres com chocolate e doce de leite', 'Spoons of chocolate and dulce de leche'],
    faqTitle: ['Perguntas frequentes', 'Frequently asked questions'],
    qLead: ['Com quanta antecedência devo encomendar?', 'How far ahead should I order?'],
    aLead: ['Com 48 h de antecedência. Cada Ubolo é feito à mão por encomenda.', '48 hours ahead. Every Ubolo is made by hand to order.'],
    qKeep: ['Como devo conservar o bolo?', 'How should I store the cake?'],
    aKeep: ['Conserva-se uma semana fora do frigorífico e duas semanas dentro. Também pode ser congelado.', 'It keeps for a week out of the fridge and two weeks in it. You can also freeze it.'],
    qPay: ['Como posso pagar?', 'How can I pay?'],
    aPay: ['Com MB WAY, referência Multibanco, cartão ou Apple Pay.', 'With MB WAY, a Multibanco reference, card or Apple Pay.'],
    qDelivery: ['Entregam em casa? Posso recolher?', 'Do you deliver to my door? Can I collect?'],
    aDelivery: ['Sim. Entregamos na morada que indicar no carrinho: grátis em Cascais, Oeiras e Setúbal, e 10 € em Lisboa. Também pode recolher sem custo no Casino Estoril ou em Pinhal Novo (local a confirmar). Escolha a opção e o dia ao encomendar.', 'Yes. We deliver to the address you give in the cart: free in Cascais, Oeiras and Setúbal, and €10 in Lisbon. You can also collect free of charge at Casino Estoril or in Pinhal Novo (exact spot to be confirmed). Choose the option and the day when you order.'],
    qLarge: ['Fazem encomendas grandes?', 'Do you take large orders?'],
    aLarge: ['Para eventos, empresas ou várias unidades, fale connosco pelo Instagram. Confirmamos a disponibilidade para a sua data.', 'For events, companies or several cakes, message us on Instagram. We will confirm availability for your date.'],
    qIngr: ['Ingredientes e alérgenos', 'Ingredients and allergens'],
    aIngr1: ['O Ubolo leva chocolate e manteiga, por isso contém leite. Os recheios de doce de leite e de chocolate branco também contêm leite, e o de pistácio contém frutos de casca rija.', 'Ubolo is made with chocolate and butter, so it contains milk. The dulce de leche and white chocolate fillings also contain milk, and the pistachio filling contains tree nuts.'],
    aIngr2: ['Estamos a preparar a lista completa de ingredientes. Se tiver alguma alergia, fale connosco pelo Instagram antes de encomendar.', 'We are preparing the full ingredient list. If you have an allergy, please message us on Instagram before ordering.'],
    qGift: ['Como funciona a oferta?', 'How do gifts work?'],
    aGift: ['Marque «É para oferecer» na encomenda. O Ubolo segue numa caixa kraft com laço e um cartão com a sua dedicatória, até 200 caracteres.', 'Tick “It’s a gift” when you order. The Ubolo goes in a kraft box with a ribbon and a card with your message, up to 200 characters.'],
    footLine: ['Bolo de chocolate trufado, feito à mão por Teresa Xavier.', 'Truffle chocolate cake, made by hand by Teresa Xavier.'],
    footShop: ['Loja', 'Shop'],
    footHelp: ['Ajuda', 'Help'],
    footPickup: ['Recolha', 'Pick-up'],
    footContact: ['Contacto', 'Contact'],
    complaints: ['Livro de Reclamações', 'Complaints Book'],
    footFaq: ['Perguntas frequentes', 'FAQ'],
    photo: ['Fotografia: Mário Cerdeira', 'Photography: Mário Cerdeira'],
    order: ['Encomendar', 'Order'],
    yourOrder: ['A sua encomenda', 'Your order'],
    thanks: ['Obrigado', 'Thank you'],
    prototype: ['Isto é uma maqueta: não foi feita nenhuma encomenda nem cobrado nenhum valor.', 'This is a prototype: no order was placed and nothing was charged.'],
  };

  /* ---------- State ---------- */

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  let lang = store.get('ubolo-lang') === 'en' ? 'en' : 'pt';
  let size = 1, hasFill = false, fill = FILLS[0][0], gift = false, configOpen = false;
  let cart = [], mode = '', zone = '', point = '', day = 0, pay = 'mbway', errors = {};
  // Contact and address: kept in memory only, never stored.
  const info = { name: '', phone: '', email: '', street: '', postcode: '', city: '', notes: '' };
  try {
    const saved = JSON.parse(store.get('ubolo-cart') || 'null');
    if (saved && Array.isArray(saved.cart)) cart = saved.cart.filter(l => l && SIZES[l.s] && typeof l.p === 'number' && l.q > 0);
  } catch (e) { /* ignore */ }
  const save = () => store.set('ubolo-cart', JSON.stringify({ cart }));

  /* ---------- Helpers ---------- */

  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const L = pair => pair[lang === 'en' ? 1 : 0];
  const T = (pt, en) => (lang === 'en' ? en : pt);
  const eur = v => (lang === 'en' ? '€' + v : v + ' €');
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const curFill = () => (hasFill ? fill : '');
  const price = () => SIZES[size].price + (hasFill ? FILL_PRICE : 0);
  const fillName = id => { const f = FILLS.find(x => x[0] === id); return f ? L(f[1]) : ''; };
  const itemName = f => (f ? T('Ubolo com ', 'Ubolo with ') + fillName(f).toLowerCase() : 'Ubolo');
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const DATES = (() => {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + LEAD_DAYS);
    const out = [];
    while (out.length < 8) { if (DAYS.includes(d.getDay())) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
    return out;
  })();
  const fmtDate = d => d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });

  /* ---------- Configurator ---------- */

  function renderFills() {
    $('#fillChips').innerHTML = FILLS.map(([id, n]) =>
      `<label class="chip" data-fill="${id}"><input type="radio" name="fill" value="${id}"${id === fill ? ' checked' : ''}><span>${L(n)}</span></label>`).join('');
    // One photo per filling, stacked; the active one fades in. Built once, alt texts follow the language.
    const box = $('#fillPhotos');
    if (!box.children.length) {
      box.innerHTML = FILLS.map(([id]) =>
        `<picture class="fp-img" data-fill="${id}"><source type="image/webp" srcset="img/recheio-${id}-480.webp 480w, img/recheio-${id}-800.webp 800w" sizes="(max-width: 700px) 92vw, 300px"><img src="img/recheio-${id}-800.jpg" width="800" height="534" loading="lazy" decoding="async" alt=""></picture>`).join('');
    }
    FILLS.forEach(([id, n]) => { box.querySelector(`[data-fill="${id}"] img`).alt = T('Ubolo com ', 'Ubolo with ') + L(n).toLowerCase(); });
    showFill(fill);
  }

  // Show a filling's photo: the chosen one, or the one under the pointer while deciding.
  function showFill(id) {
    const f = FILLS.find(x => x[0] === id) || FILLS[0];
    $$('#fillPhotos .fp-img').forEach(p => p.classList.toggle('is-on', p.dataset.fill === f[0]));
    $('#fpName').textContent = L(f[1]);
  }

  function renderBuy() {
    $$('input[name="size"]').forEach(r => { r.checked = +r.value === size; });
    $$('[data-price]').forEach(el => { el.textContent = eur(SIZES[+el.dataset.price].price); });
    $$('.product').forEach(p => p.classList.toggle('is-selected', configOpen && +p.dataset.product === size));
    $$('[data-choose]').forEach(b => b.setAttribute('aria-expanded', String(configOpen && +b.dataset.choose === size)));
    $('#giftGo').setAttribute('aria-expanded', String(configOpen && gift));
    $('#cfgName').textContent = L(SIZES[size].name) + ' · ' + L(SIZES[size].slices);
    $('#addFill').checked = hasFill;
    $('#fills').hidden = !hasFill;
    showFill(fill);
    $('#gift').checked = gift;
    $('#dedWrap').hidden = !gift;
    $('#price').textContent = eur(price());
    $('#mprice').textContent = eur(price());
    $('#mlab').textContent = L(SIZES[size].name) + ' · ' + L(SIZES[size].slices);
    const n = $('#ded').value.length;
    $('#dedCount').textContent = T(`${n} de 200 caracteres`, `${n} of 200 characters`);
  }

  const config = $('#compra');
  function openConfig(opts = {}) {
    const wasOpen = configOpen;
    configOpen = true;
    config.classList.add('open');
    config.setAttribute('aria-hidden', 'false');
    config.inert = false;
    renderBuy();
    // Bring it into view only when it would otherwise open out of sight (the user asked for it).
    const reveal = () => {
      const r = config.getBoundingClientRect();
      const target = opts.focus ? $(opts.focus) : null;
      const hh = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh')) || 64) + 16;
      const toTop = r.top - hh;
      let dy = 0;
      if (opts.scroll || r.bottom < 80) dy = toTop;
      else if (r.bottom > innerHeight - 16) dy = Math.min(r.bottom - innerHeight + 24, toTop);
      if (Math.abs(dy) > 4) scrollTo({ top: scrollY + dy, behavior: reduce ? 'auto' : 'smooth' });
      if (target) target.focus({ preventScroll: true });
    };
    if (wasOpen || reduce) reveal(); else setTimeout(reveal, 240);
  }
  function closeConfig() {
    configOpen = false;
    config.classList.remove('open');
    config.setAttribute('aria-hidden', 'true');
    config.inert = true;
    renderBuy();
    const back = document.querySelector(`[data-choose="${size}"]`);
    if (back) back.focus({ preventScroll: true });
  }

  function addToCart() {
    const f = curFill(), m = gift ? $('#ded').value.trim() : '';
    const same = cart.find(l => l.s === size && l.f === f && l.g === gift && l.m === m);
    if (same) same.q++; else cart.push({ s: size, f, p: price(), q: 1, g: gift, m });
    save(); renderCart(); openCart(true);
  }

  /* ---------- Cart ---------- */

  function totals() {
    const sub = cart.reduce((a, l) => a + l.p * l.q, 0);
    const z = mode === 'home' ? ZONES.find(x => x.id === zone) : null;
    const fee = z ? z.fee : 0;
    return { sub, fee, tot: sub + fee };
  }

  function renderCart() {
    $('#count').textContent = count();
    if (!cart.length) {
      $('#dbody').innerHTML = `<p class="empty">${T('Ainda não escolheu nenhum Ubolo.', 'You haven’t chosen a Ubolo yet.')}</p>`;
      $('#dfoot').innerHTML = '';
      return;
    }
    const t = totals();
    $('#dbody').innerHTML =
      cart.map((l, k) => `<div class="line"><div>${esc(itemName(l.f))}<small>${L(SIZES[l.s].name)}, ${L(SIZES[l.s].slices)} · ${eur(l.p)}${l.g ? ' · ' + T('para oferecer', 'gift') : ''}</small>${l.m ? `<small>«${esc(l.m)}»</small>` : ''}</div>
        <div class="qty"><button type="button" data-q="${k}" data-d="-1" aria-label="${T('Menos', 'Less')}">−</button><span>${l.q}</span><button type="button" data-q="${k}" data-d="1" aria-label="${T('Mais', 'More')}">+</button></div></div>`).join('');
    renderCheckout(t);
  }

  // Delivery to the door (with the full address) or pick-up, then the day, the contact and the payment.
  function renderCheckout(t) {
    const err = k => errors[k] ? ` aria-invalid="true" aria-describedby="e-${k}"` : '';
    const msg = k => errors[k] ? `<p class="error" id="e-${k}">${errors[k]}</p>` : '';
    const input = (k, label, attrs) =>
      `<div class="field"><label for="f-${k}">${label}</label><input id="f-${k}" data-info="${k}" value="${esc(info[k])}" ${attrs}${err(k)}>${msg(k)}</div>`;
    const payOpts = [['mbway', 'MB WAY'], ['mb', T('Referência Multibanco', 'Multibanco reference')], ['card', T('Cartão ou Apple Pay', 'Card or Apple Pay')]];
    let where = '';
    if (mode === 'home') {
      where = `<div class="field"><label for="zone">${T('Zona', 'Area')}</label><select id="zone"${err('zone')}><option value="">${T('Escolher…', 'Choose…')}</option>${ZONES.map(z => `<option value="${z.id}"${z.id === zone ? ' selected' : ''}>${L(z.n)}, ${z.fee ? eur(z.fee) : T('grátis', 'free')}</option>`).join('')}</select>${msg('zone')}</div>
        ${input('street', T('Morada', 'Address'), 'type="text" autocomplete="street-address" placeholder="' + T('Rua, número, andar', 'Street, number, floor') + '"')}
        <div class="field-row">
          ${input('postcode', T('Código postal', 'Postcode'), 'type="text" inputmode="numeric" autocomplete="postal-code" placeholder="0000-000" maxlength="8"')}
          ${input('city', T('Localidade', 'Town'), 'type="text" autocomplete="address-level2"')}
        </div>
        ${input('notes', T('Indicações para a entrega (opcional)', 'Delivery notes (optional)'), 'type="text" placeholder="' + T('Código da porta, a quem entregar…', 'Door code, who to hand it to…') + '"')}`;
    } else if (mode === 'pickup') {
      where = `<fieldset class="field"${err('point')}><legend>${T('Onde quer recolher?', 'Where will you collect it?')}</legend>${PICKUPS.map(p => `<label class="check"><input type="radio" name="point" value="${p.id}"${p.id === point ? ' checked' : ''}>${L(p.n)}</label>`).join('')}${msg('point')}</fieldset>
        <p class="drawer-note">${T('Combinamos consigo a hora de recolha por mensagem.', 'We will arrange the pick-up time with you by message.')}</p>`;
    }
    $('#dbody').insertAdjacentHTML('beforeend', `
      <section class="drawer-step" aria-labelledby="stepWhere">
        <h3 id="stepWhere">${T('Como quer receber?', 'How would you like to receive it?')}</h3>
        <fieldset class="field"${err('mode')}><legend class="sr">${T('Entrega ou recolha', 'Delivery or pick-up')}</legend>
          <div class="choice">
            <label class="opt"><input type="radio" name="mode" value="home"${mode === 'home' ? ' checked' : ''}><span>${T('Entrega em casa', 'Home delivery')}<small>${T('Na morada que indicar', 'At the address you give')}</small></span></label>
            <label class="opt"><input type="radio" name="mode" value="pickup"${mode === 'pickup' ? ' checked' : ''}><span>${T('Recolha', 'Pick-up')}<small>${T('Grátis', 'Free')}</small></span></label>
          </div>${msg('mode')}
        </fieldset>
        ${where}
        <div class="field"><label for="day">${mode === 'pickup' ? T('Dia de recolha', 'Pick-up day') : T('Dia de entrega', 'Delivery day')}</label><select id="day">${DATES.map((d, i) => `<option value="${i}"${i === day ? ' selected' : ''}>${fmtDate(d)}</option>`).join('')}</select></div>
      </section>
      <section class="drawer-step" aria-labelledby="stepContact">
        <h3 id="stepContact">${T('Os seus dados', 'Your details')}</h3>
        ${input('name', T('Nome', 'Name'), 'type="text" autocomplete="name"')}
        ${input('phone', T('Telemóvel', 'Mobile phone'), 'type="tel" autocomplete="tel" inputmode="tel" placeholder="912 345 678"')}
        ${input('email', 'Email', 'type="email" autocomplete="email"')}
      </section>
      <section class="drawer-step" aria-labelledby="stepPay">
        <h3 id="stepPay">${T('Pagamento', 'Payment')}</h3>
        <fieldset class="field"><legend class="sr">${T('Pagamento', 'Payment')}</legend>${payOpts.map(o => `<label class="check"><input type="radio" name="pay" value="${o[0]}"${pay === o[0] ? ' checked' : ''}>${o[1]}</label>`).join('')}</fieldset>
      </section>`);
    const feeText = mode === 'pickup' ? T('Grátis', 'Free') : (mode === 'home' && zone ? (t.fee ? eur(t.fee) : T('Grátis', 'Free')) : T('Por escolher', 'Not chosen yet'));
    const missing = Object.keys(errors).length;
    $('#dfoot').innerHTML =
      `<div class="tot"><span>Subtotal</span><span>${eur(t.sub)}</span></div>
       <div class="tot"><span>${mode === 'pickup' ? T('Recolha', 'Pick-up') : T('Entrega', 'Delivery')}</span><span>${feeText}</span></div>
       <div class="tot big"><span>Total</span><span>${eur(t.tot)}</span></div>
       <button type="button" class="btn btn-block" id="checkout">${T('Pagar', 'Pay')} · ${eur(t.tot)}</button>
       ${missing ? `<p class="error" role="alert">${T('Falta completar alguns dados. Reveja os campos assinalados.', 'Some details are missing. Please check the highlighted fields.')}</p>` : ''}`;
  }

  // Check what the order needs. Returns the errors, keyed by field.
  function validate() {
    const e = {};
    if (!mode) e.mode = T('Escolha entrega em casa ou recolha.', 'Choose home delivery or pick-up.');
    if (mode === 'home') {
      if (!zone) e.zone = T('Escolha a zona de entrega.', 'Choose the delivery area.');
      if (!info.street.trim()) e.street = T('Indique a morada.', 'Enter the address.');
      if (!/^\d{4}-?\d{3}$/.test(info.postcode.trim())) e.postcode = T('Formato: 0000-000.', 'Format: 0000-000.');
      if (!info.city.trim()) e.city = T('Indique a localidade.', 'Enter the town.');
    }
    if (mode === 'pickup' && !point) e.point = T('Escolha o local de recolha.', 'Choose where to collect it.');
    if (!info.name.trim()) e.name = T('Indique o seu nome.', 'Enter your name.');
    if (info.phone.replace(/\D/g, '').length < 9) e.phone = T('Indique um número de telemóvel.', 'Enter a mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email.trim())) e.email = T('Indique um email válido.', 'Enter a valid email.');
    return e;
  }

  let lastFocus = null;
  function openCart(open) {
    document.body.classList.toggle('cart-open', open);
    const d = $('#drawer');
    d.setAttribute('aria-hidden', String(!open));
    d.inert = !open;
    if (open) { lastFocus = document.activeElement; $('#closeCart').focus(); }
    else if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function checkout() {
    errors = validate();
    const first = Object.keys(errors)[0];
    if (first) {
      renderCart();
      const target = { mode: 'input[name="mode"]', zone: '#zone', point: 'input[name="point"]' }[first] || `#f-${first}`;
      const el = $(target); if (el) el.focus();
      return;
    }
    const t = totals();
    const msg = { mbway: T('Enviámos um pedido MB WAY', 'We sent an MB WAY request'), mb: T('Gerámos a referência Multibanco', 'We generated the Multibanco reference'), card: T('Pagamento com cartão', 'Card payment') }[pay];
    const when = fmtDate(DATES[day]);
    const pc = info.postcode.trim().replace(/^(\d{4})(\d{3})$/, '$1-$2');
    const where = mode === 'home'
      ? T(`Entrega em ${info.street.trim()}, ${pc} ${info.city.trim()}, ${when}.`, `Delivery to ${info.street.trim()}, ${pc} ${info.city.trim()}, ${when}.`)
      : T(`Recolha em ${L(PICKUPS.find(p => p.id === point).n)}, ${when}. Combinamos a hora por mensagem.`, `Pick-up at ${L(PICKUPS.find(p => p.id === point).n)}, ${when}. We will arrange the time by message.`);
    $('#doneP').textContent = T(`${msg} de ${eur(t.tot)}. ${where}`, `${msg} for ${eur(t.tot)}. ${where}`);
    $('#dlg-done').showModal();
  }

  /* ---------- Language ---------- */

  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';
    $$('[data-i18n]').forEach(el => { const v = I18N[el.dataset.i18n]; if (v) el.textContent = L(v); });
    $$('[data-i18n-alt]').forEach(el => { const v = I18N[el.dataset.i18nAlt]; if (v) el.alt = L(v); });
    $$('[data-i18n-aria]').forEach(el => { const v = I18N[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', L(v)); });
    $$('[data-fee]').forEach(el => { el.textContent = eur(+el.dataset.fee); });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (prepFrame.classList.contains('playing')) prepPlay.textContent = L(I18N.stopPrep);
    renderFills(); renderBuy(); renderCart(); renderReviews();
  }

  function renderReviews() {
    const sec = $('#opinioes');
    sec.hidden = !REVIEWS.length;
    $('#reviewsList').innerHTML = REVIEWS.map(r =>
      `<li><blockquote><p>${L(['«', '\u201C'])}${esc(L(r.text))}${L(['»', '\u201D'])}</p></blockquote><p class="who">${esc(r.name)}${r.place ? ', ' + esc(r.place) : ''}</p></li>`).join('');
  }

  /* ---------- Teresa: the clip plays inside its own vertical frame ---------- */

  const prepFrame = $('#teresaMedia'), prepVideo = $('#prepVideo'), prepPlay = $('#prepPlay');
  function stopPrep(focus) {
    prepVideo.pause();
    prepFrame.classList.remove('playing');
    prepPlay.textContent = L(I18N.watchPrep);
    if (focus) prepPlay.focus({ preventScroll: true });
  }
  prepPlay.addEventListener('click', () => {
    if (prepFrame.classList.contains('playing')) { stopPrep(true); return; }
    prepFrame.querySelectorAll('.frame-error').forEach(el => el.remove());
    if (!prepVideo.getAttribute('src')) { prepVideo.src = PREP_CLIP; prepVideo.load(); }
    try { prepVideo.currentTime = 0; } catch (e) { /* not ready */ }
    const go = () => {
      prepFrame.classList.add('playing');
      prepPlay.textContent = L(I18N.stopPrep);
      const p = prepVideo.play(); if (p && p.catch) p.catch(() => stopPrep(false));
    };
    if (prepVideo.readyState >= 3) go(); else prepVideo.addEventListener('canplay', go, { once: true });
  });
  prepVideo.addEventListener('ended', () => stopPrep(true));
  prepFrame.addEventListener('click', () => prepPlay.click());
  prepVideo.addEventListener('error', () => {
    stopPrep(false);
    const el = document.createElement('p');
    el.className = 'frame-error'; el.setAttribute('role', 'alert');
    el.textContent = T('Não foi possível carregar o vídeo.', 'The video could not be loaded.');
    prepFrame.appendChild(el);
  });

  /* ---------- FAQ deep link (ingredients from the configurator) ---------- */

  $$('[data-faq-open]').forEach(a => a.addEventListener('click', e => {
    const d = document.getElementById(a.dataset.faqOpen);
    if (!d) return;
    e.preventDefault();
    d.open = true;
    d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    d.querySelector('summary').focus({ preventScroll: true });
    history.replaceState(null, '', '#' + d.id);
  }));
  if (location.hash.startsWith('#faq-')) { const d = document.getElementById(location.hash.slice(1)); if (d) d.open = true; }

  /* ---------- Events ---------- */

  $('#buyForm').addEventListener('submit', e => { e.preventDefault(); addToCart(); });
  $('#ded').addEventListener('input', renderBuy);
  // Typing updates the details in memory; a fixed field loses its error without a re-render (focus stays put).
  $('#dbody').addEventListener('input', e => {
    const k = e.target.dataset.info;
    if (!k) return;
    info[k] = e.target.value;
    if (errors[k] && !validate()[k]) {
      delete errors[k];
      e.target.removeAttribute('aria-invalid'); e.target.removeAttribute('aria-describedby');
      const m = $('#e-' + k); if (m) m.remove();
      if (!Object.keys(errors).length) { const g = $('#dfoot .error'); if (g) g.remove(); }
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.name === 'size') { size = +t.value; renderBuy(); }
    else if (t.name === 'fill') { fill = t.value; renderBuy(); }
    else if (t.id === 'addFill') { hasFill = t.checked; renderBuy(); }
    else if (t.id === 'gift') { gift = t.checked; renderBuy(); if (gift) $('#ded').focus(); }
    else if (t.name === 'mode') { mode = t.value; delete errors.mode; renderCart(); $(`input[name="mode"][value="${mode}"]`).focus(); }
    else if (t.id === 'zone') { zone = t.value; if (zone) delete errors.zone; renderCart(); $('#zone').focus(); }
    else if (t.name === 'point') { point = t.value; delete errors.point; renderCart(); $(`input[name="point"][value="${point}"]`).focus(); }
    else if (t.id === 'day') { day = +t.value; }
    else if (t.name === 'pay') { pay = t.value; }
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set('ubolo-lang', lang); applyLang(); }
    else if (b.dataset.choose !== undefined) {
      // Changing size keeps the filling and the gift choice.
      size = +b.dataset.choose;
      openConfig({});
    }
    else if (b.id === 'giftGo') {
      gift = true;
      openConfig({ scroll: true, focus: '#ded' });
    }
    else if (b.id === 'mgo') openConfig({ scroll: true });
    else if (b.id === 'closeConfig') closeConfig();
    else if (b.dataset.q !== undefined) {
      const k = +b.dataset.q; cart[k].q += +b.dataset.d;
      if (cart[k].q < 1) cart.splice(k, 1);
      save(); renderCart();
      const again = $(`[data-q="${k}"][data-d="${b.dataset.d}"]`);
      (again || $('#closeCart')).focus();
    }
    else if (b.id === 'openCart') openCart(true);
    else if (b.id === 'closeCart') openCart(false);
    else if (b.id === 'checkout') checkout();
    else if (b.id === 'doneOk') { $('#dlg-done').close(); cart = []; errors = {}; save(); renderCart(); openCart(false); }
  });

  $('#scrim').addEventListener('click', () => openCart(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('cart-open')) openCart(false);
    else if (prepFrame.classList.contains('playing')) stopPrep(true);
  });

  /* ---------- Header, mobile bar ---------- */

  const header = $('#hd');
  const syncHeader = () => document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px');
  syncHeader();
  window.addEventListener('resize', syncHeader);
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 24), { passive: true });
  header.addEventListener('transitionend', syncHeader);

  // Mobile bar: only once the shop (cakes and configurator) has scrolled out of view above.
  if ('IntersectionObserver' in window) {
    const bar = $('#mbar'), mgo = $('#mgo');
    new IntersectionObserver(([en]) => {
      const on = !en.isIntersecting && en.boundingClientRect.top < 0;
      bar.classList.toggle('on', on);
      bar.setAttribute('aria-hidden', String(!on));
      mgo.tabIndex = on ? 0 : -1;
    }).observe($('#loja'));
  }

  /* ---------- Filling preview while deciding (pointer or keyboard focus) ---------- */

  const chipsBox = $('#fillChips');
  chipsBox.addEventListener('pointerover', e => { const c = e.target.closest('.chip'); if (c) showFill(c.dataset.fill); });
  chipsBox.addEventListener('pointerleave', () => showFill(fill));
  chipsBox.addEventListener('focusin', e => { const c = e.target.closest('.chip'); if (c) showFill(c.dataset.fill); });
  chipsBox.addEventListener('focusout', () => showFill(fill));

  /* ---------- Photos that act like their buttons ---------- */

  $$('[data-pick]').forEach(pic => pic.addEventListener('click', () => { size = +pic.dataset.pick; openConfig({}); }));
  const giftPic = $('[data-gift-pic]');
  if (giftPic) giftPic.addEventListener('click', () => $('#giftGo').click());

  /* ---------- Motion: reveals, parallax, cursor. Off with reduced motion. ---------- */

  if (!reduce && 'IntersectionObserver' in window) {
    const root = document.documentElement;
    const groups = [
      ['.dip-cut picture, .dip-gift picture, .kitchen-media, .more-item picture', 'rv-img'],
      ['.dip-cut figcaption, .dip-gift-text > *, .kitchen-quote, .kitchen-text > *, .section-title, .more-item h3, .more-item p, .more-item .text-link, .delivery-text p, .fees tr, .insta-head .text-link, .insta-strip li, .faq details', 'rv'],
    ];
    const targets = [];
    groups.forEach(([sel, cls]) => $$(sel).forEach(el => {
      // Never hide what is already on screen when the page loads.
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add(cls); targets.push(el);
    }));
    // Stagger siblings that enter together.
    const seen = new Map();
    targets.forEach(el => {
      const k = el.parentElement, i = seen.get(k) || 0;
      seen.set(k, i + 1);
      el.style.setProperty('--d', Math.min(i * 0.09, 0.45) + 's');
    });
    root.classList.add('rv-on');
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    targets.forEach(el => io.observe(el));

    // Slow parallax inside the photo frames (the image is scaled 1.12 so its edges never show).
    const px = $$('.dip-cut picture, .dip-gift picture, .more-item picture');
    px.forEach(el => el.classList.add('px'));
    let ticking = false;
    const parallax = () => {
      ticking = false;
      px.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > innerHeight + 100) return;
        const prog = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
        el.querySelector('img').style.translate = `0 ${(-prog * r.height * 0.06).toFixed(1)}px`;
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    parallax();

    // Cursor: fine pointers only.
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      root.classList.add('cursor-fine');
      const cur = document.createElement('div');
      cur.className = 'cursor'; cur.setAttribute('aria-hidden', 'true');
      cur.innerHTML = '<span></span>';
      document.body.appendChild(cur);
      const label = cur.firstChild;
      let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
      const loop = () => {
        cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
        cur.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
      };
      document.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        x = e.clientX; y = e.clientY;
        if (!cur.classList.contains('on')) { cx = x; cy = y; cur.classList.add('on'); }
        if (!raf) raf = requestAnimationFrame(loop);
        const media = e.target.closest('[data-cursor]');
        if (media) {
          let key = media.dataset.cursor;
          if (media === prepFrame && prepFrame.classList.contains('playing')) key = 'cursorStop';
          label.textContent = L(I18N[key]);
          cur.classList.add('label'); cur.classList.remove('link');
        } else {
          cur.classList.remove('label');
          cur.classList.toggle('link', !!e.target.closest('a, button, summary, label, select, .opt, .chip'));
        }
      }, { passive: true });
      document.addEventListener('pointerleave', () => cur.classList.remove('on'));
      document.documentElement.addEventListener('mouseleave', () => cur.classList.remove('on'));

      // The cake follows the pointer a little inside its frame.
      $$('.product-photo').forEach(pic => {
        const img = pic.querySelector('img');
        pic.addEventListener('pointermove', e => {
          const r = pic.getBoundingClientRect();
          const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
          img.style.translate = `${(dx * 10).toFixed(1)}px ${(dy * 6).toFixed(1)}px`;
        });
        pic.addEventListener('pointerleave', () => { img.style.translate = ''; });
      });
    }
  }

  applyLang();
})();
