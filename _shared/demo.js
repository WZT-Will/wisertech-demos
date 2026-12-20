/* ==========================================================================
   Motor das demos WiserTech
   Lê window.DEMO (config.js de cada nicho) e monta a página inteira:
   site do negócio fictício, ferramenta do nicho, agendamento ou catálogo,
   assistente de atendimento e o "Painel do dono" com cálculo de retorno.
   Tudo roda no navegador; os dados ficam no localStorage de quem visita.
   ========================================================================== */
(function () {
    'use strict';

    var WT_WHATSAPP = '5531975095497';
    var C = window.DEMO;
    if (!C) { return; }

    /* ---------- Utilidades ---------- */
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function $(sel, root) { return (root || document).querySelector(sel); }
    function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    function brl(n) { return Number(n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: n % 1 ? 2 : 0 }); }
    function num(n) { return Number(n || 0).toLocaleString('pt-BR'); }
    function firstName(s) { return String(s || '').trim().split(/\s+/)[0] || ''; }
    function maskPhone(v) {
        var d = String(v).replace(/\D/g, '').slice(0, 11);
        if (d.length <= 2) { return d.length ? '(' + d : ''; }
        if (d.length <= 6) { return '(' + d.slice(0, 2) + ') ' + d.slice(2); }
        if (d.length <= 10) { return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); }
        return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    }
    function validPhone(v) { return String(v).replace(/\D/g, '').length >= 10; }
    var DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    function fmtDate(d) { return DIAS[d.getDay()] + ', ' + d.getDate() + ' de ' + MESES[d.getMonth()]; }
    function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); }

    function isProdHost() { return /(^|\.)wisertech\.com\.br$/.test(location.hostname); }
    var DEMOS_URL = isProdHost() ? 'https://demos.wisertech.com.br/' : '/demos/';
    function waLink(text) { return 'https://wa.me/' + WT_WHATSAPP + '?text=' + encodeURIComponent(text); }
    var WT_CTA = waLink('Olá, WiserTech! Testei a demonstração de ' + C.niche + ' e quero algo assim para o meu negócio.');

    /* ---------- Personalização pela URL (para apresentar ao cliente) ----------
       ?nome=Clinica%20Sorriso&cor=0ea5e9&cidade=Contagem */
    var params = new URLSearchParams(location.search);
    if (params.get('nome')) { C.brand.name = params.get('nome').slice(0, 40); C.brand.initials = initials(C.brand.name); }
    if (/^[0-9a-f]{6}$/i.test(params.get('cor') || '')) { C.brand.accent = '#' + params.get('cor'); C.brand.accentDark = shade(C.brand.accent, -0.22); C.brand.accentSoft = tint(C.brand.accent, 0.92); }
    if (params.get('cidade')) { C.brand.city = params.get('cidade').slice(0, 40); }
    function initials(n) { return n.split(/\s+/).filter(function (w) { return w.length > 2 || /^[A-Z]/.test(w); }).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join('') || n[0]; }
    function hexToRgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    function rgbToHex(r) { return '#' + r.map(function (v) { return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); }).join(''); }
    function shade(h, p) { return rgbToHex(hexToRgb(h).map(function (v) { return v * (1 + p); })); }
    function tint(h, p) { return rgbToHex(hexToRgb(h).map(function (v) { return v + (255 - v) * p; })); }

    var root = document.documentElement.style;
    root.setProperty('--accent', C.brand.accent);
    root.setProperty('--accent-dark', C.brand.accentDark || shade(C.brand.accent, -0.22));
    root.setProperty('--accent-soft', C.brand.accentSoft || tint(C.brand.accent, 0.92));
    document.title = C.brand.name + ' · Demonstração WiserTech';

    /* ---------- Estado (localStorage) ---------- */
    var KEY = 'wtdemo:' + C.slug;
    var state = load();
    function load() {
        try { return JSON.parse(localStorage.getItem(KEY)) || { events: [], chats: 0 }; } catch (e) { return { events: [], chats: 0 }; }
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* modo privado */ } }
    function addEvent(ev) {
        ev.at = Date.now();
        ev.isNew = true;
        state.events.unshift(ev);
        save();
        refreshDrawer();
        toast(ev.toast || 'Isso acabou de chegar no painel do dono.');
    }

    /* ---------- Ícones (traço, estilo Lucide) ---------- */
    var ICONS = {
        calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
        chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
        file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
        shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        scale: '<path d="M12 3v18M5 21h14M3 7h18M6 7l-3 7a4 4 0 0 0 6 0zM18 7l-3 7a4 4 0 0 0 6 0z"/>',
        calc: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h4"/>',
        chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
        clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
        spark: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
        tooth: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.5 4.5 2 7 .6 3 1 6.5 3 6.5s2-5 4-5 2 5 4 5 2.4-3.5 3-6.5c.5-2.5 2-4 2-7C21 5 19.5 3 17 3c-2 0-3 1-5 1S9 3 7 3z"/>',
        tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
        cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L22 7H6"/>',
        truck: '<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
        home: '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
        check: '<path d="M20 6L9 17l-5-5"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
        star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
        bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9z"/>',
        tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/>',
        lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
        drop: '<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/>'
    };
    function icon(name) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.spark) + '</svg>'; }

    /* ======================================================================
       Montagem da página
       ====================================================================== */
    var B = C.brand;
    var hasTool = !!C.tool, hasBooking = !!C.booking, hasCatalog = !!C.catalog, hasShowcase = !!C.showcase;
    var navItems = hasShowcase ? [['#catalogo', C.showcase.nav || 'Coleção'], ['#novidades', C.showcase.reelsNav || 'Novidades'], ['#servicos', C.servicesNav || 'A loja']] : [['#servicos', C.servicesNav || 'Serviços']];
    if (hasCatalog) { navItems.push(['#catalogo', C.catalog.nav || 'Produtos']); }
    if (hasTool) { navItems.push(['#ferramenta', C.tool.nav]); }
    if (hasBooking) { navItems.push(['#agendar', C.booking.nav || 'Agendar']); }
    navItems.push(['#duvidas', 'Dúvidas']);

    var CTA_T = C.hero.ctaTarget || (hasShowcase || hasCatalog ? '#catalogo' : hasBooking ? '#agendar' : '#ferramenta');
    var SEC_T = C.hero.secondaryTarget || (hasTool ? '#ferramenta' : '#servicos');
    var html = '';
    html += '<div class="demobar" role="region" aria-label="Aviso de demonstração">' +
        '<a class="wt" href="' + DEMOS_URL + '">Wiser<b>Tech</b></a>' +
        '<span class="tag">DEMONSTRAÇÃO</span>' +
        '<span class="msg">Empresa e dados fictícios. Teste à vontade: agende, peça orçamento, converse com o assistente.</span>' +
        '<span class="sp"></span>' +
        '<button type="button" class="hide-sm" data-act="reset" title="Apaga o que você testou nesta demo">Reiniciar</button>' +
        '<button type="button" data-act="panel">Painel do dono</button>' +
        '<a class="btn cta" href="' + WT_CTA + '" target="_blank" rel="noopener">Quero um assim</a>' +
        '</div>';

    html += '<header class="site-head"><div class="wrap">' +
        '<a class="logo" href="#topo"><span class="mark">' + esc(B.initials) + '</span><span>' + esc(B.name) + '<small>' + esc(B.tagline) + '</small></span></a>' +
        '<nav class="nav" aria-label="Seções">' + navItems.map(function (n) { return '<a href="' + n[0] + '">' + esc(n[1]) + '</a>'; }).join('') + '</nav>' +
        '<a class="btn sm" href="' + CTA_T + '">' + esc(C.hero.cta) + '</a>' +
        '</div></header>';

    html += '<main id="topo">';
    // Hero
    html += '<section class="hero"><div class="wrap"><div>' +
        '<span class="eyebrow">' + icon(C.hero.icon || 'spark') + esc(C.hero.eyebrow.replace('{cidade}', B.city)) + '</span>' +
        '<h1>' + esc(C.hero.title) + '</h1>' +
        '<p class="lead">' + esc(C.hero.subtitle) + '</p>' +
        '<div class="actions"><a class="btn" href="' + CTA_T + '">' + esc(C.hero.cta) + '</a>' +
        (C.hero.secondary ? (SEC_T === 'chat' ? '<button type="button" class="btn ghost" data-act="chat">' : '<a class="btn ghost" href="' + SEC_T + '">') + esc(C.hero.secondary) + (SEC_T === 'chat' ? '</button>' : '</a>') : '') + '</div>' +
        '<div class="stats">' + C.stats.map(function (s) { return '<div><strong>' + esc(s[0]) + '</strong>' + esc(s[1]) + '</div>'; }).join('') + '</div>' +
        '</div>' + (C.hero.images ? '<div class="hero-media">' + C.hero.images.map(function (src, i) { return '<img src="' + esc(src) + '" alt="" class="hm' + i + '"' + (i ? '' : ' fetchpriority="high"') + '>'; }).join('') + (C.hero.badge ? '<span class="hm-badge">' + esc(C.hero.badge) + '</span>' : '') + '</div>' :
        '<aside class="hero-card" aria-label="' + esc(C.heroCard.title) + '"><h3>' + esc(C.heroCard.title) + '</h3><p>' + esc(C.heroCard.subtitle) + '</p>' +
        C.heroCard.rows.map(function (r) { return '<div class="hc-row">' + icon(r[0]) + esc(r[1]) + '<span>' + esc(r[2]) + '</span></div>'; }).join('') +
        '</aside>') + '</div></section>';

    if (hasShowcase) { html += '<section class="block vt-block" id="catalogo"><div class="wrap" id="showcase-root"></div></section><section class="block alt vt-block" id="novidades"><div class="wrap" id="reels-root"></div></section>'; }

    // Serviços
    html += '<section class="block" id="servicos"><div class="wrap"><div class="sec-head"><span class="eyebrow">' + esc(C.servicesNav || 'Serviços') + '</span><h2>' + esc(C.servicesTitle) + '</h2><p>' + esc(C.servicesSubtitle) + '</p></div>' +
        '<div class="grid g3">' + C.services.map(function (s) {
            return '<article class="card"><div class="badge">' + icon(s.icon) + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.desc) + '</p>' + (s.price ? '<div class="price">' + esc(s.price) + '</div>' : '') + '</article>';
        }).join('') + '</div></div></section>';

    if (hasCatalog) { html += '<section class="block alt" id="catalogo"><div class="wrap" id="catalog-root"></div></section>'; }
    if (hasTool) { html += '<section class="block' + (hasCatalog ? '' : ' alt') + '" id="ferramenta"><div class="wrap" id="tool-root"></div></section>'; }
    if (hasBooking) { html += '<section class="block' + (hasTool && !hasCatalog ? '' : ' alt') + '" id="agendar"><div class="wrap" id="booking-root"></div></section>'; }

    // Depoimentos (opcional: algumas profissões não podem usar)
    if (C.testimonials && C.testimonials.length) html += '<section class="block"><div class="wrap"><div class="sec-head"><span class="eyebrow">Depoimentos</span><h2>' + esc(C.testimonialsTitle || 'Quem é atendido, recomenda') + '</h2><p>Depoimentos ilustrativos para a demonstração.</p></div>' +
        '<div class="grid g3">' + C.testimonials.map(function (t) {
            return '<blockquote class="card quote"><div class="stars" aria-label="5 estrelas">★★★★★</div>“' + esc(t[0]) + '”<footer><b>' + esc(t[1]) + '</b>' + esc(t[2]) + '</footer></blockquote>';
        }).join('') + '</div></div></section>';

    // FAQ
    html += '<section class="block alt" id="duvidas"><div class="wrap two"><div class="sec-head"><span class="eyebrow">Dúvidas</span><h2>Perguntas frequentes</h2><p>Não achou sua resposta? O assistente no canto da tela responde na hora, 24 horas por dia.</p></div><div>' +
        C.faq.map(function (f) { return '<details><summary>' + esc(f[0]) + '</summary><p>' + esc(f[1]) + '</p></details>'; }).join('') + '</div></div></section>';
    html += '</main>';

    html += '<footer class="site-foot"><div class="wrap"><div><strong>' + esc(B.name) + '</strong><br>' + esc(B.address) + ' · ' + esc(B.city) + '<br>' + esc(B.hours) +
        '<div class="fict">Empresa fictícia, criada pela WiserTech só para demonstração. Nomes, telefones e dados são ilustrativos.</div></div>' +
        '<div>Site, agendamento e assistente desenvolvidos por <a href="https://wisertech.com.br" target="_blank" rel="noopener">WiserTech</a><br><a href="' + DEMOS_URL + '">Ver outras demonstrações</a></div></div></footer>';

    html += '<button type="button" class="chat-fab" data-act="chat" aria-label="Abrir assistente de atendimento">' + icon('chat') + '<span class="ping"></span></button>' +
        '<div class="chat-nudge" data-act="chat" hidden>' + esc(C.chat.nudge || 'Oi! Posso ajudar? Respondo na hora.') + '</div>' +
        '<section class="chat" id="chat" hidden aria-label="Assistente de atendimento"></section>' +
        '<div class="drawer-bg" hidden data-act="close-panel"></div><aside class="drawer" id="drawer" hidden aria-label="Painel do dono"></aside>' +
        '<div class="toast" id="toast" role="status" hidden></div>';

    document.getElementById('app').innerHTML = html;

    /* ======================================================================
       Ferramenta do nicho (simulador, triagem, orçamento…)
       ====================================================================== */
    if (hasTool) {
        var T = C.tool, tv = {};
        var troot = $('#tool-root');
        troot.innerHTML = '<div class="sec-head"><span class="eyebrow">' + icon(T.icon || 'calc') + esc(T.nav) + '</span><h2>' + esc(T.title) + '</h2><p>' + esc(T.subtitle) + '</p></div>' +
            '<div class="panel two"><form id="tool-form" novalidate>' + T.fields.map(fieldHtml).join('') +
            '<button class="btn block" type="submit">' + esc(T.button || 'Ver resultado') + '</button></form>' +
            '<div id="tool-out" class="result empty"><div>' + icon(T.icon || 'calc') + '<p>' + esc(T.emptyText || 'Preencha ao lado para ver o resultado na hora.') + '</p></div></div></div>';
        T.fields.forEach(function (f) { if (f.value != null) { tv[f.id] = f.value; } });

        troot.addEventListener('click', function (e) {
            var chip = e.target.closest('[data-chip]');
            if (!chip) { return; }
            var id = chip.getAttribute('data-field'), v = chip.getAttribute('data-chip');
            var f = T.fields.filter(function (x) { return x.id === id; })[0];
            if (f.type === 'multi') {
                tv[id] = tv[id] || [];
                var i = tv[id].indexOf(v);
                if (i >= 0) { tv[id].splice(i, 1); } else { tv[id].push(v); }
                chip.setAttribute('aria-pressed', i < 0);
            } else {
                tv[id] = v;
                $$('[data-field="' + id + '"]', troot).forEach(function (c) { c.setAttribute('aria-pressed', c === chip); });
            }
            if (!$('#tool-out').classList.contains('empty')) { runTool(); }
        });
        troot.addEventListener('input', function (e) {
            if (e.target.name) { tv[e.target.name] = e.target.type === 'number' || e.target.type === 'range' ? Number(e.target.value) : e.target.value; }
            if (e.target.type === 'range') { var o = $('#out-' + e.target.name); if (o) { o.textContent = fmtField(e.target.name, e.target.value); } }
            if (!$('#tool-out').classList.contains('empty')) { runTool(); }
        });
        $('#tool-form').addEventListener('submit', function (e) { e.preventDefault(); runTool(true); });
    }
    function fmtField(id, v) {
        var f = C.tool.fields.filter(function (x) { return x.id === id; })[0];
        return f.money ? brl(v) : num(v) + (f.suffix || '');
    }
    function fieldHtml(f) {
        var h = '<div class="field">';
        var lbl = esc(f.label) + (f.hint ? ' <span class="hint">' + esc(f.hint) + '</span>' : '');
        if (f.type === 'chips' || f.type === 'multi') {
            h += '<span class="lbl">' + lbl + '</span><div class="chips">' + f.options.map(function (o) {
                var on = f.type === 'multi' ? (f.value || []).indexOf(o[0]) >= 0 : f.value === o[0];
                return '<button type="button" class="chip" data-field="' + f.id + '" data-chip="' + esc(o[0]) + '" aria-pressed="' + on + '">' + esc(o[1]) + '</button>';
            }).join('') + '</div>';
        } else if (f.type === 'range') {
            h += '<label for="f-' + f.id + '">' + lbl + ': <b id="out-' + f.id + '">' + (f.money ? brl(f.value) : num(f.value) + (f.suffix || '')) + '</b></label>' +
                '<input type="range" id="f-' + f.id + '" name="' + f.id + '" min="' + f.min + '" max="' + f.max + '" step="' + (f.step || 1) + '" value="' + f.value + '">';
        } else if (f.type === 'select') {
            h += '<label for="f-' + f.id + '">' + lbl + '</label><select id="f-' + f.id + '" name="' + f.id + '">' + f.options.map(function (o) {
                return '<option value="' + esc(o[0]) + '"' + (f.value === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
            }).join('') + '</select>';
        } else {
            h += '<label for="f-' + f.id + '">' + lbl + '</label><input id="f-' + f.id + '" name="' + f.id + '" type="' + (f.type || 'text') + '" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(f.value == null ? '' : f.value) + '">';
        }
        return h + '</div>';
    }
    function runTool(fromSubmit) {
        var T = C.tool, tv = {};
        // lê o estado atual do formulário (chips, ranges, selects)
        T.fields.forEach(function (f) {
            if (f.type === 'chips') { var on = $('[data-field="' + f.id + '"][aria-pressed="true"]'); tv[f.id] = on ? on.getAttribute('data-chip') : null; }
            else if (f.type === 'multi') { tv[f.id] = $$('[data-field="' + f.id + '"][aria-pressed="true"]').map(function (c) { return c.getAttribute('data-chip'); }); }
            else { var el = $('#f-' + f.id); tv[f.id] = (f.type === 'range' || f.type === 'number') ? Number(el.value) : el.value; }
        });
        var missing = T.fields.filter(function (f) { return f.required && (tv[f.id] == null || tv[f.id] === '' || (Array.isArray(tv[f.id]) && !tv[f.id].length)); });
        var out = $('#tool-out');
        if (missing.length) {
            if (fromSubmit) { out.className = 'result empty'; out.innerHTML = '<div>' + icon('bell') + '<p>Falta escolher: <b>' + esc(missing.map(function (m) { return m.label; }).join(', ')) + '</b>.</p></div>'; }
            return;
        }
        var r = T.compute(tv);
        out.className = 'result';
        out.innerHTML = '<div class="k">' + esc(r.kicker) + '</div><h3>' + esc(r.title) + '</h3>' +
            '<ul>' + r.lines.map(function (l) { return '<li><span>' + esc(l[0]) + '</span><b>' + esc(l[1]) + '</b></li>'; }).join('') + '</ul>' +
            (r.note ? '<p class="note">' + esc(r.note) + '</p>' : '') +
            '<div id="tool-lead"><button type="button" class="btn block" data-act="tool-lead">' + esc(T.leadButton || 'Receber pelo WhatsApp') + '</button></div>';
        out._result = r;
    }
    document.addEventListener('click', function (e) {
        if (!e.target.closest('[data-act="tool-lead"]')) { return; }
        var box = $('#tool-lead');
        box.innerHTML = '<div class="field"><label for="tl-nome">Seu nome</label><input id="tl-nome" autocomplete="name" placeholder="Ex.: Mariana Souza"></div>' +
            '<div class="field"><label for="tl-tel">WhatsApp</label><input id="tl-tel" inputmode="tel" autocomplete="tel" placeholder="(35) 90000-0000"></div>' +
            '<button type="button" class="btn block" data-act="tool-send">Enviar</button>';
        $('#tl-nome').focus();
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('[data-act="tool-send"]')) { return; }
        var nome = $('#tl-nome').value.trim(), tel = $('#tl-tel').value;
        if (!nome || !validPhone(tel)) { toast('Preencha nome e WhatsApp com DDD.'); return; }
        var r = $('#tool-out')._result;
        addEvent({ type: C.tool.eventType || 'orcamento', name: nome, title: r.eventTitle || r.title, detail: maskPhone(tel), value: r.value || 0, toast: 'Novo contato qualificado no painel do dono.' });
        $('#tool-lead').innerHTML = '<div class="confirm" style="padding:6px 0 0"><div class="wa-preview"><span class="who">Mensagem automática que ' + esc(firstName(nome)) + ' recebe no WhatsApp</span>' +
            esc((C.tool.reply || 'Olá, {nome}! Recebemos sua solicitação. Em instantes um especialista fala com você.').replace('{nome}', firstName(nome)).replace('{resultado}', r.title)) + '</div></div>';
    });

    /* ======================================================================
       Agendamento
       ====================================================================== */
    var bk = { service: null, day: null, slot: null };
    function businessDays() {
        var out = [], d = new Date(); d.setHours(0, 0, 0, 0);
        while (out.length < 7) {
            d = new Date(d.getTime() + 86400000);
            if (d.getDay() !== 0 && !(d.getDay() === 6 && !C.booking.saturday)) { out.push(new Date(d)); }
        }
        return out;
    }
    function renderBooking() {
        var K = C.booking, days = businessDays();
        var broot = $('#booking-root');
        broot.innerHTML = '<div class="sec-head"><span class="eyebrow">' + icon('calendar') + esc(K.nav || 'Agendar') + '</span><h2>' + esc(K.title) + '</h2><p>' + esc(K.subtitle) + '</p></div>' +
            '<div class="panel two" id="bk-panel"><div>' +
            '<div class="field"><span class="lbl">1. ' + esc(K.serviceLabel || 'Serviço') + '</span><div class="chips">' + K.services.map(function (s, i) {
                return '<button type="button" class="chip" data-bk-service="' + i + '" aria-pressed="false">' + esc(s[0]) + '</button>';
            }).join('') + '</div></div>' +
            '<div class="field"><span class="lbl">2. Dia</span><div class="days">' + days.map(function (d) {
                return '<button type="button" class="day" data-bk-day="' + d.toISOString() + '" aria-pressed="false">' + DIAS[d.getDay()] + '<b>' + d.getDate() + '</b>' + MESES[d.getMonth()] + '</button>';
            }).join('') + '</div></div>' +
            '<div class="field"><span class="lbl">3. Horário <span class="hint">(riscados já estão ocupados)</span></span><div class="slots" id="bk-slots"><p class="hint" style="grid-column:1/-1;margin:0;color:var(--muted)">Escolha um dia primeiro.</p></div></div>' +
            '</div><div><div class="result" id="bk-summary"></div></div></div>';
        updateSummary();
    }
    function renderSlots() {
        var el = $('#bk-slots');
        var sat = new Date(bk.day).getDay() === 6;
        var slots = sat ? C.booking.slots.filter(function (s) { return s < '13:00'; }) : C.booking.slots;
        el.innerHTML = slots.map(function (s) {
            var busy = hash(bk.day + s + C.slug) % 3 === 0;
            return '<button type="button" class="slot" data-bk-slot="' + s + '" aria-pressed="' + (bk.slot === s) + '"' + (busy ? ' disabled aria-label="' + s + ' ocupado"' : '') + '>' + s + '</button>';
        }).join('');
    }
    function updateSummary() {
        var K = C.booking, s = bk.service != null ? K.services[bk.service] : null;
        var ready = s && bk.day && bk.slot;
        $('#bk-summary').innerHTML = '<div class="k">Resumo</div><h3>' + (s ? esc(s[0]) : 'Escolha o ' + esc((K.serviceLabel || 'serviço').toLowerCase())) + '</h3><ul>' +
            '<li><span>Duração</span><b>' + (s ? esc(s[1]) : '—') + '</b></li>' +
            '<li><span>' + esc(K.priceLabel || 'Valor') + '</span><b>' + (s ? esc(s[2]) : '—') + '</b></li>' +
            '<li><span>Data</span><b>' + (bk.day ? esc(fmtDate(new Date(bk.day))) : '—') + '</b></li>' +
            '<li><span>Horário</span><b>' + (bk.slot || '—') + '</b></li></ul>' +
            '<div class="field"><label for="bk-nome">Seu nome</label><input id="bk-nome" autocomplete="name" placeholder="Ex.: Mariana Souza"></div>' +
            '<div class="field"><label for="bk-tel">WhatsApp</label><input id="bk-tel" inputmode="tel" autocomplete="tel" placeholder="(35) 90000-0000"></div>' +
            '<button type="button" class="btn block" data-act="bk-confirm"' + (ready ? '' : ' disabled') + '>' + esc(K.confirmLabel || 'Confirmar agendamento') + '</button>';
    }
    if (hasBooking) {
        renderBooking();
        $('#booking-root').addEventListener('click', function (e) {
            var t;
            if ((t = e.target.closest('[data-bk-service]'))) {
                bk.service = Number(t.getAttribute('data-bk-service'));
                $$('[data-bk-service]').forEach(function (c) { c.setAttribute('aria-pressed', c === t); });
            } else if ((t = e.target.closest('[data-bk-day]'))) {
                bk.day = t.getAttribute('data-bk-day'); bk.slot = null;
                $$('[data-bk-day]').forEach(function (c) { c.setAttribute('aria-pressed', c === t); });
                renderSlots();
            } else if ((t = e.target.closest('[data-bk-slot]'))) {
                bk.slot = t.getAttribute('data-bk-slot');
                $$('[data-bk-slot]').forEach(function (c) { c.setAttribute('aria-pressed', c === t); });
            } else if (e.target.closest('[data-act="bk-confirm"]')) {
                return confirmBooking();
            } else { return; }
            var nome = $('#bk-nome').value, tel = $('#bk-tel').value;
            updateSummary();
            $('#bk-nome').value = nome; $('#bk-tel').value = tel;
        });
    }
    function confirmBooking() {
        var K = C.booking, s = K.services[bk.service];
        var nome = $('#bk-nome').value.trim(), tel = $('#bk-tel').value;
        if (!nome || !validPhone(tel)) { toast('Preencha nome e WhatsApp com DDD.'); return; }
        var quando = fmtDate(new Date(bk.day)) + ', ' + bk.slot;
        addEvent({ type: 'agenda', name: nome, title: s[0], detail: quando + ' · ' + maskPhone(tel), value: s[3] || 0, toast: 'Novo agendamento chegou no painel do dono.' });
        var msg = (K.reply || 'Olá, {nome}! Seu horário está confirmado: {servico} em {quando}. Endereço: {endereco}.\n\nResponda 1 para confirmar ou 2 para remarcar. Lembraremos você 24h antes.')
            .replace('{nome}', firstName(nome)).replace('{servico}', s[0]).replace('{quando}', quando).replace('{endereco}', B.address);
        $('#bk-panel').innerHTML = '<div class="confirm" style="grid-column:1/-1"><div class="ok">' + icon('check') + '</div><h3 style="margin:0 0 6px">' + esc(K.doneTitle || 'Agendamento confirmado!') + '</h3>' +
            '<p style="color:var(--muted);margin:0">' + esc(s[0]) + ' · ' + esc(quando) + '</p>' +
            '<div class="wa-preview"><span class="who">Mensagem automática que ' + esc(firstName(nome)) + ' recebe no WhatsApp</span>' + esc(msg) + '</div>' +
            '<p style="margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn ghost" data-act="bk-again">Agendar outro</button><button type="button" class="btn" data-act="panel">Ver no painel do dono</button></p></div>';
        bk = { service: null, day: null, slot: null };
    }
    document.addEventListener('click', function (e) { if (e.target.closest('[data-act="bk-again"]')) { renderBooking(); } });
    document.addEventListener('input', function (e) {
        if (e.target.id === 'bk-tel' || e.target.id === 'tl-tel' || e.target.id === 'co-tel') { e.target.value = maskPhone(e.target.value); }
    });

    /* ======================================================================
       Catálogo com carrinho (comércio)
       ====================================================================== */
    var cart = {}, catFilter = 'Todos';
    function renderCatalog() {
        var K = C.catalog, cats = ['Todos'].concat(K.categories);
        var list = K.products.filter(function (p) { return catFilter === 'Todos' || p.cat === catFilter; });
        $('#catalog-root').innerHTML = '<div class="sec-head"><span class="eyebrow">' + icon('cart') + esc(K.nav || 'Produtos') + '</span><h2>' + esc(K.title) + '</h2><p>' + esc(K.subtitle) + '</p></div>' +
            '<div class="chips cat-filters">' + cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (c === catFilter) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
            '<div class="products">' + list.map(function (p) {
                var q = cart[p.id] || 0;
                return '<article class="prod"><div class="thumb" aria-hidden="true">' + p.emoji + '</div><div class="body"><h4>' + esc(p.name) + '</h4><div class="desc">' + esc(p.desc) + '</div>' +
                    '<div class="row"><span class="pr">' + (p.old ? '<span class="old">' + brl(p.old) + '</span>' : '') + brl(p.price) + '</span>' +
                    (q ? '<span class="qty"><button type="button" data-dec="' + p.id + '" aria-label="Remover um">−</button><span>' + q + '</span><button type="button" data-inc="' + p.id + '" aria-label="Adicionar um">+</button></span>'
                        : '<button type="button" class="btn sm" data-inc="' + p.id + '">Adicionar</button>') + '</div></div></article>';
            }).join('') + '</div><div id="cartbar"></div><div id="checkout"></div>';
        renderCartbar();
    }
    function cartTotal() {
        var items = 0, total = 0;
        C.catalog.products.forEach(function (p) { var q = cart[p.id] || 0; items += q; total += q * p.price; });
        return { items: items, total: total };
    }
    function renderCartbar() {
        var t = cartTotal(), el = $('#cartbar');
        el.innerHTML = t.items ? '<div class="cartbar">' + icon('cart') + '<div><b>' + t.items + ' ' + (t.items > 1 ? 'itens' : 'item') + '</b><small>Total ' + brl(t.total) + '</small></div><span class="sp"></span><button type="button" class="btn" data-act="checkout">Finalizar pedido</button></div>' : '';
    }
    if (hasCatalog) {
        renderCatalog();
        $('#catalog-root').addEventListener('click', function (e) {
            var t;
            if ((t = e.target.closest('[data-cat]'))) { catFilter = t.getAttribute('data-cat'); renderCatalog(); }
            else if ((t = e.target.closest('[data-inc]'))) { var id = t.getAttribute('data-inc'); cart[id] = (cart[id] || 0) + 1; renderCatalog(); }
            else if ((t = e.target.closest('[data-dec]'))) { var id2 = t.getAttribute('data-dec'); cart[id2] = Math.max(0, (cart[id2] || 0) - 1); renderCatalog(); }
            else if (e.target.closest('[data-act="checkout"]')) { renderCheckout(); }
            else if (e.target.closest('[data-act="co-send"]')) { sendOrder(); }
            else if ((t = e.target.closest('[data-ship]'))) { $$('[data-ship]').forEach(function (c) { c.setAttribute('aria-pressed', c === t); }); }
            else if ((t = e.target.closest('[data-pay]'))) { $$('[data-pay]').forEach(function (c) { c.setAttribute('aria-pressed', c === t); }); }
        });
    }
    function renderCheckout() {
        var K = C.catalog;
        $('#checkout').innerHTML = '<div class="panel two" style="margin-top:22px"><div>' +
            '<h3 style="margin-top:0">Finalizar pedido</h3>' +
            '<div class="field"><span class="lbl">Entrega</span><div class="chips">' + K.shipping.map(function (s, i) { return '<button type="button" class="chip" data-ship="' + i + '" aria-pressed="' + (i === 0) + '">' + esc(s[0]) + (s[1] ? ' · ' + brl(s[1]) : ' · grátis') + '</button>'; }).join('') + '</div></div>' +
            '<div class="field"><span class="lbl">Pagamento</span><div class="chips">' + ['Pix', 'Cartão na entrega', 'Dinheiro'].map(function (p, i) { return '<button type="button" class="chip" data-pay="' + esc(p) + '" aria-pressed="' + (i === 0) + '">' + p + '</button>'; }).join('') + '</div></div>' +
            '<div class="field"><label for="co-nome">Seu nome</label><input id="co-nome" autocomplete="name" placeholder="Ex.: Mariana Souza"></div>' +
            '<div class="field"><label for="co-tel">WhatsApp</label><input id="co-tel" inputmode="tel" autocomplete="tel" placeholder="(35) 90000-0000"></div>' +
            '<button type="button" class="btn block" data-act="co-send">Enviar pedido</button></div>' +
            '<div class="result"><div class="k">Seu pedido</div><ul>' + K.products.filter(function (p) { return cart[p.id]; }).map(function (p) {
                return '<li><span>' + cart[p.id] + '× ' + esc(p.name) + '</span><b>' + brl(cart[p.id] * p.price) + '</b></li>';
            }).join('') + '<li><span>Subtotal</span><b>' + brl(cartTotal().total) + '</b></li></ul><p class="note">' + esc(K.note || '') + '</p></div></div>';
        $('#checkout').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    function sendOrder() {
        var K = C.catalog, nome = $('#co-nome').value.trim(), tel = $('#co-tel').value;
        if (!nome || !validPhone(tel)) { toast('Preencha nome e WhatsApp com DDD.'); return; }
        var ship = K.shipping[Number($('[data-ship][aria-pressed="true"]').getAttribute('data-ship'))];
        var pay = $('[data-pay][aria-pressed="true"]').getAttribute('data-pay');
        var t = cartTotal(), total = t.total + (ship[1] || 0);
        var nPed = 1040 + state.events.filter(function (e) { return e.type === 'pedido'; }).length + 1;
        var linhas = K.products.filter(function (p) { return cart[p.id]; }).map(function (p) { return '• ' + cart[p.id] + '× ' + p.name + ' — ' + brl(cart[p.id] * p.price); }).join('\n');
        addEvent({ type: 'pedido', name: nome, title: 'Pedido #' + nPed + ' · ' + t.items + ' ' + (t.items > 1 ? 'itens' : 'item'), detail: ship[0] + ' · ' + pay, value: total, toast: 'Novo pedido chegou no painel da loja.' });
        var msg = 'Olá, ' + firstName(nome) + '! Recebemos seu pedido #' + nPed + ':\n' + linhas + '\n' + ship[0] + (ship[1] ? ': ' + brl(ship[1]) : '') + '\nTotal: ' + brl(total) + ' (' + pay + ')\n\n' +
            (pay === 'Pix' ? 'Chave Pix: pedidos@exemplo.com.br. Assim que o pagamento cair, começamos a separar.' : 'Já estamos separando. Avisamos quando sair para entrega.');
        cart = {};
        $('#checkout').innerHTML = '<div class="panel confirm" style="margin-top:22px"><div class="ok">' + icon('check') + '</div><h3 style="margin:0 0 6px">Pedido #' + nPed + ' enviado!</h3>' +
            '<div class="wa-preview"><span class="who">Mensagem automática que ' + esc(firstName(nome)) + ' recebe no WhatsApp</span>' + esc(msg) + '</div>' +
            '<p style="margin-top:20px"><button type="button" class="btn" data-act="panel">Ver no painel da loja</button></p></div>';
        var keep = $('#checkout').innerHTML; renderCatalog(); $('#checkout').innerHTML = keep;
    }

    /* ======================================================================
       Assistente de atendimento (chat)
       ====================================================================== */
    var chatEl = $('#chat'), chatStep = null, chatLead = {};
    function openChat() {
        $('.chat-nudge').hidden = true;
        chatEl.hidden = false;
        if (!chatEl.innerHTML) {
            chatEl.innerHTML = '<div class="chat-h"><span class="av">' + esc(B.initials) + '</span><div><b>' + esc(C.chat.agent) + '</b><small>' + esc(B.name) + ' · responde na hora</small></div><button type="button" data-act="chat-close" aria-label="Fechar">×</button></div>' +
                '<div class="chat-b" id="chat-b" aria-live="polite"></div><div class="chat-q" id="chat-q"></div>' +
                '<form class="chat-f" id="chat-f"><input id="chat-in" autocomplete="off" placeholder="Digite sua mensagem…" aria-label="Mensagem"><button class="btn sm" type="submit">Enviar</button></form>';
            botSay(C.chat.greeting.replace('{empresa}', B.name), true);
            $('#chat-f').addEventListener('submit', function (e) {
                e.preventDefault();
                var v = $('#chat-in').value.trim();
                if (!v) { return; }
                $('#chat-in').value = '';
                userSay(v);
                handleText(v);
            });
        }
        setTimeout(function () { var i = $('#chat-in'); if (i) { i.focus(); } }, 50);
    }
    function addMsg(text, who) {
        var m = document.createElement('div');
        m.className = 'msg ' + who;
        m.textContent = text;
        var b = $('#chat-b'); b.appendChild(m); b.scrollTop = b.scrollHeight;
        return m;
    }
    function userSay(t) { addMsg(t, 'me'); state.chats = (state.chats || 0) + 1; save(); }
    function botSay(t, withQuick) {
        var typing = addMsg('digitando…', 'bot typing');
        $('#chat-q').innerHTML = '';
        setTimeout(function () {
            typing.remove();
            addMsg(t, 'bot');
            if (withQuick) { showQuick(); }
        }, 550 + Math.min(900, t.length * 6));
    }
    function showQuick() {
        $('#chat-q').innerHTML = C.chat.quick.map(function (q, i) { return '<button type="button" class="chip" data-q="' + i + '">' + esc(q[0]) + '</button>'; }).join('') +
            '<button type="button" class="chip" data-q="lead">Falar com uma pessoa</button>';
    }
    function handleQuick(i) {
        if (i === 'lead') { userSay('Falar com uma pessoa'); return startLead(); }
        var q = C.chat.quick[Number(i)];
        userSay(q[0]);
        doAnswer(q[1], q[2]);
    }
    function doAnswer(text, action) {
        botSay(text, !action);
        if (action === 'booking' || action === 'tool' || action === 'catalog') {
            var target = { booking: '#agendar', tool: '#ferramenta', catalog: '#catalogo' }[action];
            setTimeout(function () {
                $('#chat-q').innerHTML = '<button type="button" class="chip" data-go="' + target + '">' + esc({ booking: 'Abrir agenda', tool: 'Abrir ' + (C.tool ? C.tool.nav.toLowerCase() : ''), catalog: 'Ver produtos' }[action]) + '</button><button type="button" class="chip" data-q="lead">Falar com uma pessoa</button><button type="button" class="chip" data-act="chat-menu">Outras dúvidas</button>';
            }, 1300);
        } else if (action === 'lead') {
            setTimeout(startLead, 1300);
        }
    }
    function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function handleText(v) {
        if (chatStep === 'nome') { chatLead.nome = v.slice(0, 60); chatStep = 'tel'; return botSay('Prazer, ' + firstName(chatLead.nome) + '! Qual o seu WhatsApp com DDD?'); }
        if (chatStep === 'tel') {
            if (!validPhone(v)) { return botSay('Hmm, não reconheci o número. Pode mandar com DDD? Ex.: 31 99999-0000'); }
            chatLead.tel = maskPhone(v); chatStep = 'motivo';
            return botSay('Anotado. Em poucas palavras, sobre o que você quer falar?');
        }
        if (chatStep === 'motivo') {
            chatStep = null;
            addEvent({ type: 'lead', name: chatLead.nome, title: v.slice(0, 80), detail: chatLead.tel + ' · via assistente', value: C.dashboard.leadValue || 0, toast: 'Novo contato do assistente no painel do dono.' });
            return botSay('Pronto, ' + firstName(chatLead.nome) + '! ' + (C.chat.handoff || 'Passei tudo para a equipe e alguém chama você no WhatsApp em instantes.') + ' Posso ajudar em mais alguma coisa?', true);
        }
        var t = norm(v);
        var hit = C.chat.keywords.filter(function (k) { return k[0].some(function (w) { return t.indexOf(norm(w)) >= 0; }); })[0];
        if (hit) { return doAnswer(hit[1], hit[2]); }
        botSay(C.chat.fallback || 'Boa pergunta! Para não te passar nada errado, posso pedir para alguém da equipe te responder. Toque em “Falar com uma pessoa”.', true);
    }
    function startLead() { chatStep = 'nome'; botSay('Claro! Para alguém da equipe te chamar, qual o seu nome?'); }
    document.addEventListener('click', function (e) {
        var t;
        if (e.target.closest('[data-act="chat"]')) { return chatEl.hidden ? openChat() : (chatEl.hidden = true); }
        if (e.target.closest('[data-act="chat-close"]')) { chatEl.hidden = true; return; }
        if (e.target.closest('[data-act="chat-menu"]')) { botSay('Claro! Sobre o que mais você quer saber?', true); return; }
        if ((t = e.target.closest('[data-q]'))) { return handleQuick(t.getAttribute('data-q')); }
        if ((t = e.target.closest('[data-go]'))) { chatEl.hidden = window.innerWidth < 700; $(t.getAttribute('data-go')).scrollIntoView({ behavior: 'smooth' }); }
    });
    setTimeout(function () { if (chatEl.hidden) { $('.chat-nudge').hidden = false; } }, 6000);

    /* ======================================================================
       Painel do dono
       ====================================================================== */
    var drawer = $('#drawer'), tab = 'visao';
    var TYPE_LABEL = { agenda: 'Agendamento', lead: 'Contato', pedido: 'Pedido', orcamento: C.tool && C.tool.eventLabel || 'Orçamento', interesse: 'Interesse', selecao: 'Seleção' };
    function ago(ts) {
        var m = Math.round((Date.now() - ts) / 60000);
        if (m < 1) { return 'agora mesmo'; }
        if (m < 60) { return 'há ' + m + ' min'; }
        var h = Math.round(m / 60);
        return h < 24 ? 'há ' + h + ' h' : 'há ' + Math.round(h / 24) + ' d';
    }
    function allEvents() {
        var now = Date.now();
        var seed = C.dashboard.seed.map(function (s) { return { type: s[0], name: s[1], title: s[2], detail: s[3], value: s[4], at: now - s[5] * 60000, seed: true }; });
        return state.events.concat(seed);
    }
    function renderDrawer() {
        var D = C.dashboard, ev = allEvents(), mine = state.events;
        var count = function (type) { return mine.filter(function (e) { return e.type === type; }).length; };
        var content = '';
        if (tab === 'visao') {
            var kpis = D.kpis.map(function (k) {
                var extra = k.from ? (k.from === 'chats' ? (state.chats || 0) : k.from.split('|').reduce(function (a, t) { return a + count(t); }, 0)) : 0;
                var val = k.sum ? D.kpiBase[k.id] + mine.filter(function (e) { return k.sum.indexOf(e.type) >= 0; }).reduce(function (a, e) { return a + (e.value || 0); }, 0) : D.kpiBase[k.id] + extra;
                return '<div class="kpi"><strong>' + (k.money ? brl(val) : num(val)) + '</strong><span>' + esc(k.label) + '</span>' + (extra || (k.sum && mine.length) ? ' <em>+ você</em>' : '') + '</div>';
            }).join('');
            content = '<div class="kpis">' + kpis + '</div>' +
                '<div class="d-sub">Chegou hoje ' + (mine.length ? '· destaque = o que você fez nesta demo' : '') + '</div>' +
                '<div class="feed">' + ev.slice(0, 14).map(function (e) {
                    return '<div class="feed-item' + (e.seed ? '' : ' new') + '"><span class="ty ' + e.type + '">' + esc(TYPE_LABEL[e.type]) + '</span><div><b>' + esc(e.name) + '</b> · ' + esc(e.title) + '<div class="meta">' + esc(e.detail) + ' · ' + ago(e.at) + '</div></div>' +
                        (e.value ? '<span class="val">' + brl(e.value) + '</span>' : '') + '</div>';
                }).join('') + '</div>' +
                '<p style="font-size:12px;color:#64748b;margin-top:16px">O dono recebe isso no celular, no computador e por aviso no WhatsApp. Pode exportar para planilha ou integrar ao sistema que já usa.</p>';
        } else if (tab === 'roi') {
            var R = D.roi;
            content = '<div class="roi"><p style="margin-top:0;color:#94a3b8">Ajuste com os números do seu negócio. A conta é conservadora: só considera os contatos que hoje se perdem por demora ou fora do horário.</p>' +
                roiField('contatos', R.contactsLabel || 'Contatos por mês (WhatsApp, Instagram, site)', R.contacts, 20, 2000, 10, '') +
                roiField('perdidos', 'Contatos perdidos hoje (sem resposta rápida ou fora do horário)', 30, 5, 70, 5, '%') +
                roiField('conversao', R.conversionLabel || 'Desses, quantos viram cliente com resposta na hora', R.conversion, 5, 80, 5, '%') +
                roiField('ticket', R.ticketLabel || 'Valor médio por cliente', R.ticket, R.ticketMin || 50, R.ticketMax || 5000, R.ticketStep || 50, 'R$') +
                '<div class="out" id="roi-out"></div></div>';
        } else {
            content = '<p style="margin-top:0;color:#94a3b8">Tudo o que você testou aqui pode ser feito para o seu negócio, com a sua marca, seus serviços e integrado ao seu WhatsApp.</p>' +
                '<ul class="incl">' + D.features.map(function (f) { return '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul>' +
                '<a class="wt-cta" href="' + WT_CTA + '" target="_blank" rel="noopener">Quero isso no meu negócio →</a>' +
                '<p style="text-align:center;font-size:13px"><a href="' + DEMOS_URL + '" style="color:#67e8f9">Ver demonstrações de outros nichos</a></p>';
        }
        drawer.innerHTML = '<header><div><h2>' + esc(D.title || 'Painel do dono') + '</h2><small>Visão de ' + esc(B.name) + ' · dados de exemplo + o que você testou</small></div><button type="button" class="x" data-act="close-panel" aria-label="Fechar painel">×</button></header>' +
            '<div class="tabs" role="tablist">' + [['visao', 'Visão geral'], ['roi', 'Quanto isso vale'], ['incl', 'O que está incluído']].map(function (t) {
                return '<button type="button" role="tab" data-tab="' + t[0] + '" aria-selected="' + (tab === t[0]) + '">' + t[1] + '</button>';
            }).join('') + '</div><div class="content">' + content + '</div>';
        if (tab === 'roi') { calcRoi(); }
    }
    function roiField(id, label, v, min, max, step, unit) {
        var shown = unit === 'R$' ? brl(v) : num(v) + unit;
        return '<div class="field"><label for="roi-' + id + '">' + esc(label) + ': <b id="roi-' + id + '-v">' + shown + '</b></label><input type="range" id="roi-' + id + '" data-unit="' + unit + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"></div>';
    }
    function calcRoi() {
        var g = function (id) { return Number($('#roi-' + id).value); };
        var contatos = g('contatos'), perdidos = g('perdidos') / 100, conv = g('conversao') / 100, ticket = g('ticket');
        var clientes = Math.round(contatos * perdidos * conv);
        var receita = clientes * ticket;
        var horas = Math.round(contatos * (C.dashboard.roi.minutesPerContact || 6) / 60 * 0.6);
        $('#roi-out').innerHTML = '<small>Novos negócios gerados por mês</small><strong>' + brl(receita) + '</strong>' +
            '<small>≈ ' + num(clientes) + ' clientes a mais por mês · ' + brl(receita * 12) + ' por ano · ' + num(horas) + ' h/mês de atendimento poupadas</small>';
    }
    drawer.addEventListener('input', function (e) {
        if (!e.target.id || e.target.id.indexOf('roi-') !== 0) { return; }
        var u = e.target.getAttribute('data-unit');
        $('#' + e.target.id + '-v').textContent = u === 'R$' ? brl(e.target.value) : num(e.target.value) + u;
        calcRoi();
    });
    function openDrawer() {
        renderDrawer();
        drawer.hidden = false; $('.drawer-bg').hidden = false;
        $('#toast').hidden = true;
        setTimeout(function () { var x = $('.drawer .x'); if (x) { x.focus(); } }, 30);
    }
    function closeDrawer() {
        drawer.hidden = true; $('.drawer-bg').hidden = true;
        state.events.forEach(function (e) { e.isNew = false; }); save();
    }
    function refreshDrawer() { if (!drawer.hidden) { renderDrawer(); } }
    document.addEventListener('click', function (e) {
        var t;
        if (e.target.closest('[data-act="panel"]')) { return openDrawer(); }
        if (e.target.closest('[data-act="close-panel"]')) { return closeDrawer(); }
        if ((t = e.target.closest('[data-tab]'))) { tab = t.getAttribute('data-tab'); renderDrawer(); }
        if (e.target.closest('[data-act="reset"]')) {
            if (confirm('Apagar o que você testou nesta demonstração?')) { localStorage.removeItem(KEY); location.reload(); }
        }
    });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') { return; }
        if (!drawer.hidden) { closeDrawer(); } else if (!chatEl.hidden) { chatEl.hidden = true; }
    });

    /* ---------- API para módulos extras (ex.: vitrine do comércio) ---------- */
    window.WTDEMO = { addEvent: addEvent, esc: esc, icon: icon, brl: brl, maskPhone: maskPhone, validPhone: validPhone, firstName: firstName, state: state, save: save, toast: function (t) { toast(t); } };
    document.dispatchEvent(new Event('wtdemo:ready'));

    /* ---------- Aviso rápido ---------- */
    var toastTimer;
    function toast(text) {
        var t = $('#toast');
        t.innerHTML = '<span>' + esc(text) + '</span>' + (/painel/.test(text) ? '<button type="button" data-act="panel">Ver painel</button>' : '');
        t.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { t.hidden = true; }, 6000);
    }
})();
