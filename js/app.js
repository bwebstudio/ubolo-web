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
  // Box illustrations: data/coleccion.json links each one to its art and its band.
  // This copy is only used if that file cannot be read (for example, when the page is opened from disk).
  let BOXES = [
    { id: 'cacau', label: 'Cacau', art: 'img/caixa/cacau', artWidth: 720, pattern: 'img/caixa/damero-cacau-tira.svg', edge: 'img/caixa/damero-borde.svg', color: '#681629' },
    { id: 'maracuja', label: 'Maracujá', art: 'img/caixa/maracuja', artWidth: 625, pattern: 'img/caixa/rayas-maracuja-tira.svg', edge: 'img/caixa/rayas-maracuja.svg', color: '#28331E' },
    { id: 'laranjeira', label: 'Laranjeira', art: 'img/caixa/laranjeira', artWidth: 625, pattern: 'img/caixa/rombos-laranjeira-tira.svg', edge: 'img/caixa/rombos-laranjeira.svg', color: '#142137' },
    { id: 'figueira', label: 'Figueira', art: 'img/caixa/figueira', artWidth: 625, pattern: 'img/caixa/ondas-figueira-tira.svg', edge: 'img/caixa/ondas-figueira.svg', color: '#963D2B' },
  ];
  // Customer reviews. Only real ones, with the customer's permission, or public Instagram posts quoted word for word.
  // text: [PT, EN]; Instagram quotes keep their original wording in both. handle: the original user, kept even when
  // the credit shown is shorter. via: 'story' (shared on Instagram) or 'comment' (comment on Instagram), with its link.
  // While this list is empty, the section does not appear.
  const REVIEWS = [
    { text: ['Lo compré en una visita a Cascais y desde entonces es mi favorito. Cada vez que vuelvo, me llevo uno.', 'I bought it on a visit to Cascais and it has been my favourite ever since. Every time I come back, I take one home.'], name: 'Lucila Marzocchini', place: 'Madrid' },
    { text: ['O que mais gostei foi da textura. É denso, mas derrete na boca. É daqueles bolos de que apetece cortar mais uma fatia.', 'What I liked most was the texture. It is dense, but it melts in your mouth. It is one of those cakes you want another slice of.'], name: 'Jaime Pinto', place: 'Estoril' },
    { text: ['Já provei muitos bolos de chocolate e este é diferente: textura de trufa e cacau de verdade.', 'I have tried many chocolate cakes and this one is different: a truffle texture and real cocoa.'], name: 'Madalena Carvalho', place: 'Palmela' },
    { text: ['o melhor bolo de chocolate que provei nos últimos tempos', 'o melhor bolo de chocolate que provei nos últimos tempos'], name: 'Susana', handle: '@susanagodinhoantunes', via: 'story', url: 'https://www.instagram.com/stories/highlights/17982012577687807/' },
    { text: ['o teu ubolo é o máximo', 'o teu ubolo é o máximo'], name: '@rialeitao', handle: '@rialeitao', via: 'comment', url: 'https://www.instagram.com/p/Cml-ZlPsRPP/' },
    { text: ['Delícia!!!!', 'Delícia!!!!'], name: '@pablovillarrealgarcia', handle: '@pablovillarrealgarcia', via: 'story', url: 'https://www.instagram.com/stories/highlights/17982012577687807/' },
  ];
  // Delivered by the Ubolo team itself.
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
    skip: ['Ir para a encomenda', 'Skip to ordering'],
    menu: ['Menu', 'Menu'],
    home: ['Ubolo, início', 'Ubolo, home'],
    navCake: ['O bolo', 'The cake'],
    navCollection: ['A coleção', 'The collection'],
    cart: ['Carrinho', 'Cart'],
    heroL1: ['Bolo de', 'Truffle'],
    heroL2: ['chocolate', 'chocolate'],
    heroL3: ['trufado.', 'cake.'],
    heroAlt: ['Ubolo, um bolo de chocolate trufado baixo, polvilhado de cacau, com uma fatia retirada', 'Ubolo, a low truffle chocolate cake dusted with cocoa, with one slice taken out'],
    collTitle: ['Encomendar um Ubolo', 'Order a Ubolo'],
    boxLegend: ['Caixa ilustrada', 'Illustrated box'],
    boxIncluded: ['incluída', 'included'],
    seeBoxes: ['Ver as caixas', 'See the boxes'],
    sizeLegend: ['Escolha o tamanho', 'Choose the size'],
    small: ['Pequeno', 'Small'],
    large: ['Grande', 'Large'],
    slices8: ['8 fatias', '8 slices'],
    slices16: ['16 fatias', '16 slices'],
    order: ['Encomendar', 'Order'],
    fillPick: ['Recheio', 'Filling'],
    fillHint: ['Opcional, +10 €. A fotografia é ilustrativa.', 'Optional, +€10. The photo is illustrative.'],
    noFill: ['Sem recheio', 'No filling'],
    isGift: ['É para oferecer', 'It’s a gift'],
    dedLabel: ['Dedicatória para o cartão', 'Message for the card'],
    total: ['Total', 'Total'],
    addToCart: ['Adicionar ao carrinho', 'Add to cart'],
    notice: ['48 h de antecedência', '48 h notice'],
    seeDelivery: ['Entregas e recolhas', 'Delivery and pick-up'],
    ingredientsLink: ['Ingredientes e alérgenos', 'Ingredients and allergens'],
    close: ['Fechar', 'Close'],
    fillNote: ['Fotografia ilustrativa. A decoração pode variar.', 'Illustrative photo. The decoration may vary.'],
    boxesTitle: ['Quatro faixas, o mesmo bolo.', 'Four bands, one cake.'],
    boxesLead: ['Cada Ubolo segue numa caixa kraft, com uma ilustração por dentro e a faixa por cima. Há quatro desenhos; o bolo é sempre o mesmo.', 'Every Ubolo goes in a kraft box, with an illustration inside and the band on top. There are four designs; the cake is always the same.'],
    cakeTitle: ['Intenso, cremoso e aveludado.', 'Intense, creamy and velvety.'],
    cakeLead: ['Um bolo de chocolate trufado, baixo e denso, feito à mão por encomenda. A receita é de Teresa Xavier.', 'A low, dense truffle chocolate cake, made by hand to order. The recipe is Teresa Xavier’s.'],
    factSizes: ['Tamanhos', 'Sizes'],
    factFills: ['Recheios, +10 €', 'Fillings, +€10'],
    factLead: ['Antecedência', 'Notice'],
    factKeep: ['Conservação', 'Keeping'],
    cutAlt: ['Uma fatia de Ubolo com uma framboesa, com o interior cremoso à vista', 'A slice of Ubolo with a raspberry, its creamy centre showing'],
    firstCut: ['O primeiro corte', 'The first cut'],
    giftAlt: ['O Ubolo na caixa aberta com a ilustração de cacau, ao lado da caixa fechada com a faixa e um cartão escrito à mão: «Para ti, com carinho.»', 'The Ubolo in its open box with the cacao illustration, next to the closed box with its band and a handwritten card: “Para ti, com carinho.”'],
    giftTitle: ['Para oferecer', 'To give'],
    giftLead: ['Escolha a ilustração da caixa e escreva a dedicatória: segue num cartão, com o bolo.', 'Choose the box illustration and write your message: it goes on a card, with the cake.'],
    giveUbolo: ['Oferecer um Ubolo', 'Give a Ubolo'],
    reviewsTitle: ['O que dizem', 'What people say'],
    quote: ['«O chocolate sempre foi a minha perdição. Provei bolos de chocolate pelo mundo inteiro e fiz o Ubolo para ser o melhor de todos.»', '“Chocolate has always been my weakness. I tasted chocolate cakes all over the world and made Ubolo to be the best of them.”'],
    teresaAlt: ['Teresa a verter a massa de chocolate na forma', 'Teresa pouring the chocolate batter into the tin'],
    kitchenTitle: ['Na cozinha da Teresa', 'In Teresa’s kitchen'],
    training: ['Teresa Xavier formou-se no Le Cordon Bleu e como Mestra Chocolateira na academia Callebaut, na Bélgica.', 'Teresa Xavier trained at Le Cordon Bleu and as a Master Chocolatier at the Callebaut academy in Belgium.'],
    watchPrep: ['Ver a preparação', 'Watch the preparation'],
    stopPrep: ['Parar o vídeo', 'Stop the video'],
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
    askWhatsApp: ['Perguntar pelo WhatsApp', 'Ask on WhatsApp'],
    contactTitle: ['Ainda com dúvidas?', 'Still have a question?'],
    contactText: ['Escreva-nos pelo WhatsApp ou por email e ajudamos com a sua encomenda.', 'Message us on WhatsApp or by email and we will help with your order.'],
    waLabel: ['Escrever no WhatsApp', 'Message us on WhatsApp'],
    revPrev: ['Opinião anterior', 'Previous review'],
    revNext: ['Opinião seguinte', 'Next review'],
    revList: ['Opiniões de clientes', 'Customer reviews'],
    mailLabel: ['Escrever um email', 'Send an email'],
    waFloat: ['Falar connosco pelo WhatsApp', 'Chat with us on WhatsApp'],
    waHello: ['Olá! Tenho uma pergunta sobre o Ubolo.', 'Hello! I have a question about Ubolo.'],
    waSpecial: ['Olá! Gostaria de encomendar uma edição especial do Ubolo.', 'Hello! I would like to order a special edition Ubolo.'],
    waEvents: ['Olá! Gostaria de encomendar Ubolos para um evento.', 'Hello! I would like to order Ubolos for an event.'],
    delTitle: ['Entregas e recolhas', 'Delivery and pick-up'],
    delP1: ['Entregamos em casa, na morada que indicar ao encomendar. A entrega é feita pela própria equipa Ubolo.', 'We deliver to your door, at the address you give when you order. The Ubolo team delivers it in person.'],
    delP2: ['Se preferir, pode recolher o seu Ubolo sem custo no Casino Estoril ou em Pinhal Novo.', 'If you prefer, you can collect your Ubolo free of charge at Casino Estoril or in Pinhal Novo.'],
    delP3: ['Cada Ubolo é feito à mão por encomenda, com 48 h de antecedência. No carrinho, escolha entrega ou recolha e o dia.', 'Every Ubolo is made by hand to order, with 48 hours’ notice. In the cart, choose delivery or pick-up and the day.'],
    feesHome: ['Entrega em casa', 'Home delivery'],
    feesPickup: ['Recolha', 'Pick-up'],
    spotTbc: ['local a confirmar', 'exact spot to be confirmed'],
    zoneCO: ['Cascais e Oeiras', 'Cascais and Oeiras'],
    zoneLX: ['Lisboa', 'Lisbon'],
    freeCap: ['Grátis', 'Free'],
    payLabel: ['Encomenda e pagamento', 'Order and payment'],
    payMethods: ['pelo WhatsApp. Escolhe tudo aqui e a encomenda segue já escrita numa mensagem.', 'on WhatsApp. Choose everything here and the order goes as a ready-written message.'],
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
    qPay: ['Como encomendo e pago?', 'How do I order and pay?'],
    aPay: ['Escolha o bolo e a forma de receber aqui na página e envie a encomenda pelo WhatsApp. Respondemos a confirmar a disponibilidade e combinamos consigo o pagamento.', 'Choose the cake and how to receive it here on the page, then send the order on WhatsApp. We reply to confirm availability and arrange the payment with you.'],
    qDelivery: ['Entregam em casa? Posso recolher?', 'Do you deliver to my door? Can I collect?'],
    aDelivery: ['Sim. Entregamos na morada que indicar no carrinho: grátis em Cascais, Oeiras e Setúbal, e 10 € em Lisboa. Também pode recolher sem custo no Casino Estoril ou em Pinhal Novo (local a confirmar). Escolha a opção e o dia ao encomendar.', 'Yes. We deliver to the address you give in the cart: free in Cascais, Oeiras and Setúbal, and €10 in Lisbon. You can also collect free of charge at Casino Estoril or in Pinhal Novo (exact spot to be confirmed). Choose the option and the day when you order.'],
    qBoxes: ['As caixas mudam o sabor?', 'Do the boxes change the flavour?'],
    aBoxes: ['Não. Os quatro desenhos são da faixa da caixa. O bolo é o mesmo; o sabor só muda se escolher um recheio.', 'No. The four designs are for the band on the box. The cake is the same; the flavour only changes if you choose a filling.'],
    qLarge: ['Fazem encomendas grandes?', 'Do you take large orders?'],
    aLarge: ['Para eventos, empresas ou várias unidades, fale connosco pelo WhatsApp. Confirmamos a disponibilidade para a sua data.', 'For events, companies or several cakes, message us on WhatsApp. We will confirm availability for your date.'],
    qIngr: ['Ingredientes e alérgenos', 'Ingredients and allergens'],
    aIngr1: ['O Ubolo leva chocolate e manteiga, por isso contém leite. Os recheios de doce de leite e de chocolate branco também contêm leite, e o de pistácio contém frutos de casca rija.', 'Ubolo is made with chocolate and butter, so it contains milk. The dulce de leche and white chocolate fillings also contain milk, and the pistachio filling contains tree nuts.'],
    aIngr2: ['Estamos a preparar a lista completa de ingredientes. Se tiver alguma alergia, fale connosco pelo WhatsApp antes de encomendar.', 'We are preparing the full ingredient list. If you have an allergy, please message us on WhatsApp before ordering.'],
    qGift: ['Como funciona a oferta?', 'How do gifts work?'],
    aGift: ['Marque «É para oferecer» na encomenda e escreva a dedicatória, até 200 caracteres. Segue num cartão, com o bolo.', 'Tick “It’s a gift” when you order and write your message, up to 200 characters. It goes on a card, with the cake.'],
    footLine: ['Bolo de chocolate trufado, feito à mão por Teresa Xavier.', 'Truffle chocolate cake, made by hand by Teresa Xavier.'],
    footShop: ['Loja', 'Shop'],
    footHelp: ['Ajuda', 'Help'],
    footReceive: ['Entrega e recolha', 'Delivery and pick-up'],
    footZones: ['Entrega: Cascais, Oeiras e Setúbal grátis; Lisboa 10 €', 'Delivery: free in Cascais, Oeiras and Setúbal; Lisbon €10'],
    footContact: ['Contacto', 'Contact'],
    footFaq: ['Perguntas frequentes', 'FAQ'],
    photo: ['Fotografia: Mário Cerdeira', 'Photography: Mário Cerdeira'],
    thanks: ['Falta enviar a mensagem', 'Now send the message'],
    prototype: ['A encomenda só fica feita depois de a confirmarmos pelo WhatsApp.', 'The order is only placed once we confirm it on WhatsApp.'],
    doneSent: ['Já enviei', 'I have sent it'],
    doneAgain: ['Abrir o WhatsApp outra vez', 'Open WhatsApp again'],
  };

  /* ---------- State ---------- */

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  let lang = store.get('ubolo-lang') === 'en' ? 'en' : 'pt';
  let size = 0, box = 'cacau', hasFill = false, fill = FILLS[0][0], gift = false, configOpen = false;
  let cart = [], stage = 'details', mode = '', zone = '', point = '', day = 0, errors = {};
  // Contact and address: kept in memory only, never stored.
  const info = { name: '', street: '', postcode: '', city: '', notes: '' };
  try {
    const saved = JSON.parse(store.get('ubolo-cart') || 'null');
    if (saved && Array.isArray(saved.cart)) {
      cart = saved.cart.filter(l => l && SIZES[l.s] && typeof l.p === 'number' && l.q > 0)
        .map(l => ({ ...l, b: BOXES.some(x => x.id === l.b) ? l.b : 'cacau' }));
    }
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
  const boxOf = id => BOXES.find(b => b.id === id) || BOXES[0];
  const boxName = id => T('Caixa ', 'Box: ') + boxOf(id).label;
  const sizeName = s => `${L(SIZES[s].name)} · ${L(SIZES[s].slices)}`;
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const DATES = (() => {
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + LEAD_DAYS);
    const out = [];
    while (out.length < 8) { if (DAYS.includes(d.getDay())) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
    return out;
  })();
  const fmtDate = d => d.toLocaleDateString(lang === 'en' ? 'en-GB' : 'pt-PT', { weekday: 'long', day: 'numeric', month: 'long' });

  /* ---------- The chosen box: small swatches and a card in the corner of the cake photo ---------- */

  function renderBoxPick() {
    const b = boxOf(box);
    $$('input[name="box"]').forEach(r => { r.checked = r.value === box; });
    $$('.bx').forEach(l => {
      const x = boxOf(l.dataset.box);
      const art = l.querySelector('.bx-art');
      if (art.dataset.src !== x.art) { art.dataset.src = x.art; art.style.backgroundImage = `url(${x.art}-480.webp)`; }
    });
    const card = $('#boxCard');
    if (card.dataset.box === box) return;
    const changed = !!card.dataset.box;
    card.dataset.box = box;
    $('#bcArt').style.backgroundImage = `url(${b.art}-480.webp)`;
    $('#bcBand').style.backgroundImage = `url(${b.pattern})`;
    if (changed && !reduce) { card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap'); }
  }

  // The four designs: the illustration with the band across it. Information only: the box is chosen when ordering.
  function renderLids() {
    $('#lids').innerHTML = BOXES.map(b => `<li><figure class="lid" data-box="${b.id}" style="--c:${b.color}">
      <span class="lid-top" role="img" aria-label="${esc(T('Ilustração ', 'Illustration ') + b.label + T(', com a faixa', ', with the band'))}">
        <img src="${b.art}-480.webp" width="480" height="480" loading="lazy" decoding="async" alt="">
        <span class="lid-band" style="background-image:url(${b.pattern});background-size:100% auto"></span>
        <span class="lid-label" aria-hidden="true"><b>UBOLO</b><i>${T('Bolo de chocolate trufado', 'Truffle chocolate cake')}</i></span></span>
      <figcaption class="lid-name"><b>${esc(b.label)}</b></figcaption>
    </figure></li>`).join('');
  }

  /* ---------- Configurator ---------- */

  function renderFills() {
    $('#fillSel').innerHTML = `<option value="">${L(I18N.noFill)}</option>` +
      FILLS.map(([id, n]) => `<option value="${id}">${L(n)}, +${eur(FILL_PRICE)}</option>`).join('');
    // One photo per filling, stacked; the active one fades in. Built once, alt texts follow the language.
    const ph = $('#fillPhotos');
    if (!ph.children.length) {
      ph.innerHTML = `<picture class="fp-img" data-fill=""><source type="image/webp" srcset="img/bolo-trufado-600.webp 600w, img/bolo-trufado-900.webp 900w, img/bolo-trufado-1122.webp 1122w" sizes="(max-width: 760px) 92vw, 660px"><img src="img/bolo-trufado-900.jpg" width="900" height="1125" decoding="async" alt=""></picture>` +
        FILLS.map(([id]) =>
        `<picture class="fp-img" data-fill="${id}"><source type="image/webp" srcset="img/recheio-${id}-480.webp 480w, img/recheio-${id}-800.webp?v=2 800w, img/recheio-${id}-1200.webp 1200w, img/recheio-${id}-1800.webp 1800w" sizes="(max-width: 760px) 104vw, 1000px"><img src="img/recheio-${id}-1200.jpg" width="1200" height="801" loading="lazy" decoding="async" alt=""></picture>`).join('');
    }
    ph.querySelector('[data-fill=""] img').alt = T('Ubolo sem recheio, polvilhado com cacau', 'Ubolo with no filling, dusted with cocoa');
    FILLS.forEach(([id, n]) => { ph.querySelector(`[data-fill="${id}"] img`).alt = T('Ubolo com ', 'Ubolo with ') + L(n).toLowerCase(); });
    $('#fillList').textContent = FILLS.map(f => L(f[1])).join(', ') + '.';
    showFill();
  }

  // The cake photo follows the filling; the caption says what is in the box.
  function showFill() {
    const id = hasFill ? fill : '';
    $$('#fillPhotos .fp-img').forEach(p => p.classList.toggle('is-on', p.dataset.fill === id));
    $('#stageCap').textContent = (hasFill ? T('Com ', 'With ') + fillName(fill).toLowerCase() : L(I18N.noFill)) + ' · ' + boxName(box);
  }

  function renderBuy() {
    $$('input[name="size"]').forEach(r => { r.checked = +r.value === size; });
    $$('[data-price]').forEach(el => { el.textContent = eur(SIZES[+el.dataset.price].price); });
    $('#orderGo').setAttribute('aria-expanded', String(configOpen));
    $('#giftGo').setAttribute('aria-expanded', String(configOpen && gift));
    $('#cfgName').textContent = `${sizeName(size)}, ${boxName(box).toLowerCase()}, ${hasFill ? fillName(fill).toLowerCase() : L(I18N.noFill).toLowerCase()}`;
    $('#fillSel').value = hasFill ? fill : '';
    showFill();
    $('#gift').checked = gift;
    $('#dedWrap').hidden = !gift;
    const rows = [[`Ubolo ${L(SIZES[size].name).toLowerCase()}`, eur(SIZES[size].price)], [boxName(box), T('incluída', 'included')]];
    if (hasFill) rows.push([T('Recheio: ', 'Filling: ') + fillName(fill).toLowerCase(), eur(FILL_PRICE)]);
    if (gift) rows.push([T('Cartão com dedicatória', 'Card with your message'), T('incluído', 'included')]);
    $('#breakdown').innerHTML = rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('');
    $('#price').textContent = eur(price());
    $('#mprice').textContent = eur(price());
    $('#mlab').textContent = `${sizeName(size)} · ${boxOf(box).label}${hasFill ? ' · ' + fillName(fill) : ''}`;
    const n = $('#ded').value.length;
    $('#dedCount').textContent = T(`${n} de 200 caracteres`, `${n} of 200 characters`);
    renderBoxPick();
  }

  const config = $('#compra');
  function openConfig(opts = {}) {
    const wasOpen = configOpen;
    configOpen = true;
    config.classList.add('open');
    config.setAttribute('aria-hidden', 'false');
    config.inert = false;
    renderBuy();
    // Bring the panel into view only when it would otherwise open out of sight.
    const reveal = () => {
      const target = opts.focus ? $(opts.focus) : null;
      const r = config.getBoundingClientRect();
      const hh = (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hh')) || 64) + 16;
      let dy = 0;
      if (opts.scroll) dy = (opts.scrollTo ? $(opts.scrollTo).getBoundingClientRect().top : r.top) - hh;
      else if (r.bottom > innerHeight - 16) dy = Math.min(r.bottom - innerHeight + 24, r.top - hh);
      if (Math.abs(dy) > 4) scrollTo({ top: scrollY + dy, behavior: reduce ? 'auto' : 'smooth' });
      if (target) target.focus({ preventScroll: true });
    };
    if (wasOpen || reduce) reveal(); else setTimeout(reveal, 260);
  }
  function closeConfig() {
    configOpen = false;
    config.classList.remove('open');
    config.setAttribute('aria-hidden', 'true');
    config.inert = true;
    renderBuy();
    $('#orderGo').focus({ preventScroll: true });
  }

  function addToCart() {
    const f = curFill(), m = gift ? $('#ded').value.trim() : '';
    const same = cart.find(l => l.s === size && l.f === f && l.b === box && l.g === gift && l.m === m);
    if (same) same.q++; else cart.push({ s: size, f, b: box, p: price(), q: 1, g: gift, m });
    stage = 'details';
    save(); renderCart(); openCart(true);
    announce(T('Adicionado ao carrinho.', 'Added to the cart.'));
    track('Añadir al carrito', { tamaño: SIZES[size].name[0], relleno: f ? FILLS.find(x => x[0] === f)[1][0] : 'sin relleno', caja: boxOf(box).label, regalo: gift ? 'sí' : 'no', precio: price() });
  }

  /* ---------- Cart ---------- */

  function totals() {
    const sub = cart.reduce((a, l) => a + l.p * l.q, 0);
    const z = mode === 'home' ? ZONES.find(x => x.id === zone) : null;
    const fee = z ? z.fee : 0;
    return { sub, fee, tot: sub + fee };
  }
  const lineDetails = l => [sizeName(l.s), boxName(l.b), l.f ? T('Recheio: ', 'Filling: ') + fillName(l.f).toLowerCase() + ` (+${eur(FILL_PRICE)})` : T('Sem recheio', 'No filling'), l.g ? T('Para oferecer', 'Gift') : ''].filter(Boolean);

  function renderCart() {
    $('#count').textContent = count();
    $('#cartTitle').textContent = stage === 'review' ? T('Rever a encomenda', 'Review your order') : T('A sua encomenda', 'Your order');
    if (!cart.length) {
      stage = 'details';
      $('#cartTitle').textContent = T('A sua encomenda', 'Your order');
      $('#dbody').innerHTML = `<p class="empty">${T('Ainda não escolheu nenhum Ubolo.', 'You haven’t chosen a Ubolo yet.')}</p><a class="btn btn-olive empty-go" href="#colecao" id="emptyGo">${T('Escolher a caixa e o tamanho', 'Choose the box and the size')}</a>`;
      $('#dfoot').innerHTML = '';
      return;
    }
    const t = totals();
    if (stage === 'review') { renderReview(t); return; }
    $('#dbody').innerHTML =
      cart.map((l, k) => `<div class="line"><img class="line-thumb" src="${boxOf(l.b).art}-480.webp" alt="" width="56" height="56">
        <div><p class="line-name">Ubolo ${L(SIZES[l.s].name).toLowerCase()}</p>${lineDetails(l).map(d => `<small>${esc(d)}</small>`).join('')}${l.m ? `<small>«${esc(l.m)}»</small>` : ''}</div>
        <div class="line-side"><span class="line-amount">${eur(l.p * l.q)}</span>
          <div class="qty"><button type="button" data-q="${k}" data-d="-1" aria-label="${T('Menos um', 'One less')}">−</button><span aria-live="polite">${l.q}</span><button type="button" data-q="${k}" data-d="1" aria-label="${T('Mais um', 'One more')}">+</button></div>
          <button type="button" class="link remove" data-remove="${k}">${T('Retirar', 'Remove')}</button></div></div>`).join('');
    renderCheckout(t);
  }

  // Delivery to the door (with the full address) or pick-up, then the day and the name. The order is sent on WhatsApp,
  // which brings the phone number with it; payment is arranged there.
  function renderCheckout(t) {
    const err = k => errors[k] ? ` aria-invalid="true" aria-describedby="e-${k}"` : '';
    const msg = k => errors[k] ? `<p class="error" id="e-${k}">${errors[k]}</p>` : '';
    const input = (k, label, attrs) =>
      `<div class="field"><label for="f-${k}">${label}</label><input id="f-${k}" data-info="${k}" value="${esc(info[k])}" ${attrs}${err(k)}>${msg(k)}</div>`;
    let where = '';
    if (mode === 'home') {
      where = `<div class="field"><label for="zone">${T('Zona de entrega', 'Delivery area')}</label><select id="zone"${err('zone')}><option value="">${T('Escolher…', 'Choose…')}</option>${ZONES.map(z => `<option value="${z.id}"${z.id === zone ? ' selected' : ''}>${L(z.n)}, ${z.fee ? eur(z.fee) : T('grátis', 'free')}</option>`).join('')}</select>${msg('zone')}</div>
        <p class="drawer-note">${T('Entregamos nós, a equipa Ubolo. Fora destas zonas, fale connosco pelo WhatsApp.', 'We, the Ubolo team, deliver it ourselves. Outside these areas, message us on WhatsApp.')}</p>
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
            <label class="opt"><input type="radio" name="mode" value="home"${mode === 'home' ? ' checked' : ''}><span>${T('Entrega', 'Delivery')}<small>${T('Em casa. Grátis ou 10 € em Lisboa', 'To your door. Free, or €10 in Lisbon')}</small></span></label>
            <label class="opt"><input type="radio" name="mode" value="pickup"${mode === 'pickup' ? ' checked' : ''}><span>${T('Recolha', 'Pick-up')}<small>${T('Casino Estoril ou Pinhal Novo. Grátis', 'Casino Estoril or Pinhal Novo. Free')}</small></span></label>
          </div>${msg('mode')}
        </fieldset>
        ${where}
        <div class="field"><label for="day">${mode === 'pickup' ? T('Dia de recolha', 'Pick-up day') : T('Dia de entrega', 'Delivery day')}</label><select id="day">${DATES.map((d, i) => `<option value="${i}"${i === day ? ' selected' : ''}>${fmtDate(d)}</option>`).join('')}</select></div>
      </section>
      <section class="drawer-step" aria-labelledby="stepContact">
        <h3 id="stepContact">${T('Os seus dados', 'Your details')}</h3>
        ${input('name', T('Nome', 'Name'), 'type="text" autocomplete="name"')}
        <p class="drawer-note">${T('A encomenda segue pelo WhatsApp: confirmamos a disponibilidade e combinamos o pagamento por lá.', 'The order goes on WhatsApp: we confirm availability and arrange the payment there.')}</p>
      </section>`);
    const feeText = mode === 'pickup' ? T('Grátis', 'Free') : (mode === 'home' && zone ? (t.fee ? eur(t.fee) : T('Grátis', 'Free')) : T('Por escolher', 'Not chosen yet'));
    const missing = Object.keys(errors).length;
    $('#dfoot').innerHTML =
      `<div class="tot"><span>Subtotal</span><span>${eur(t.sub)}</span></div>
       <div class="tot"><span>${mode === 'pickup' ? T('Recolha', 'Pick-up') : T('Entrega', 'Delivery')}</span><span id="feeVal">${feeText}</span></div>
       <div class="tot big"><span>Total</span><span id="totVal">${eur(t.tot)}</span></div>
       <button type="button" class="btn btn-olive btn-block" id="toReview">${T('Rever a encomenda', 'Review the order')}</button>
       ${missing ? `<p class="error" role="alert">${T('Falta completar alguns dados. Reveja os campos assinalados.', 'Some details are missing. Please check the highlighted fields.')}</p>` : ''}`;
  }

  // Last step before sending: every item, how it arrives, the details and each amount.
  function renderReview(t) {
    const row = (a, b) => `<div class="review-row"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
    const pc = info.postcode.trim().replace(/^(\d{4})(\d{3})$/, '$1-$2');
    const z = ZONES.find(x => x.id === zone);
    const p = PICKUPS.find(x => x.id === point);
    const edit = `<button type="button" class="link" data-back>${T('Alterar', 'Change')}</button>`;
    $('#dbody').innerHTML = `<div class="review">
      <section class="review-block"><h3>${T('Bolos', 'Cakes')}</h3>
        ${cart.map(l => `${row(`${l.q} × Ubolo ${L(SIZES[l.s].name).toLowerCase()}, ${L(SIZES[l.s].slices)}`, eur(SIZES[l.s].price * l.q))}
          ${row(boxName(l.b), T('incluída', 'included'))}
          ${l.f ? row(T('Recheio: ', 'Filling: ') + fillName(l.f).toLowerCase(), eur(FILL_PRICE * l.q)) : ''}
          ${l.g ? row(T('Cartão com dedicatória', 'Card with your message'), T('incluído', 'included')) : ''}`).join('')}
      </section>
      <section class="review-block"><h3>${mode === 'home' ? T('Entrega', 'Delivery') : T('Recolha', 'Pick-up')} ${edit}</h3>
        ${mode === 'home'
          ? row(T('Zona', 'Area'), `${L(z.n)}, ${z.fee ? eur(z.fee) : T('grátis', 'free')}`) + row(T('Morada', 'Address'), `${info.street.trim()}, ${pc} ${info.city.trim()}`) + (info.notes.trim() ? row(T('Indicações', 'Notes'), info.notes.trim()) : '')
          : row(T('Local', 'Place'), L(p.n)) + row(T('Custo', 'Cost'), T('grátis', 'free'))}
        ${row(mode === 'home' ? T('Dia de entrega', 'Delivery day') : T('Dia de recolha', 'Pick-up day'), fmtDate(DATES[day]))}
      </section>
      <section class="review-block"><h3>${T('Os seus dados', 'Your details')} ${edit}</h3>
        ${row(T('Nome', 'Name'), info.name.trim())}
      </section>
      <p class="drawer-note">${T('Ao continuar, abre-se o WhatsApp com esta encomenda já escrita. Só tem de a enviar.', 'When you continue, WhatsApp opens with this order already written. You only need to send it.')}</p></div>`;
    $('#dfoot').innerHTML =
      `<div class="tot"><span>Subtotal</span><span>${eur(t.sub)}</span></div>
       <div class="tot"><span>${mode === 'pickup' ? T('Recolha', 'Pick-up') : T('Entrega', 'Delivery')}</span><span>${t.fee ? eur(t.fee) : T('Grátis', 'Free')}</span></div>
       <div class="tot big"><span>Total</span><span id="totVal">${eur(t.tot)}</span></div>
       <div class="foot-actions"><a class="btn btn-olive btn-block btn-wa" id="checkout" href="${esc(orderUrl())}" target="_blank" rel="noopener">${T('Enviar pelo WhatsApp', 'Send on WhatsApp')} · ${eur(t.tot)}</a>
       <button type="button" class="link" data-back>${T('Voltar aos dados', 'Back to the details')}</button></div>`;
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

  function toReview() {
    errors = validate();
    const first = Object.keys(errors)[0];
    renderCart();
    if (first) {
      const target = { mode: 'input[name="mode"]', zone: '#zone', point: 'input[name="point"]' }[first] || `#f-${first}`;
      const el = $(target); if (el) el.focus();
      return;
    }
    stage = 'review';
    renderCart();
    $('#dbody').scrollTop = 0;
    $('#cartTitle').setAttribute('tabindex', '-1');
    $('#cartTitle').focus();
  }

  // The order as a WhatsApp message, in the page's language.
  const WA_NUMBER = '351910523903';
  function orderText() {
    const t = totals();
    const pc = info.postcode.trim().replace(/^(\d{4})(\d{3})$/, '$1-$2');
    const when = fmtDate(DATES[day]);
    const lines = [T('Olá! Gostaria de encomendar:', 'Hello! I would like to order:'), ''];
    cart.forEach(l => {
      lines.push(`• ${l.q} × Ubolo ${L(SIZES[l.s].name).toLowerCase()} (${L(SIZES[l.s].slices)}), ${eur(l.p * l.q)}`);
      lines.push(`   ${boxName(l.b)} · ${l.f ? T('Recheio: ', 'Filling: ') + fillName(l.f).toLowerCase() : T('Sem recheio', 'No filling')}`);
      if (l.g) lines.push(`   ${T('Para oferecer', 'Gift')}${l.m ? `, ${T('cartão', 'card')}: «${l.m}»` : ''}`);
    });
    lines.push('');
    if (mode === 'home') {
      const z = ZONES.find(x => x.id === zone);
      lines.push(`${T('Entrega', 'Delivery')}: ${info.street.trim()}, ${pc} ${info.city.trim()} (${L(z.n)}, ${z.fee ? eur(z.fee) : T('grátis', 'free')})`);
      if (info.notes.trim()) lines.push(`${T('Indicações', 'Notes')}: ${info.notes.trim()}`);
      lines.push(`${T('Dia de entrega', 'Delivery day')}: ${when}`);
    } else {
      lines.push(`${T('Recolha', 'Pick-up')}: ${L(PICKUPS.find(p => p.id === point).n)}`);
      lines.push(`${T('Dia de recolha', 'Pick-up day')}: ${when}`);
    }
    lines.push(`Total: ${eur(t.tot)}`, '', `${T('Nome', 'Name')}: ${info.name.trim()}`);
    return lines.join('\n');
  }
  const orderUrl = () => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderText())}`;

  // WhatsApp opens in a new tab or the app; here, a note that the message still has to be sent.
  function checkout() {
    $('#doneP').textContent = T('Abrimos o WhatsApp com a sua encomenda já escrita. Envie a mensagem e respondemos a confirmar a disponibilidade e o pagamento.', 'We opened WhatsApp with your order already written. Send the message and we will reply to confirm availability and payment.');
    $('#doneAgain').href = orderUrl();
    $('#dlg-done').showModal();
  }

  // Polite announcements for screen readers (added to cart, box changed).
  const live = document.createElement('p');
  live.className = 'sr'; live.setAttribute('aria-live', 'polite');
  document.body.appendChild(live);
  const announce = s => { live.textContent = ''; setTimeout(() => { live.textContent = s; }, 30); };

  /* ---------- Language ---------- */

  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-PT';
    $$('[data-i18n]').forEach(el => { const v = I18N[el.dataset.i18n]; if (v) el.textContent = L(v); });
    $$('[data-i18n-alt]').forEach(el => { const v = I18N[el.dataset.i18nAlt]; if (v) el.alt = L(v); });
    $$('[data-i18n-aria]').forEach(el => { const v = I18N[el.dataset.i18nAria]; if (v) el.setAttribute('aria-label', L(v)); });
    $$('[data-fee]').forEach(el => { el.textContent = eur(+el.dataset.fee); });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $$('[data-wa]').forEach(a => { a.href = 'https://wa.me/351910523903?text=' + encodeURIComponent(L(I18N[a.dataset.wa])); });
    if (prepFrame.classList.contains('playing')) prepPlay.textContent = L(I18N.stopPrep);
    renderFills(); renderLids(); renderBuy(); renderCart(); renderReviews();
  }

  function renderReviews() {
    const sec = $('#opinioes');
    sec.hidden = !REVIEWS.length;
    const via = { story: T('Partilhado no Instagram', 'Shared on Instagram'), comment: T('Comentário no Instagram', 'Comment on Instagram') };
    $('#reviewsList').innerHTML = REVIEWS.map((r, i) =>
      `<li aria-roledescription="${T('opinião', 'review')}" aria-label="${i + 1} / ${REVIEWS.length}"><blockquote><p>${L(['«', '“'])}${esc(L(r.text))}${L(['»', '”'])}</p></blockquote>
        <p class="who">${esc(r.name)}${r.place ? ', ' + esc(r.place) : ''}</p>
        ${r.url ? `<a class="rev-src" href="${esc(r.url)}" rel="noopener">${via[r.via] || 'Instagram'}<span aria-hidden="true"> ↗</span></a>` : ''}</li>`).join('');
    requestAnimationFrame(updateRevNav);
  }

  // Reviews carousel: the list scrolls sideways (swipe, trackpad or the arrows), one review at a time.
  function revStep() {
    const list = $('#reviewsList'), li = list.querySelector('li');
    return li ? li.getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0) : list.clientWidth;
  }
  function updateRevNav() {
    const list = $('#reviewsList'), max = list.scrollWidth - list.clientWidth;
    $('#revPrev').disabled = list.scrollLeft <= 2;
    $('#revNext').disabled = list.scrollLeft >= max - 2;
    $('.rev-nav').hidden = max <= 2;
  }
  $('#revPrev').addEventListener('click', () => $('#reviewsList').scrollBy({ left: -revStep(), behavior: reduce ? 'auto' : 'smooth' }));
  $('#revNext').addEventListener('click', () => $('#reviewsList').scrollBy({ left: revStep(), behavior: reduce ? 'auto' : 'smooth' }));
  $('#reviewsList').addEventListener('scroll', () => requestAnimationFrame(updateRevNav), { passive: true });
  addEventListener('resize', updateRevNav, { passive: true });

  /* ---------- Teresa: the clip plays inside its own frame ---------- */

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

  /* ---------- FAQ deep link ---------- */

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

  function setBox(id) {
    if (!BOXES.some(b => b.id === id) || id === box) return;
    box = id;
    renderLids();
    renderBuy();
  }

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
    else if (t.name === 'box') { setBox(t.value); announce(T(`Caixa ${boxOf(box).label}.`, `${boxOf(box).label} box.`)); }
    else if (t.id === 'fillSel') { hasFill = !!t.value; if (t.value) fill = t.value; renderBuy(); }
    else if (t.id === 'gift') { gift = t.checked; renderBuy(); if (gift) $('#ded').focus(); }
    else if (t.name === 'mode') { mode = t.value; delete errors.mode; renderCart(); $(`input[name="mode"][value="${mode}"]`).focus(); }
    else if (t.id === 'zone') { zone = t.value; if (zone) delete errors.zone; renderCart(); $('#zone').focus(); }
    else if (t.name === 'point') { point = t.value; delete errors.point; renderCart(); $(`input[name="point"][value="${point}"]`).focus(); }
    else if (t.id === 'day') { day = +t.value; }
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a#emptyGo');
    if (a) { openCart(false); return; }
    // The link itself opens WhatsApp; the dialog only reminds to send the message.
    if (e.target.closest('a#checkout')) { setTimeout(checkout, 0); return; }
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set('ubolo-lang', lang); applyLang(); }
    else if (b.id === 'orderGo') { if (configOpen) closeConfig(); else openConfig({}); }
    else if (b.id === 'giftGo') { gift = true; openConfig({ scroll: true, scrollTo: '#colecao', focus: '#ded' }); }
    else if (b.id === 'mgo') openConfig({ scroll: true, scrollTo: '#colecao' });
    else if (b.id === 'closeConfig') closeConfig();
    else if (b.dataset.q !== undefined) {
      const k = +b.dataset.q; cart[k].q += +b.dataset.d;
      if (cart[k].q < 1) cart.splice(k, 1);
      save(); renderCart();
      const again = $(`[data-q="${k}"][data-d="${b.dataset.d}"]`);
      (again || $('#closeCart')).focus();
    }
    else if (b.dataset.remove !== undefined) {
      cart.splice(+b.dataset.remove, 1);
      save(); renderCart();
      announce(T('Retirado do carrinho.', 'Removed from the cart.'));
      ($('.remove') || $('#closeCart')).focus();
    }
    else if (b.id === 'openCart') openCart(true);
    else if (b.id === 'closeCart') openCart(false);
    else if (b.id === 'toReview') toReview();
    else if (b.dataset.back !== undefined) { stage = 'details'; renderCart(); const f = $('input[name="mode"]:checked') || $('input[name="mode"]'); if (f) f.focus(); }
    else if (b.id === 'doneOk') { $('#dlg-done').close(); cart = []; errors = {}; stage = 'details'; save(); renderCart(); openCart(false); }
  });

  /* ---------- Analytics (Umami, cookieless). The script only counts on the live domains. ---------- */
  function track(name, data) { try { if (window.umami) window.umami.track(name, data); } catch (err) { /* never block the page */ } }
  // One listener, in the capture phase, before the page's own handlers change anything.
  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('a, button, label, #teresaMedia');
    if (!el) return;
    if (el.id === 'heroGo') track('Encomendar', { desde: 'portada' });
    else if (el.id === 'orderGo' && !configOpen) track('Encomendar', { desde: 'colección' });
    else if (el.id === 'mgo') track('Encomendar', { desde: 'barra móvil' });
    else if (el.id === 'giftGo') track('Para oferecer');
    else if (el.id === 'openCart') track('Abrir carrito', { bolos: count() });
    else if (el.id === 'toReview') track('Revisar pedido');
    else if (el.id === 'checkout') { const t = totals(); track('Enviar pedido por WhatsApp', { total: t.tot, bolos: count(), entrega: mode === 'home' ? 'entrega' : 'recogida' }); }
    else if (el.id === 'doneAgain') track('Reabrir WhatsApp del pedido');
    else if (el.dataset.wa) track('WhatsApp contacto', { desde: el.id === 'waFloat' ? 'botón flotante' : el.closest('footer') ? 'pie' : el.dataset.wa === 'waEvents' ? 'eventos' : el.dataset.wa === 'waSpecial' ? 'ediciones especiales' : 'preguntas' });
    else if (el.matches('a[href^="mailto:"]')) track('Email', { desde: el.closest('footer') ? 'pie' : 'preguntas' });
    else if (el.matches('a[href*="instagram.com"]')) track('Instagram', { desde: el.closest('footer') ? 'pie' : el.closest('.insta-strip') ? 'foto' : el.closest('#opinioes') ? 'opinión' : 'sección' });
    else if (el.id === 'revPrev' || el.id === 'revNext') track('Carrusel de opiniones');
    else if (el.dataset.lang) track('Idioma', { idioma: el.dataset.lang });
    else if ((el.id === 'prepPlay' || el.id === 'teresaMedia') && !$('#teresaMedia').classList.contains('playing')) track('Ver vídeo de Teresa');
  }, true);
  document.addEventListener('change', e => { if (e.target.name === 'box') track('Elegir caja', { caja: boxOf(e.target.value).label }); });

  // Hero «Encomendar»: go to the configurator and put the focus on the size, the first choice.
  $('#heroGo').addEventListener('click', e => {
    e.preventDefault();
    $('#colecao').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    $(`input[name="size"][value="${size}"]`).focus({ preventScroll: true });
    history.replaceState(null, '', '#colecao');
  });

  $('#scrim').addEventListener('click', () => openCart(false));
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.body.classList.contains('cart-open')) openCart(false);
    else if (prepFrame.classList.contains('playing')) stopPrep(true);
  });

  /* ---------- Header, mobile bar ---------- */

  const header = $('#hd');
  const syncHeader = () => document.documentElement.style.setProperty('--hh', header.querySelector('.hd-in').offsetHeight + 'px');
  syncHeader();
  window.addEventListener('resize', syncHeader);

  // Mobile bar: only once the configurator has scrolled out of view above.
  if ('IntersectionObserver' in window) {
    const bar = $('#mbar'), mgo = $('#mgo');
    new IntersectionObserver(([en]) => {
      const on = !en.isIntersecting && en.boundingClientRect.top < 0;
      bar.classList.toggle('on', on);
      bar.setAttribute('aria-hidden', String(!on));
      mgo.tabIndex = on ? 0 : -1;
    }).observe($('#colecao'));
  }

  // Floating WhatsApp: once the first screen has scrolled away.
  const waFloat = $('#waFloat'), heroEl = $('.hero');
  if (waFloat && heroEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => waFloat.classList.toggle('on', !en.isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(heroEl);
  } else if (waFloat) waFloat.classList.add('on');
  // …and out of the way over the footer, which has the contacts.
  const footEl = $('.site-footer');
  if (waFloat && footEl && 'IntersectionObserver' in window) {
    new IntersectionObserver(([en]) => waFloat.classList.toggle('at-foot', en.isIntersecting)).observe(footEl);
  }

  const giftPic = $('[data-gift-pic]');
  if (giftPic) giftPic.addEventListener('click', () => $('#giftGo').click());

  /* ---------- Motion: reveals and cursor. Off with reduced motion. ---------- */

  if (!reduce && 'IntersectionObserver' in window) {
    const root = document.documentElement;
    // Where the browser drives image reveals from the scroll (CSS view timelines), the images are left to it.
    const scrollDriven = window.CSS && CSS.supports('animation-timeline: view()');
    const sel = '.title, .more-title, .boxes-head > *, .cake-text > *, .kitchen-quote, .kitchen-text > *, .reviews-list li, .gift-text > *, .more > *, .delivery-text > *, .fees, .insta-head, .faq details'
      + ', .kitchen-media' + (scrollDriven ? '' : ', .lids li, .cake-photo, .gift-photo, .insta-strip li');
    const targets = [];
    $$(sel).forEach(el => {
      // Never hide what is already on screen when the page loads.
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv'); targets.push(el);
    });
    const seen = new Map();
    targets.forEach(el => {
      const k = el.parentElement, i = seen.get(k) || 0;
      seen.set(k, i + 1);
      el.style.setProperty('--d', Math.min(i * 0.08, 0.4) + 's');
    });
    root.classList.add('rv-on');
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    targets.forEach(el => io.observe(el));

    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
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
          cur.classList.toggle('link', !!e.target.closest('a, button, summary, label, select, .opt'));
        }
      }, { passive: true });
      document.documentElement.addEventListener('mouseleave', () => cur.classList.remove('on'));

      // Hero layers drift apart a little with the pointer.
      const hero = $('.hero');
      if (hero) hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3));
        hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3));
      }, { passive: true });
      if (hero) hero.addEventListener('pointerleave', () => { hero.style.setProperty('--mx', 0); hero.style.setProperty('--my', 0); });
    }
  }

  applyLang();
  renderBoxPick();

  // The collection file is the source for each box's art and band; the copy above covers a failed read.
  if (window.fetch) {
    fetch('data/coleccion.json').then(r => (r.ok ? r.json() : null)).then(list => {
      if (!Array.isArray(list) || !list.length) return;
      BOXES = list.map(x => ({ ...x, artWidth: x.artWidth || 625, edge: x.edge || x.pattern }));
      if (!BOXES.some(b => b.id === box)) box = BOXES[0].id;
      renderBoxPick(); renderLids(); renderBuy(); renderCart();
    }).catch(() => { /* keep the built-in copy */ });
  }
})();
