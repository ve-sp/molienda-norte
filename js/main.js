/* =========================================================
   Molienda Norte — main.js
   ========================================================= */

/* ---------------------------------------------------------
   1. DATOS DE CONTACTO — reemplazá estos valores
   (acordate de actualizar también el JSON-LD en index.html)
   --------------------------------------------------------- */
const WHATSAPP_NUMERO = '5491100000000';          // formato internacional, sin + ni espacios
const TELEFONO_VISIBLE = '+54 9 11 0000-0000';    // cómo se muestra en la página
const DIRECCION = 'Julián Álvarez 702';           // calle y número
const BARRIO_CIUDAD = 'Villa Crespo, CABA, Argentina';
const INSTAGRAM_USUARIO = 'moliendanorte.cafe';   // sin @

/* ---------------------------------------------------------
   2. HORARIOS (hora de Buenos Aires). 0 = domingo … 6 = sábado
   --------------------------------------------------------- */
const HORARIOS = {
  0: { abre: '09:00', cierra: '20:00' },
  1: { abre: '08:00', cierra: '20:00' },
  2: { abre: '08:00', cierra: '20:00' },
  3: { abre: '08:00', cierra: '20:00' },
  4: { abre: '08:00', cierra: '20:00' },
  5: { abre: '08:00', cierra: '20:00' },
  6: { abre: '09:00', cierra: '20:00' },
};

/* ---------------------------------------------------------
   3. CARTA Y PRECIOS (ARS) — todo se actualiza desde acá
   sinTacc: true → aparece también en la pestaña "Sin TACC"
   --------------------------------------------------------- */
const CARTA = {
  cafe: [
    { id: 'espresso', nombre: 'Espresso', desc: 'Doble, del origen de la semana.', precio: 4200 },
    { id: 'cortado', nombre: 'Cortado', desc: 'Espresso doble con un toque de leche texturizada.', precio: 4500 },
    { id: 'flat-white', nombre: 'Flat white', desc: 'El de la casa, con nuestro Brasil. Taza de 180 ml.', precio: 5600 },
    { id: 'latte', nombre: 'Latte', desc: 'Más leche, más suave. Taza de 300 ml.', precio: 5900 },
    { id: 'capuccino', nombre: 'Capuccino', desc: 'Espuma densa, cacao amargo si lo pedís.', precio: 5900 },
    { id: 'filtrado', nombre: 'Filtrado V60', desc: 'Del origen que elijas. Te contamos qué esperar.', precio: 6800 },
    { id: 'cold-brew', nombre: 'Cold brew', desc: 'Dieciocho horas en frío. Solo o con tónica.', precio: 6500 },
    { id: 'espresso-tonic', nombre: 'Espresso tonic', desc: 'Tónica, hielo, piel de naranja y un doble encima.', precio: 6900 },
    { id: 'chocolate', nombre: 'Chocolate caliente', desc: 'Con chocolate 70 % fundido y leche entera.', precio: 6200 },
  ],
  pasteleria: [
    { id: 'medialuna', nombre: 'Medialuna de manteca', desc: 'Las de siempre, recién salidas.', precio: 2100 },
    { id: 'croissant', nombre: 'Croissant', desc: 'Masa laminada en tres días, manteca de verdad.', precio: 4300 },
    { id: 'pain-chocolat', nombre: 'Pain au chocolat', desc: 'Dos barras de chocolate semiamargo.', precio: 4900 },
    { id: 'roll-canela', nombre: 'Roll de canela y cardamomo', desc: 'Glaseado de queso crema, sale a las 10.', precio: 5400 },
    { id: 'cookie', nombre: 'Cookie de chocolate y sal', desc: 'Grande, con centro blando.', precio: 3900 },
    { id: 'budin', nombre: 'Budín de limón y amapola', desc: 'Porción generosa, almíbar de limón.', precio: 4200 },
    { id: 'chipa', nombre: 'Chipá', desc: 'Con queso de campo. Porción de cuatro.', precio: 3400, sinTacc: true },
    { id: 'brownie', nombre: 'Brownie de almendras', desc: 'Húmedo, con nueces tostadas.', precio: 4600, sinTacc: true },
    { id: 'torta-naranja', nombre: 'Torta de naranja y almendras', desc: 'Naranja entera hervida, sin harina.', precio: 5200, sinTacc: true },
  ],
  brunch: [
    { id: 'brunch-molienda', nombre: 'Brunch Molienda', desc: 'Bebida, jugo exprimido, tostón con palta y huevo, medialuna o chipá, yogur con granola.', precio: 24500, finde: true },
    { id: 'tostado', nombre: 'Tostado de masa madre', desc: 'Jamón cocido natural y queso tybo, en pan nuestro.', precio: 9800 },
    { id: 'palta-toast', nombre: 'Tostón con palta', desc: 'Masa madre, palta, huevo poché, semillas y limón.', precio: 13900 },
    { id: 'huevos-hongos', nombre: 'Huevos revueltos con hongos', desc: 'Cremosos, con hongos salteados y focaccia.', precio: 14500, finde: true },
    { id: 'pancakes', nombre: 'Pancakes', desc: 'Ricota, frutos rojos y miel de la zona.', precio: 13200, finde: true },
    { id: 'bowl', nombre: 'Yogur con granola', desc: 'Yogur natural, granola de la casa y fruta de estación.', precio: 9900 },
    { id: 'huevos-sintacc', nombre: 'Huevos revueltos en pan sin TACC', desc: 'Con palta y tomates asados.', precio: 14200, sinTacc: true },
    { id: 'jugo', nombre: 'Jugo de naranja exprimido', desc: 'Vaso de 300 ml.', precio: 4800, sinTacc: true },
  ],
  // Café en grano para llevar
  granos: [
    { id: 'colombia', nombre: 'Colombia', origen: 'Huila · Lavado', notas: 'Panela, mandarina, cacao', precios: { '250 g': 19800, '1 kg': 69500 } },
    { id: 'etiopia', nombre: 'Etiopía', origen: 'Guji · Natural', notas: 'Arándano, jazmín, durazno', precios: { '250 g': 23500, '1 kg': 83000 } },
    { id: 'brasil', nombre: 'Brasil', origen: 'Sul de Minas · Natural', notas: 'Avellana, chocolate con leche, caramelo', precios: { '250 g': 17500, '1 kg': 61000 } },
    { id: 'blend', nombre: 'Blend de la casa', origen: 'Brasil y Colombia', notas: 'Para espresso y con leche', precios: { '250 g': 16900, '1 kg': 58500 } },
  ],
};

const NOTAS_CARTA = {
  cafe: '',
  pasteleria: 'Horneamos todo acá, cada mañana. Lo que se termina, se termina.',
  brunch: 'Lo marcado como «finde» se sirve sábados y domingos de 10 a 15.30 h. El resto, todos los días.',
  sintacc: 'Todas nuestras bebidas de café son sin TACC. Cocinamos en una cocina compartida pero separamos utensilios y superficies: si sos celíaco, avisanos al pedir.',
};

const MOLIENDAS = ['En grano', 'Para espresso', 'Para moka', 'Para V60 / filtro', 'Para prensa francesa'];

/* =========================================================
   Utilidades
   ========================================================= */
document.documentElement.classList.add('js');

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const formatoARS = new Intl.NumberFormat('es-AR', {
  style: 'currency', currency: 'ARS', maximumFractionDigits: 0,
});
const precio = (n) => formatoARS.format(n);

const waLink = (mensaje) =>
  `https://wa.me/${WHATSAPP_NUMERO}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ''}`;

const direccionCompleta = `${DIRECCION}, ${BARRIO_CIUDAD}`;

/* =========================================================
   Contacto: completa links y textos desde las constantes
   ========================================================= */
function hidratarContacto() {
  const ig = `https://www.instagram.com/${INSTAGRAM_USUARIO}/`;
  const llegar = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(direccionCompleta)}`;

  $$('.js-whatsapp').forEach((a) => { a.href = waLink('¡Hola, Molienda Norte! '); });
  $$('.js-instagram').forEach((a) => { a.href = ig; });
  $$('.js-ig-handle').forEach((el) => { el.textContent = `@${INSTAGRAM_USUARIO}`; });
  $$('.js-telefono').forEach((el) => { el.textContent = TELEFONO_VISIBLE; });
  $$('.js-direccion').forEach((el) => { el.textContent = DIRECCION; });
  $$('.js-como-llegar').forEach((a) => { a.href = llegar; });

  const reserva = waLink('¡Hola! Quiero reservar una mesa para ___ personas el ___ a las ___ h. ¡Gracias!');
  $$('.js-reserva').forEach((a) => {
    a.href = reserva;
    a.target = '_blank';
    a.rel = 'noopener';
  });

  const mapa = $('#mapa');
  if (mapa) {
    mapa.dataset.src = `https://www.google.com/maps?q=${encodeURIComponent(direccionCompleta)}&output=embed`;
  }

  $$('[data-precio]').forEach((el) => {
    const item = Object.values(CARTA).flat().find((i) => i.id === el.dataset.precio);
    if (item && item.precio) el.textContent = precio(item.precio);
  });
}

/* =========================================================
   Navbar: estado al scrollear, menú mobile, link activo
   ========================================================= */
function iniciarNav() {
  const nav = $('#nav');
  const burger = $('.burger');
  const menu = $('#menu-mobile');

  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const abrir = () => {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('menu-open');
    $('a', menu).focus();
  };
  const cerrar = (devolverFoco = true) => {
    menu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('menu-open');
    const ocultar = () => { if (!menu.classList.contains('is-open')) menu.hidden = true; };
    if (prefersReducedMotion) ocultar(); else setTimeout(ocultar, 350);
    if (devolverFoco) burger.focus();
  };

  burger.addEventListener('click', () => {
    burger.getAttribute('aria-expanded') === 'true' ? cerrar() : abrir();
  });
  $$('a', menu).forEach((a) => a.addEventListener('click', () => cerrar(false)));

  document.addEventListener('keydown', (e) => {
    if (burger.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') cerrar();
    // Mantener el foco dentro del menú abierto
    if (e.key === 'Tab') {
      const focoables = [burger, ...$$('a', menu)];
      const primero = focoables[0];
      const ultimo = focoables[focoables.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches && burger.getAttribute('aria-expanded') === 'true') cerrar(false);
  });

  // Link activo según la sección visible
  const links = $$('.nav__links a');
  const secciones = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        if (a.getAttribute('href') === `#${entry.target.id}`) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secciones.forEach((s) => obs.observe(s));
}

/* =========================================================
   Estado del local (abierto / cerrado) en hora de Buenos Aires
   ========================================================= */
const aMinutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const horaLegible = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return m ? `${h}.${String(m).padStart(2, '0')} h` : `${h} h`;
};

function ahoraEnBuenosAires() {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Argentina/Buenos_Aires',
    weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (t) => partes.find((p) => p.type === t)?.value;
  const dias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return { dia: dias[get('weekday')], minutos: Number(get('hour')) * 60 + Number(get('minute')) };
}

function actualizarEstado() {
  const el = $('#estado-hoy');
  if (!el) return;
  const { dia, minutos } = ahoraEnBuenosAires();
  const hoy = HORARIOS[dia];
  let texto;
  let abierto = false;

  if (hoy && minutos >= aMinutos(hoy.abre) && minutos < aMinutos(hoy.cierra)) {
    abierto = true;
    texto = `Abierto ahora · cierra a las ${horaLegible(hoy.cierra)}`;
  } else if (hoy && minutos < aMinutos(hoy.abre)) {
    texto = `Cerrado · abrimos hoy a las ${horaLegible(hoy.abre)}`;
  } else {
    // Busca el próximo día con horario
    let offset = 1;
    while (offset <= 7 && !HORARIOS[(dia + offset) % 7]) offset += 1;
    const proximo = HORARIOS[(dia + offset) % 7];
    const cuando = offset === 1 ? 'mañana' : ['el domingo', 'el lunes', 'el martes', 'el miércoles', 'el jueves', 'el viernes', 'el sábado'][(dia + offset) % 7];
    texto = `Cerrado · abrimos ${cuando} a las ${horaLegible(proximo.abre)}`;
  }

  $('.status__text', el).textContent = texto;
  el.classList.toggle('is-open', abierto);
  el.classList.toggle('is-closed', !abierto);

  // Marca el día de hoy en la tabla de horarios
  $$('#horarios [data-days]').forEach((fila) => {
    fila.classList.toggle('is-today', fila.dataset.days.split(',').map(Number).includes(dia));
  });
}

/* =========================================================
   Carta con pestañas (patrón ARIA tabs)
   ========================================================= */
function itemsDe(cat) {
  if (cat === 'sintacc') {
    return [...CARTA.pasteleria, ...CARTA.brunch].filter((i) => i.sinTacc);
  }
  return CARTA[cat] || [];
}

function renderCarta(cat) {
  const lista = $('#carta-lista');
  const nota = $('#carta-nota');
  lista.innerHTML = itemsDe(cat).map((item) => {
    const tags = [
      item.sinTacc && cat !== 'sintacc' ? '<span class="tag">Sin TACC</span>' : '',
      item.finde ? '<span class="tag tag--finde">Finde</span>' : '',
    ].join('');
    return `
      <li class="menu-item">
        <div class="menu-item__head">
          <h3 class="menu-item__name">${item.nombre}</h3>
          <span class="menu-item__leader" aria-hidden="true"></span>
          <span class="menu-item__price">${precio(item.precio)}</span>
        </div>
        <p class="menu-item__desc">${item.desc}</p>
        ${tags ? `<div class="menu-item__tags">${tags}</div>` : ''}
      </li>`;
  }).join('');
  nota.textContent = NOTAS_CARTA[cat] || '';
}

function iniciarCarta() {
  const tabs = $$('.tabs__tab');
  const panel = $('#carta-panel');
  const lista = $('#carta-lista');
  if (!tabs.length) return;

  const activar = (tab, foco = false) => {
    tabs.forEach((t) => {
      const sel = t === tab;
      t.setAttribute('aria-selected', String(sel));
      t.tabIndex = sel ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    if (foco) tab.focus();

    if (prefersReducedMotion) {
      renderCarta(tab.dataset.cat);
      return;
    }
    lista.classList.add('is-swapping');
    setTimeout(() => {
      renderCarta(tab.dataset.cat);
      lista.classList.remove('is-swapping');
    }, 180);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activar(tab));
    tab.addEventListener('keydown', (e) => {
      let destino = null;
      if (e.key === 'ArrowRight') destino = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') destino = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') destino = tabs[0];
      if (e.key === 'End') destino = tabs[tabs.length - 1];
      if (destino) { e.preventDefault(); activar(destino, true); }
    });
  });

  renderCarta('cafe');
}

/* =========================================================
   Café en casa: tarjetas con pedido por WhatsApp
   ========================================================= */
function iniciarBolsas() {
  const cont = $('#bolsas');
  if (!cont) return;

  const velocidades = [-0.05, 0.07, -0.02, 0.09];
  cont.innerHTML = CARTA.granos.map((g, n) => {
    const opciones = MOLIENDAS.map((m) => `<option>${m}</option>`).join('');
    const botones = Object.entries(g.precios).map(([peso, valor], i) => `
      <a class="bag__btn ${i === 0 ? 'bag__btn--main' : ''}" href="#" target="_blank" rel="noopener"
         data-grano="${g.id}" data-peso="${peso}">
        <span>Pedir ${peso} <small>por WhatsApp</small></span>
        <span>${precio(valor)}</span>
      </a>`).join('');
    return `
      <article class="bag" data-reveal data-speed="${velocidades[n % velocidades.length]}">
        <p class="bag__origin">${g.origen}</p>
        <h3 class="bag__name">${g.nombre}</h3>
        <p class="bag__notes">${g.notas}</p>
        <label class="bag__field">Molienda
          <select class="bag__select" data-molienda="${g.id}">${opciones}</select>
        </label>
        <div class="bag__buttons">${botones}</div>
      </article>`;
  }).join('');

  const actualizarLinks = (id) => {
    const grano = CARTA.granos.find((g) => g.id === id);
    const molienda = $(`[data-molienda="${id}"]`, cont).value.toLowerCase();
    $$(`[data-grano="${id}"]`, cont).forEach((a) => {
      const peso = a.dataset.peso;
      a.href = waLink(
        `¡Hola, Molienda Norte! Quiero pedir ${peso} de ${grano.nombre} (${grano.origen}), ${molienda}. ` +
        `Precio en la web: ${precio(grano.precios[peso])}. ¿Lo retiro en el local o me lo pueden enviar?`
      );
    });
  };

  CARTA.granos.forEach((g) => actualizarLinks(g.id));
  cont.addEventListener('change', (e) => {
    if (e.target.matches('[data-molienda]')) actualizarLinks(e.target.dataset.molienda);
  });
}

/* =========================================================
   Animaciones de entrada + mapa diferido
   ========================================================= */
function iniciarReveal() {
  const items = $$('[data-reveal]');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => obs.observe(el));
}

function iniciarMapa() {
  const mapa = $('#mapa');
  if (!mapa) return;
  const cargar = () => { if (!mapa.src) mapa.src = mapa.dataset.src; };
  if (!('IntersectionObserver' in window)) { cargar(); return; }
  const obs = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { cargar(); obs.disconnect(); }
  }, { rootMargin: '400px 0px' });
  obs.observe(mapa);
}

/* Parallax suave: cada columna de tarjetas a distinta velocidad.
   Solo en pantallas anchas y sin prefers-reduced-motion. */
function iniciarParallax() {
  const items = $$('[data-speed]');
  if (!items.length || prefersReducedMotion) return;
  const ancho = window.matchMedia('(min-width: 1100px)');
  let pendiente = false;

  const actualizar = () => {
    pendiente = false;
    const centro = window.innerHeight / 2;
    items.forEach((el) => {
      const seccion = el.closest('section') || el.parentElement;
      const r = seccion.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      const distancia = centro - (r.top + r.height / 2);
      el.style.translate = `0 ${(distancia * Number(el.dataset.speed)).toFixed(1)}px`;
    });
  };
  const pedir = () => {
    if (!ancho.matches || pendiente) return;
    pendiente = true;
    requestAnimationFrame(actualizar);
  };
  const alCambiar = () => {
    if (ancho.matches) pedir();
    else items.forEach((el) => { el.style.translate = ''; });
  };

  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir, { passive: true });
  ancho.addEventListener('change', alCambiar);
  alCambiar();
}

/* Si falta una foto, se ve el color de fondo en lugar del ícono roto */
function iniciarPlaceholders() {
  $$('.media img').forEach((img) => {
    const marcar = () => img.classList.add('is-missing');
    if (img.complete && img.naturalWidth === 0) marcar();
    else img.addEventListener('error', marcar, { once: true });
  });
}

/* =========================================================
   Arranque
   ========================================================= */
iniciarPlaceholders();
hidratarContacto();
iniciarNav();
actualizarEstado();
setInterval(actualizarEstado, 60 * 1000);
iniciarCarta();
iniciarBolsas();
iniciarReveal();
iniciarMapa();
iniciarParallax();
