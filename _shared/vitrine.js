/* ==========================================================================
   Vitrine digital (comércio) — expositor premium de produtos, sem carrinho
   Coleções, ficha completa do produto com galeria e vídeo, reels de novidades,
   "Minha seleção" (lista de desejos enviada à loja) e "Tenho interesse",
   que chega no painel do dono e vira conversa no WhatsApp.
   Lê window.DEMO.showcase e usa a API window.WTDEMO exposta por demo.js.
   ========================================================================== */
(function () {
    'use strict';

    var C = window.DEMO, W = window.WTDEMO;
    if (!C || !C.showcase || !W) { return; }
    var S = C.showcase, B = C.brand, esc = W.esc, icon = W.icon;
    var KEY = 'wtvitrine:' + C.slug + ':' + (C.segment || '');
    var saved = load();
    function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { fav: [] }; } catch (e) { return { fav: [] }; } }
    function store() { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) { /* modo privado */ } }
    function $(s, r) { return (r || document).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
    function img(id, w) { return /^https?:|^\//.test(id) ? id : 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=' + (w || 900); }
    function vid(name) { return 'media/' + name + '.mp4'; }
    function poster(name) { return 'media/' + name + '.jpg'; }
    function prod(id) { return S.products.filter(function (p) { return p.id === id; })[0]; }
    function priceLabel(p) { return p.price || S.priceFallback || 'Preço sob consulta'; }

    /* ---------- Troca de segmento (mostra que serve para qualquer comércio) ---------- */
    if (C.segments) {
        var head = $('.site-head');
        var seg = document.createElement('div');
        seg.className = 'vt-seg';
        var q = new URLSearchParams(location.search);
        seg.innerHTML = '<div class="wrap"><span>Veja a mesma vitrine para outro ramo:</span>' + C.segments.map(function (s) {
            q.set('segmento', s[0]);
            return '<a href="?' + esc(q.toString()) + '"' + (s[0] === C.segment ? ' aria-current="true"' : '') + '>' + esc(s[1]) + '</a>';
        }).join('') + '</div>';
        head.parentNode.insertBefore(seg, head.nextSibling);
    }

    /* ======================================================================
       Coleção
       ====================================================================== */
    var col = 'Todos';
    function renderGrid() {
        var cols = ['Todos'].concat(S.collections);
        var list = S.products.filter(function (p) { return col === 'Todos' || p.col === col; });
        $('#showcase-root').innerHTML =
            '<div class="sec-head vt-head"><span class="eyebrow">' + esc(S.eyebrow || 'Coleção') + '</span><h2>' + esc(S.title) + '</h2><p>' + esc(S.subtitle) + '</p></div>' +
            '<div class="vt-cols" role="tablist">' + cols.map(function (c) { return '<button type="button" class="vt-col" data-vt-col="' + esc(c) + '" aria-pressed="' + (c === col) + '">' + esc(c) + '</button>'; }).join('') + '</div>' +
            '<div class="vt-grid">' + list.map(card).join('') + '</div>';
    }
    function card(p) {
        var fav = saved.fav.indexOf(p.id) >= 0;
        return '<article class="vt-card">' +
            '<button type="button" class="vt-fig" data-vt-open="' + p.id + '" aria-label="Ver detalhes de ' + esc(p.name) + '">' +
            '<img src="' + img(p.imgs[0], 700) + '" alt="' + esc(p.name) + '" loading="lazy">' +
            (p.imgs[1] ? '<img class="alt" src="' + img(p.imgs[1], 700) + '" alt="" loading="lazy">' : '') +
            (p.tag ? '<span class="vt-tag">' + esc(p.tag) + '</span>' : '') +
            (p.video ? '<span class="vt-play" title="Tem vídeo">' + playIco() + '</span>' : '') +
            '</button>' +
            '<button type="button" class="vt-heart" data-vt-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="Salvar na minha seleção">' + heartIco() + '</button>' +
            '<div class="vt-info"><small>' + esc(p.col) + '</small><h3>' + esc(p.name) + '</h3><p>' + esc(p.line) + '</p><span class="vt-price">' + esc(priceLabel(p)) + '</span></div>' +
            '</article>';
    }
    function heartIco() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>'; }
    function playIco() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>'; }

    /* ======================================================================
       Ficha do produto
       ====================================================================== */
    var modal = document.createElement('div');
    modal.className = 'vt-modal'; modal.hidden = true;
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true');
    document.body.appendChild(modal);
    var current = null;

    function openProduct(id, push) {
        var p = prod(id);
        if (!p) { return; }
        current = p;
        var media = p.imgs.map(function (m) { return { t: 'img', src: img(m, 1200), th: img(m, 200) }; });
        if (p.video) { media.splice(1, 0, { t: 'video', src: vid(p.video), th: poster(p.video) }); }
        var fav = saved.fav.indexOf(p.id) >= 0;
        modal.innerHTML = '<div class="vt-sheet">' +
            '<button type="button" class="vt-x" data-vt="close" aria-label="Fechar">×</button>' +
            '<div class="vt-gal"><div class="vt-main" id="vt-main"></div><div class="vt-thumbs">' + media.map(function (m, i) {
                return '<button type="button" data-vt-media="' + i + '" aria-pressed="' + (i === 0) + '"><img src="' + m.th + '" alt="">' + (m.t === 'video' ? '<span>' + playIco() + '</span>' : '') + '</button>';
            }).join('') + '</div></div>' +
            '<div class="vt-detail">' +
            '<small class="vt-eyebrow">' + esc(p.col) + (p.tag ? ' · ' + esc(p.tag) : '') + '</small>' +
            '<h2>' + esc(p.name) + '</h2>' +
            '<div class="vt-pp">' + esc(priceLabel(p)) + (p.installments ? '<small>' + esc(p.installments) + '</small>' : '') + '</div>' +
            '<p class="vt-desc">' + esc(p.desc) + '</p>' +
            (p.options ? '<div class="vt-opt"><span>' + esc(p.options[0]) + '</span><div>' + p.options[1].map(function (o, i) { return '<button type="button" class="vt-chip" data-vt-opt aria-pressed="' + (i === 0) + '">' + esc(o) + '</button>'; }).join('') + '</div></div>' : '') +
            '<dl class="vt-dl">' + p.details.map(function (d) { return '<div><dt>' + esc(d[0]) + '</dt><dd>' + esc(d[1]) + '</dd></div>'; }).join('') + '</dl>' +
            '<div class="vt-stock">' + icon('check') + esc(p.stock || 'Disponível na loja') + '</div>' +
            '<div id="vt-act"><div class="vt-actions">' +
            '<button type="button" class="btn" data-vt="interest">' + esc(S.interestLabel || 'Tenho interesse') + '</button>' +
            '<button type="button" class="vt-ic" data-vt-fav="' + p.id + '" aria-pressed="' + fav + '" title="Salvar na minha seleção">' + heartIco() + '</button>' +
            '<button type="button" class="vt-ic" data-vt="share" title="Compartilhar">' + shareIco() + '</button>' +
            '</div><p class="vt-note">' + esc(S.note || 'Atendimento pelo WhatsApp com quem conhece cada peça.') + '</p></div>' +
            '</div></div>';
        modal._media = media;
        showMedia(0);
        modal.hidden = false;
        document.documentElement.classList.add('pp-lock');
        if (push !== false) { history.replaceState(null, '', '#p-' + p.id); }
        setTimeout(function () { var x = $('.vt-x', modal); if (x) { x.focus(); } }, 30);
    }
    function shareIco() { return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>'; }
    function showMedia(i) {
        var m = modal._media[i], el = $('#vt-main');
        el.innerHTML = m.t === 'video'
            ? '<video src="' + m.src + '" poster="' + m.th + '" autoplay muted loop playsinline></video>'
            : '<img src="' + m.src + '" alt="' + esc(current.name) + '">';
        $$('[data-vt-media]', modal).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-vt-media') === String(i)); });
    }
    function closeProduct() {
        modal.hidden = true; modal.innerHTML = '';
        document.documentElement.classList.remove('pp-lock');
        if (/^#p-/.test(location.hash)) { history.replaceState(null, '', location.pathname + location.search); }
    }

    /* ---------- "Tenho interesse" ---------- */
    function interestForm() {
        var p = current, opts = S.intents || ['Quero ver na loja', 'Receber mais fotos e vídeos', 'Reservar por 24h'];
        if (!p.price) { opts = opts.concat(['Saber o preço']); }
        $('#vt-act').innerHTML = '<div class="vt-form"><b>Como podemos te atender?</b>' +
            '<div class="vt-intents">' + opts.map(function (o, i) { return '<button type="button" class="vt-chip" data-vt-intent="' + esc(o) + '" aria-pressed="' + (i === 0) + '">' + esc(o) + '</button>'; }).join('') + '</div>' +
            '<div class="field"><label for="vt-nome">Seu nome</label><input id="vt-nome" autocomplete="name"></div>' +
            '<div class="field"><label for="vt-tel">WhatsApp</label><input id="vt-tel" inputmode="tel" autocomplete="tel" placeholder="(31) 99999-0000"></div>' +
            '<button type="button" class="btn block" data-vt="send-interest">Enviar para a loja</button></div>';
        $('#vt-nome').focus();
    }
    function sendInterest() {
        var nome = $('#vt-nome').value.trim(), tel = $('#vt-tel').value;
        if (!nome || !W.validPhone(tel)) { W.toast('Preencha seu nome e um WhatsApp com DDD.'); return; }
        var intent = ($('[data-vt-intent][aria-pressed="true"]', modal) || {}).getAttribute('data-vt-intent');
        var opt = $('[data-vt-opt][aria-pressed="true"]', modal);
        var p = current;
        W.addEvent({ type: 'interesse', name: nome, title: p.name + (opt ? ' (' + opt.textContent + ')' : '') + ' · ' + intent, detail: W.maskPhone(tel) + ' · pela vitrine', value: p.value || 0, toast: 'Novo interesse chegou no painel da loja.' });
        var msg = (S.replyInterest || 'Olá, {nome}! Aqui é a equipe {loja}. Vi seu interesse em *{produto}* e já separei para você. {intencao}')
            .replace('{nome}', W.firstName(nome)).replace('{loja}', B.name).replace('{produto}', p.name + (opt ? ' (' + opt.textContent + ')' : ''))
            .replace('{intencao}', ({
                'Quero ver na loja': 'Quando fica bom passar aqui? Deixo a peça reservada no seu nome.',
                'Receber mais fotos e vídeos': 'Vou te mandar agora mais fotos e um vídeo em detalhe.',
                'Reservar por 24h': 'Pronto: está reservada por 24h. Quer retirar ou que a gente entregue?',
                'Saber o preço': 'Te passo o valor e as condições de pagamento em seguida.'
            })[intent] || 'Em instantes alguém da equipe continua com você.');
        $('#vt-act').innerHTML = '<div class="vt-sent">' + icon('check') + '<b>Pronto! A loja recebeu seu interesse.</b><span>Esta é a mensagem automática que você receberia no WhatsApp:</span>' +
            '<div class="wa-preview">' + esc(msg).replace(/\*(.+?)\*/g, '<b>$1</b>') + '</div>' +
            '<button type="button" class="btn ghost" data-act="panel">Ver no painel da loja</button></div>';
    }

    /* ---------- Minha seleção (lista de desejos) ---------- */
    var selbar = document.createElement('div');
    selbar.className = 'vt-selbar'; document.body.appendChild(selbar);
    function toggleFav(id) {
        var i = saved.fav.indexOf(id);
        if (i >= 0) { saved.fav.splice(i, 1); } else { saved.fav.push(id); W.toast('Salvo na sua seleção.'); }
        store();
        $$('[data-vt-fav="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', saved.fav.indexOf(id) >= 0); });
        renderSelbar();
    }
    function renderSelbar() {
        var n = saved.fav.length;
        selbar.hidden = !n;
        selbar.innerHTML = n ? '<button type="button" data-vt="sel-open">' + heartIco() + '<span><b>Minha seleção</b><small>' + n + ' ' + (n > 1 ? 'peças salvas' : 'peça salva') + '</small></span><em>Enviar à loja →</em></button>' : '';
    }
    function openSelection() {
        var items = saved.fav.map(prod).filter(Boolean);
        modal.innerHTML = '<div class="vt-sheet vt-sel"><button type="button" class="vt-x" data-vt="close" aria-label="Fechar">×</button><div class="vt-detail">' +
            '<small class="vt-eyebrow">Minha seleção</small><h2>' + items.length + ' ' + (items.length > 1 ? 'peças salvas' : 'peça salva') + '</h2>' +
            '<p class="vt-desc">' + esc(S.selectionText || 'Envie sua seleção para a loja e receba atendimento personalizado: disponibilidade, mais fotos e condições.') + '</p>' +
            '<ul class="vt-sel-list">' + items.map(function (p) { return '<li><img src="' + img(p.imgs[0], 160) + '" alt=""><div><b>' + esc(p.name) + '</b><small>' + esc(priceLabel(p)) + '</small></div><button type="button" data-vt-fav="' + p.id + '" aria-label="Remover">×</button></li>'; }).join('') + '</ul>' +
            '<div id="vt-act"><div class="field"><label for="vt-nome">Seu nome</label><input id="vt-nome" autocomplete="name"></div>' +
            '<div class="field"><label for="vt-tel">WhatsApp</label><input id="vt-tel" inputmode="tel" autocomplete="tel" placeholder="(31) 99999-0000"></div>' +
            '<button type="button" class="btn block" data-vt="send-sel">Enviar minha seleção</button></div></div></div>';
        modal._sel = items;
        modal.hidden = false; document.documentElement.classList.add('pp-lock');
    }
    function sendSelection() {
        var nome = $('#vt-nome').value.trim(), tel = $('#vt-tel').value, items = modal._sel;
        if (!nome || !W.validPhone(tel)) { W.toast('Preencha seu nome e um WhatsApp com DDD.'); return; }
        var total = items.reduce(function (a, p) { return a + (p.value || 0); }, 0);
        W.addEvent({ type: 'selecao', name: nome, title: 'Seleção com ' + items.length + ' ' + (items.length > 1 ? 'peças' : 'peça'), detail: W.maskPhone(tel) + ' · ' + items.map(function (p) { return p.name; }).join(', ').slice(0, 70), value: total, toast: 'Uma seleção de peças chegou no painel da loja.' });
        var msg = 'Olá, ' + W.firstName(nome) + '! Aqui é a equipe ' + B.name + '. Recebemos sua seleção:\n' + items.map(function (p) { return '• ' + p.name; }).join('\n') + '\n\n' + (S.replySelection || 'Vou conferir a disponibilidade e te mando fotos de cada peça. Quer passar na loja ou prefere receber em casa?');
        $('#vt-act').innerHTML = '<div class="vt-sent">' + icon('check') + '<b>Seleção enviada!</b><span>Mensagem automática que você receberia no WhatsApp:</span><div class="wa-preview">' + esc(msg) + '</div>' +
            '<button type="button" class="btn ghost" data-act="panel">Ver no painel da loja</button></div>';
        saved.fav = []; store(); renderSelbar();
        $$('.vt-card [data-vt-fav]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    }

    /* ======================================================================
       Reels de novidades (vídeos curtos)
       ====================================================================== */
    function renderReels() {
        $('#reels-root').innerHTML = '<div class="sec-head vt-head"><span class="eyebrow">' + esc(S.reelsEyebrow || 'Novidades em vídeo') + '</span><h2>' + esc(S.reelsTitle) + '</h2><p>' + esc(S.reelsSubtitle) + '</p></div>' +
            '<div class="vt-reels">' + S.reels.map(function (r, i) {
                return '<button type="button" class="vt-reel" data-vt-reel="' + i + '"><video src="' + vid(r.v) + '" poster="' + poster(r.v) + '" muted loop playsinline preload="metadata"></video>' +
                    '<span class="vt-reel-t"><b>' + esc(r.title) + '</b>' + (r.sub ? '<small>' + esc(r.sub) + '</small>' : '') + '</span></button>';
            }).join('') + '</div>';
        // Toca só os vídeos visíveis, para economizar dados no celular
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (es) {
                es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { var pr = v.play(); if (pr && pr.catch) { pr.catch(function () {}); } } else { v.pause(); } });
            }, { threshold: 0.5 });
            $$('.vt-reel video').forEach(function (v) { io.observe(v); });
        }
    }

    var story = document.createElement('div');
    story.className = 'vt-story'; story.hidden = true;
    story.setAttribute('role', 'dialog'); story.setAttribute('aria-modal', 'true'); story.setAttribute('aria-label', 'Vídeos de novidades');
    document.body.appendChild(story);
    var sIdx = 0, sRaf;
    function openStory(i) {
        sIdx = (i + S.reels.length) % S.reels.length;
        var r = S.reels[sIdx], p = r.product && prod(r.product);
        story.innerHTML = '<div class="vt-st">' +
            '<div class="vt-bars">' + S.reels.map(function (x, k) { return '<span><i style="width:' + (k < sIdx ? 100 : 0) + '%"></i></span>'; }).join('') + '</div>' +
            '<div class="vt-st-h"><span class="mark">' + esc(B.initials) + '</span><b>' + esc(B.name) + '</b><button type="button" data-vt="story-close" aria-label="Fechar">×</button></div>' +
            '<video src="' + vid(r.v) + '" poster="' + poster(r.v) + '" autoplay muted playsinline></video>' +
            '<button type="button" class="vt-st-prev" data-vt="story-prev" aria-label="Anterior"></button><button type="button" class="vt-st-next" data-vt="story-next" aria-label="Próximo"></button>' +
            '<div class="vt-st-f"><b>' + esc(r.title) + '</b>' + (r.sub ? '<small>' + esc(r.sub) + '</small>' : '') + (p ? '<button type="button" class="btn" data-vt-open="' + p.id + '">Ver ' + esc(p.name) + '</button>' : '') + '</div></div>';
        story.hidden = false; document.documentElement.classList.add('pp-lock');
        var v = $('video', story), bar = $$('.vt-bars i', story)[sIdx];
        cancelAnimationFrame(sRaf);
        (function tick() { if (v.duration) { bar.style.width = (v.currentTime / v.duration * 100) + '%'; } sRaf = requestAnimationFrame(tick); })();
        v.addEventListener('ended', function () { if (sIdx < S.reels.length - 1) { openStory(sIdx + 1); } else { closeStory(); } });
    }
    function closeStory() { cancelAnimationFrame(sRaf); story.hidden = true; story.innerHTML = ''; if (modal.hidden) { document.documentElement.classList.remove('pp-lock'); } }

    /* ---------- Eventos ---------- */
    document.addEventListener('click', function (e) {
        var t;
        if ((t = e.target.closest('[data-vt-col]'))) { col = t.getAttribute('data-vt-col'); return renderGrid(); }
        if ((t = e.target.closest('[data-vt-fav]'))) { toggleFav(t.getAttribute('data-vt-fav')); if (modal._sel && e.target.closest('.vt-sel')) { saved.fav.length ? openSelection() : closeProduct(); } return; }
        if ((t = e.target.closest('[data-vt-open]'))) { if (!story.hidden) { closeStory(); } return openProduct(t.getAttribute('data-vt-open')); }
        if ((t = e.target.closest('[data-vt-media]'))) { return showMedia(Number(t.getAttribute('data-vt-media'))); }
        if ((t = e.target.closest('[data-vt-opt]'))) { $$('[data-vt-opt]', modal).forEach(function (b) { b.setAttribute('aria-pressed', b === t); }); return; }
        if ((t = e.target.closest('[data-vt-intent]'))) { $$('[data-vt-intent]', modal).forEach(function (b) { b.setAttribute('aria-pressed', b === t); }); return; }
        if ((t = e.target.closest('[data-vt-reel]'))) { return openStory(Number(t.getAttribute('data-vt-reel'))); }
        var a = (t = e.target.closest('[data-vt]')) && t.getAttribute('data-vt');
        if (a === 'close') { modal._sel = null; return closeProduct(); }
        if (a === 'interest') { return interestForm(); }
        if (a === 'send-interest') { return sendInterest(); }
        if (a === 'share') {
            var url = location.href.split('#')[0] + '#p-' + current.id;
            if (navigator.share) { navigator.share({ title: current.name, url: url }).catch(function () {}); }
            else if (navigator.clipboard) { navigator.clipboard.writeText(url).then(function () { W.toast('Link da peça copiado. É só colar no WhatsApp.'); }); }
            return;
        }
        if (a === 'sel-open') { return openSelection(); }
        if (a === 'send-sel') { return sendSelection(); }
        if (a === 'story-close') { return closeStory(); }
        if (a === 'story-next') { return sIdx < S.reels.length - 1 ? openStory(sIdx + 1) : closeStory(); }
        if (a === 'story-prev') { return openStory(Math.max(0, sIdx - 1)); }
        if (e.target === modal) { modal._sel = null; closeProduct(); }
        if (e.target === story) { closeStory(); }
        if (e.target.closest('[data-act="panel"]') && !modal.hidden) { closeProduct(); }
    });
    document.addEventListener('input', function (e) { if (e.target.id === 'vt-tel') { e.target.value = W.maskPhone(e.target.value); } });
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') { return; }
        if (!story.hidden) { closeStory(); } else if (!modal.hidden) { closeProduct(); }
    });

    renderGrid(); renderReels(); renderSelbar();
    var m = location.hash.match(/^#p-(.+)$/);
    if (m && prod(m[1])) { setTimeout(function () { openProduct(m[1], false); }, 200); }
    else if (/^#(catalogo|novidades)$/.test(location.hash)) { setTimeout(function () { var el = $(location.hash); if (el) { el.scrollIntoView(); } }, 50); }
})();
