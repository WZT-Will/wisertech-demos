/* ==========================================================================
   Consultor WiserTech — chat de diagnóstico e proposta guiada
   Conversa com o DONO do negócio (não com o cliente final da empresa fictícia):
   entende o perfil e as dores, recomenda os módulos certos do nicho e monta
   uma proposta com plano em fases e ganho estimado, pronta para mandar à WiserTech.
   Lê window.PROPOSTA (proposta.js de cada nicho) e window.DEMO (config.js).
   ========================================================================== */
(function () {
    'use strict';

    var P = window.PROPOSTA, C = window.DEMO;
    if (!P || !C) { return; }

    var WT_WHATSAPP = '5531975095497';
    var KEY = 'wtproposta:' + C.slug;
    // Banco das propostas (Supabase). A chave publicável só permite INSERIR: ler exige login de admin.
    var SB_URL = 'https://zgbylsipfdcvtsuuyifr.supabase.co';
    var SB_KEY = 'sb_publishable_RRyItp_UNI-Uy-thp02ITA_na-mMF8r';

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function $(sel, root) { return (root || document).querySelector(sel); }
    function brl(n) { return Number(n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }); }
    function num(n) { return Number(n || 0).toLocaleString('pt-BR'); }
    function firstName(s) { return String(s || '').trim().split(/\s+/)[0] || ''; }
    function fill(t, a) {
        return String(t).replace(/\{(\w+)\}/g, function (m, k) {
            if (k === 'nome') { return firstName(a.nome); }
            if (k === 'empresa') { return a.empresa || P.seu; }
            return m;
        });
    }

    /* ---------- Roteiro: abertura + perguntas do nicho + prazo ---------- */
    var params = new URLSearchParams(location.search);
    var presetEmpresa = params.get('nome') ? params.get('nome').slice(0, 60) : '';

    var STEPS = [{ id: 'nome', type: 'text', ask: P.intro || 'Oi! Sou o consultor da WiserTech. Em uns 2 minutos eu entendo como funciona o seu negócio e monto uma proposta sob medida, com o que faz sentido construir primeiro.\n\nPara começar: qual é o seu nome?', placeholder: 'Seu nome', reply: presetEmpresa ? 'Prazer, {nome}! Vou montar a proposta para a {empresa}.' : '' }];
    if (!presetEmpresa) {
        STEPS.push({ id: 'empresa', type: 'text', ask: 'Prazer, {nome}! ' + P.askEmpresa, placeholder: P.placeholderEmpresa || 'Nome' });
    }
    STEPS = STEPS.concat(P.steps);
    STEPS.push({
        id: 'prazo', type: 'single', ask: 'Última pergunta: para quando você gostaria de ter isso funcionando?',
        options: [
            { v: 'ja', l: 'O quanto antes (este mês)' },
            { v: '60', l: 'Nos próximos 2 meses' },
            { v: 'planejando', l: 'Estou planejando para o semestre' },
            { v: 'pesquisando', l: 'Só pesquisando por enquanto' }
        ]
    });

    var st = load();
    function load() {
        try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.answers) { return s; } } catch (e) { /* vazio */ }
        return { i: 0, answers: {}, done: false };
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* modo privado */ } }
    if (presetEmpresa) { st.answers.empresa = presetEmpresa; }

    /* ---------- Interface ---------- */
    var root = document.createElement('div');
    root.innerHTML =
        '<div class="pp-bg" hidden data-pp="close"></div>' +
        '<section class="pp" id="pp" hidden role="dialog" aria-modal="true" aria-label="Consultor WiserTech: monte sua proposta">' +
        '<div class="pp-h"><img src="/_shared/wisertech-simbolo.svg" alt="" class="pp-logo"><div><b>Consultor WiserTech</b><small>Diagnóstico e proposta para ' + esc(P.publico) + '</small></div>' +
        '<button type="button" class="pp-x" data-pp="restart" title="Começar de novo">Recomeçar</button>' +
        '<button type="button" class="pp-x close" data-pp="close" aria-label="Fechar">×</button></div>' +
        '<div class="pp-prog"><span id="pp-bar"></span></div>' +
        '<div class="pp-b" id="pp-b" aria-live="polite"></div>' +
        '<div class="pp-q" id="pp-q"></div>' +
        '<form class="pp-f" id="pp-f" hidden><input id="pp-in" autocomplete="off" aria-label="Sua resposta"><button class="pp-send" type="submit">Enviar</button></form>' +
        '</section>' +
        '<div class="pp-nudge" id="pp-nudge" hidden><button type="button" class="pp-nudge-x" data-pp="nudge-x" aria-label="Dispensar">×</button>' +
        '<b>Você tem ' + esc(P.umNegocio) + '?</b><span>Responda algumas perguntas rápidas e receba uma proposta do que a WiserTech construiria para você.</span>' +
        '<button type="button" class="pp-nudge-go" data-pp="open">Montar minha proposta</button></div>';
    document.body.appendChild(root);

    // Botão na barra de demonstração, antes do "Painel do dono"
    var bar = $('.demobar'), panelBtn = bar && bar.querySelector('[data-act="panel"]');
    if (bar) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'pp-open'; b.setAttribute('data-pp', 'open');
        b.innerHTML = '<span class="hide-xs">Montar </span>proposta';
        b.title = 'Responda algumas perguntas e receba uma proposta para o seu negócio';
        bar.insertBefore(b, panelBtn || null);
    }

    var box = $('#pp'), body = $('#pp-b'), quick = $('#pp-q'), form = $('#pp-f'), input = $('#pp-in');
    var busy = false;

    function open() {
        $('#pp-nudge').hidden = true;
        box.hidden = false; $('.pp-bg').hidden = false;
        document.documentElement.classList.add('pp-lock');
        if (!body.innerHTML) { replay(); }
        setTimeout(function () { if (!form.hidden) { input.focus(); } }, 60);
    }
    function close() {
        box.hidden = true; $('.pp-bg').hidden = true;
        document.documentElement.classList.remove('pp-lock');
    }

    function scroll() { body.scrollTop = body.scrollHeight; }
    function addMsg(html, who) {
        var m = document.createElement('div');
        m.className = 'pp-m ' + who;
        m.innerHTML = html;
        body.appendChild(m); scroll();
        return m;
    }
    function bot(text, cb, instant) {
        if (instant) { addMsg(esc(text), 'bot'); if (cb) { cb(); } return; }
        busy = true;
        var t = addMsg('<span class="dots"><i></i><i></i><i></i></span>', 'bot typing');
        quick.innerHTML = ''; form.hidden = true;
        setTimeout(function () {
            t.remove(); addMsg(esc(text), 'bot'); busy = false;
            if (cb) { cb(); }
        }, 500 + Math.min(1100, text.length * 7));
    }
    function progress() {
        var n = STEPS.length, i = st.done ? n : Math.min(st.i, n);
        $('#pp-bar').style.width = Math.round(i / n * 100) + '%';
    }

    /* Monta a conversa a partir do estado salvo (ao reabrir ou recarregar) */
    function replay() {
        body.innerHTML = '';
        for (var k = 0; k < st.i && k < STEPS.length; k++) {
            addMsg(esc(fill(STEPS[k].ask, st.answers)), 'bot');
            var a = answerLabel(STEPS[k]);
            if (a) { addMsg(esc(a), 'me'); }
        }
        if (st.done) { renderProposal(true); } else { ask(true); }
        progress();
    }

    function answerLabel(s) {
        var v = st.answers[s.id];
        if (v == null) { return ''; }
        if (s.type === 'text') { return v; }
        var labels = (Array.isArray(v) ? v : [v]).map(function (x) {
            var o = s.options.filter(function (op) { return op.v === x; })[0];
            return o ? o.l : x;
        });
        return labels.join(' · ');
    }

    function ask(instant) {
        var s = STEPS[st.i];
        if (!s) { return finish(instant); }
        progress();
        bot(fill(s.ask, st.answers), function () { showInput(s); }, instant);
    }

    function showInput(s) {
        quick.innerHTML = ''; form.hidden = true;
        if (s.type === 'text') {
            form.hidden = false; input.value = ''; input.placeholder = s.placeholder || 'Digite aqui…';
            input.focus();
        } else {
            quick.innerHTML = (s.type === 'multi' ? '<div class="pp-hint">Pode marcar mais de uma.</div>' : '') +
                s.options.map(function (o) { return '<button type="button" class="pp-chip" data-opt="' + esc(o.v) + '" aria-pressed="false">' + esc(o.l) + '</button>'; }).join('') +
                (s.type === 'multi' ? '<button type="button" class="pp-go" data-pp="multi-ok" disabled>Continuar</button>' : '');
        }
        scroll();
    }

    function answer(v) {
        var s = STEPS[st.i];
        st.answers[s.id] = v;
        addMsg(esc(answerLabel(s)), 'me');
        quick.innerHTML = ''; form.hidden = true;
        st.i++; save();
        var r = s.reply && (typeof s.reply === 'function' ? s.reply(v, st.answers) : s.reply);
        if (r) { bot(fill(r, st.answers), function () { ask(); }); } else { ask(); }
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (!v || busy) { return; }
        answer(v.slice(0, 60));
    });

    document.addEventListener('click', function (e) {
        var t;
        if (e.target.closest('[data-pp="open"]')) { return open(); }
        if (e.target.closest('[data-pp="close"]')) { return close(); }
        if (e.target.closest('[data-pp="nudge-x"]')) { $('#pp-nudge').hidden = true; sessionStorage.setItem(KEY + ':nudge', '1'); return; }
        if (e.target.closest('[data-pp="restart"]')) {
            st = { i: 0, answers: presetEmpresa ? { empresa: presetEmpresa } : {}, done: false }; save();
            body.innerHTML = ''; replay(); return;
        }
        if (busy || !box.contains(e.target)) { return; }
        var s = STEPS[st.i];
        if ((t = e.target.closest('[data-opt]')) && s) {
            if (s.type === 'single') { return answer(t.getAttribute('data-opt')); }
            t.setAttribute('aria-pressed', t.getAttribute('aria-pressed') !== 'true');
            var sel = quick.querySelectorAll('[data-opt][aria-pressed="true"]');
            $('[data-pp="multi-ok"]', quick).disabled = !sel.length;
            return;
        }
        if (e.target.closest('[data-pp="multi-ok"]') && s) {
            var vals = Array.prototype.map.call(quick.querySelectorAll('[data-opt][aria-pressed="true"]'), function (c) { return c.getAttribute('data-opt'); });
            if (vals.length) { answer(vals); }
            return;
        }
        if ((t = e.target.closest('[data-pp-demo]'))) { return goDemo(t.getAttribute('data-pp-demo')); }
        if (e.target.closest('[data-pp="copy"]')) { return copyProposal(t = e.target.closest('[data-pp="copy"]')); }
        if (e.target.closest('[data-pp="print"]')) { return printProposal(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) { close(); } });

    /* Leva da proposta para a funcionalidade rodando na demo */
    function goDemo(where) {
        close();
        if (where === 'chat' || where === 'panel') {
            var btn = document.querySelector(where === 'chat' ? '.chat-fab' : '.demobar [data-act="panel"]');
            if (btn) { btn.click(); }
            return;
        }
        var el = document.querySelector(where);
        if (el) { el.scrollIntoView({ behavior: 'smooth' }); }
    }

    /* ======================================================================
       Montagem da proposta
       ====================================================================== */
    function build() {
        var a = st.answers, mods = {}, pains = [], perfil = [];
        (P.base || []).forEach(function (k) { mods[k] = 'base'; });
        var volume = P.defaults.volume, ticket = P.defaults.ticket, lost = P.defaults.lost;

        P.steps.forEach(function (s) {
            var v = a[s.id];
            if (v == null) { return; }
            if (s.perfil) { perfil.push([s.perfil, answerLabel(s)]); }
            (Array.isArray(v) ? v : [v]).forEach(function (x) {
                var o = s.options && s.options.filter(function (op) { return op.v === x; })[0];
                if (!o) { return; }
                if (o.pain) { pains.push(o.pain); }
                (o.mods || []).forEach(function (m) { if (!mods[m]) { mods[m] = 'dor'; } });
                if (o.n != null && s.role === 'volume') { volume = o.n; }
                if (o.n != null && s.role === 'ticket') { ticket = o.n; }
                if (o.n != null && s.role === 'lost') { lost = o.n; }
            });
        });

        var keys = Object.keys(P.modules).filter(function (k) { return mods[k]; });
        if (keys.length < 4) {   // garante uma proposta com corpo mesmo com poucas dores marcadas
            (P.fallback || []).forEach(function (k) { if (keys.length < 4 && !mods[k]) { mods[k] = 'sugerido'; keys.push(k); } });
        }
        // Ordem do catálogo do nicho; fase 1 = essenciais (prioridade 1) e o que resolve a dor marcada primeiro
        keys = Object.keys(P.modules).filter(function (k) { return mods[k]; });
        var fase1 = keys.filter(function (k) { return P.modules[k].fase === 1; });
        var fase2 = keys.filter(function (k) { return P.modules[k].fase !== 1; });

        var n = keys.length;
        var pacote = n <= 4 ? ['Essencial', 'o básico bem feito para parar de perder clientes'] : n <= 6 ? ['Profissional', 'atendimento automatizado e gestão no mesmo lugar'] : ['Completo', 'operação digital de ponta a ponta'];
        var sem1 = 2 + Math.round(fase1.length * 0.75), sem2 = fase2.length ? 2 + Math.round(fase2.length * 0.75) : 0;

        // Ganho estimado (conservador): recupera 60% do que hoje se perde e economiza metade do tempo de atendimento
        var recuperados = Math.max(1, Math.round(volume * lost * 0.6 * P.defaults.conversion));
        var ganhoMes = recuperados * ticket;
        var horas = Math.round(volume * P.defaults.minutes * 0.5 / 60);

        return { a: a, keys: keys, mods: mods, fase1: fase1, fase2: fase2, pains: pains, perfil: perfil, pacote: pacote, sem1: sem1, sem2: sem2, volume: volume, ticket: ticket, lost: lost, recuperados: recuperados, ganhoMes: ganhoMes, horas: horas };
    }

    function finish(instant) {
        progress();
        var prazo = st.answers.prazo;
        var pre = prazo === 'pesquisando'
            ? 'Perfeito, {nome}. Mesmo pesquisando, vale ter o mapa na mão. Montei sua proposta:'
            : 'Obrigado, {nome}! Cruzei suas respostas com o que funciona melhor para ' + P.publico + '. Aqui está a proposta para {empresa}:';
        bot(fill(pre, st.answers), function () {
            st.done = true; save();
            renderProposal(instant);
        }, instant);
    }

    function modHtml(k, r) {
        var m = P.modules[k];
        var why = r.mods[k] === 'base' ? 'Base de tudo' : r.mods[k] === 'sugerido' ? 'Recomendado para o seu perfil' : 'Resolve uma dor que você marcou';
        return '<li><div class="pp-mod-t"><b>' + esc(m.name) + '</b><span class="pp-tag ' + r.mods[k] + '">' + why + '</span></div>' +
            '<p>' + esc(m.desc) + '</p>' +
            (m.demo ? '<button type="button" class="pp-link" data-pp-demo="' + esc(m.demo) + '">Ver funcionando nesta demo →</button>' : '') + '</li>';
    }

    function renderProposal(instant) {
        var r = build(), a = r.a;
        var dataHoje = new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
        var html = '<div class="pp-doc" id="pp-doc">' +
            '<div class="pp-doc-h"><span class="k">Proposta guiada · ' + esc(C.niche) + '</span><h3>' + esc(a.empresa || P.seu) + '</h3><small>Preparada para ' + esc(a.nome) + ' em ' + dataHoje + '</small></div>' +

            (r.perfil.length ? '<h4>1. Seu cenário hoje</h4><ul class="pp-kv">' + r.perfil.map(function (p) { return '<li><span>' + esc(p[0]) + '</span><b>' + esc(p[1]) + '</b></li>'; }).join('') + '</ul>' : '') +

            '<h4>2. O que está custando dinheiro</h4>' +
            (r.pains.length ? '<ul class="pp-pains">' + r.pains.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '<p class="pp-note">Você não marcou dores graves, ótimo sinal. O foco aqui é crescer com o que já funciona.</p>') +

            '<h4>3. Solução recomendada · pacote ' + r.pacote[0] + '</h4><p class="pp-note">' + esc(r.pacote[1].charAt(0).toUpperCase() + r.pacote[1].slice(1)) + '.</p>' +
            '<div class="pp-fase"><div class="pp-fase-h"><b>Fase 1</b><span>' + r.sem1 + ' semanas · resolve o urgente</span></div><ul class="pp-mods">' + r.fase1.map(function (k) { return modHtml(k, r); }).join('') + '</ul></div>' +
            (r.fase2.length ? '<div class="pp-fase"><div class="pp-fase-h"><b>Fase 2</b><span>+' + r.sem2 + ' semanas · escala e gestão</span></div><ul class="pp-mods">' + r.fase2.map(function (k) { return modHtml(k, r); }).join('') + '</ul></div>' : '') +

            '<h4>4. Retorno estimado</h4>' +
            '<div class="pp-roi"><div><strong>' + brl(r.ganhoMes) + '</strong><span>por mês em novos negócios</span></div><div><strong>' + num(r.horas) + ' h</strong><span>de atendimento poupadas por mês</span></div><div><strong>' + brl(r.ganhoMes * 12) + '</strong><span>em 12 meses</span></div></div>' +
            '<p class="pp-note">Conta conservadora: ' + num(r.volume) + ' ' + P.unidadeVolume + ' por mês, ' + Math.round(r.lost * 100) + '% hoje sem retorno, recuperamos só 60% deles com ' + Math.round(P.defaults.conversion * 100) + '% de conversão e ' + P.labelTicket + ' de ' + brl(r.ticket) + '. São cerca de ' + r.recuperados + ' ' + P.unidadeGanho + ' a mais por mês.</p>' +

            '<h4>5. Próximos passos</h4><ol class="pp-steps">' +
            '<li><b>Conversa de 30 minutos</b> para validar esta proposta e ajustar ao seu dia a dia.</li>' +
            '<li><b>Proposta comercial fechada</b> com investimento, prazo e o que está incluso, em até 48h.</li>' +
            '<li><b>Fase 1 no ar em ' + r.sem1 + ' semanas</b>, com a sua marca, seus serviços e seu WhatsApp.</li></ol>' +
            '</div>' +
            leadHtml() +
            '<div class="pp-actions">' +
            '<a class="pp-cta wa" href="' + waLink(waText(r)) + '" target="_blank" rel="noopener">' + (st.sentContact ? 'Falar agora no WhatsApp' : 'Prefiro chamar no WhatsApp') + '</a>' +
            '<button type="button" class="pp-sec" data-pp="copy">Copiar resumo</button>' +
            '<button type="button" class="pp-sec" data-pp="print">Salvar em PDF</button>' +
            '</div>';
        var m = addMsg(html, 'bot card');
        quick.innerHTML = '<button type="button" class="pp-chip" data-pp="restart">Refazer com outras respostas</button>';
        if (!instant) { setTimeout(function () { body.scrollTop = m.offsetTop - 12; }, 30); }
        progress();
        recordAnon(r);
    }

    /* ---------- Registro no banco ---------- */
    function uuid() {
        if (window.crypto && crypto.randomUUID) { return crypto.randomUUID(); }
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) { var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
    }
    function payload(r, tipo, extra) {
        var resp = {};
        P.steps.concat(STEPS.filter(function (x) { return x.id === 'prazo'; })).forEach(function (s) {
            if (st.answers[s.id] != null) { resp[s.id] = { pergunta: s.perfil || s.ask, resposta: answerLabel(s) }; }
        });
        var pz = STEPS.filter(function (x) { return x.id === 'prazo'; })[0];
        var row = {
            sessao: st.sessao, tipo: tipo, nicho: String(C.slug).slice(0, 40),
            segmento: (params.get('segmento') || C.segment || '').slice(0, 40) || null,
            pacote: r.pacote[0], prazo: answerLabel(pz).slice(0, 60), ganho_mes: r.ganhoMes,
            respostas: resp,
            modulos: r.keys.map(function (k) { return { id: k, nome: P.modules[k].name, fase: P.modules[k].fase === 1 ? 1 : 2, motivo: r.mods[k] }; }),
            dores: r.pains,
            origem: (location.host + location.pathname).slice(0, 300)
        };
        for (var k in extra) { row[k] = extra[k]; }
        return row;
    }
    function record(row) {
        if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]gravar=1/.test(location.search)) { return Promise.resolve(); }   // testes locais não poluem o banco
        return fetch(SB_URL + '/rest/v1/propostas', {
            method: 'POST',
            headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
            body: JSON.stringify(row)
        }).then(function (res) { if (!res.ok) { throw new Error('HTTP ' + res.status); } });
    }
    function recordAnon(r) {
        if (st.savedAnon) { return; }
        if (!st.sessao) { st.sessao = uuid(); }
        st.savedAnon = true; save();
        record(payload(r, 'anonima', {})).catch(function () { st.savedAnon = false; save(); });
    }
    function leadHtml() {
        if (st.sentContact) {
            return '<div class="pp-lead ok" id="pp-lead"><b>Proposta enviada para a WiserTech.</b><span>Vamos te chamar no WhatsApp em até 1 dia útil para marcar a conversa.</span></div>';
        }
        return '<form class="pp-lead" id="pp-lead" novalidate>' +
            '<b>Quer conversar sobre esta proposta?</b><span>Deixe seu WhatsApp e a WiserTech entra em contato com você.</span>' +
            '<input id="pp-wa" type="tel" inputmode="tel" autocomplete="tel" placeholder="(31) 99999-9999" maxlength="16" aria-label="Seu WhatsApp">' +
            '<label class="pp-consent"><input type="checkbox" id="pp-ok"> Autorizo a WiserTech a guardar esta proposta e meu contato para falar comigo sobre ela. Posso pedir a exclusão a qualquer momento.</label>' +
            '<button type="submit" class="pp-cta">Enviar proposta à WiserTech</button><small class="pp-err" id="pp-err" hidden></small></form>';
    }
    function maskTel(v) {
        var d = v.replace(/\D/g, '').slice(0, 11);
        if (d.length <= 2) { return d.length ? '(' + d : ''; }
        if (d.length <= 6) { return '(' + d.slice(0, 2) + ') ' + d.slice(2); }
        if (d.length <= 10) { return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6); }
        return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
    }
    document.addEventListener('input', function (e) { if (e.target.id === 'pp-wa') { e.target.value = maskTel(e.target.value); } });
    document.addEventListener('submit', function (e) {
        if (e.target.id !== 'pp-lead') { return; }
        e.preventDefault();
        var f = e.target, err = $('#pp-err', f), tel = $('#pp-wa', f).value.replace(/\D/g, ''), btn = $('button', f);
        var fail = function (m) { err.textContent = m; err.hidden = false; };
        if (tel.length < 10) { return fail('Informe um WhatsApp com DDD.'); }
        if (!$('#pp-ok', f).checked) { return fail('Marque a autorização para podermos guardar e responder.'); }
        err.hidden = true; btn.disabled = true; btn.textContent = 'Enviando…';
        if (!st.sessao) { st.sessao = uuid(); }
        record(payload(build(), 'contato', {
            nome: String(st.answers.nome || '').slice(0, 80), empresa: String(st.answers.empresa || '').slice(0, 120) || null,
            whatsapp: tel, consentimento: true
        })).then(function () {
            st.sentContact = true; save();
            f.outerHTML = leadHtml();
        }).catch(function () {
            btn.disabled = false; btn.textContent = 'Enviar proposta à WiserTech';
            fail('Não consegui enviar agora. Tente de novo ou use o botão do WhatsApp abaixo.');
        });
    });

    function waLink(text) { return 'https://wa.me/' + WT_WHATSAPP + '?text=' + encodeURIComponent(text); }
    function waText(r) {
        var a = r.a;
        var lines = [
            'Olá, WiserTech! Montei uma proposta na demonstração de ' + C.niche + '.',
            '',
            '*' + (a.empresa || P.seu) + '* · ' + a.nome
        ];
        r.perfil.forEach(function (p) { lines.push('• ' + p[0] + ': ' + p[1]); });
        if (r.pains.length) { lines.push('', '*Dores:*'); r.pains.forEach(function (p) { lines.push('• ' + p); }); }
        lines.push('', '*Pacote ' + r.pacote[0] + '*');
        lines.push('Fase 1 (' + r.sem1 + ' sem.): ' + r.fase1.map(function (k) { return P.modules[k].name; }).join(', '));
        if (r.fase2.length) { lines.push('Fase 2 (+' + r.sem2 + ' sem.): ' + r.fase2.map(function (k) { return P.modules[k].name; }).join(', ')); }
        lines.push('', 'Retorno estimado: ' + brl(r.ganhoMes) + '/mês · ' + r.horas + ' h poupadas/mês');
        var pz = STEPS.filter(function (s) { return s.id === 'prazo'; })[0];
        lines.push('Prazo desejado: ' + answerLabel(pz), '', 'Quero agendar a conversa de 30 minutos.');
        return lines.join('\n');
    }

    function copyProposal(btn) {
        var text = waText(build()).replace(/\*/g, '');
        var done = function () { btn.textContent = 'Copiado!'; setTimeout(function () { btn.textContent = 'Copiar resumo'; }, 1800); };
        if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); }); } else { fallbackCopy(text); done(); }
    }
    function fallbackCopy(text) {
        var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); } catch (e) { /* sem suporte */ }
        t.remove();
    }

    function printProposal() {
        var doc = $('#pp-doc');
        if (!doc) { return; }
        var w = window.open('', '_blank');
        if (!w) { return; }
        var css = Array.prototype.map.call(document.querySelectorAll('link[rel="stylesheet"]'), function (l) { return '<link rel="stylesheet" href="' + l.href + '">'; }).join('');
        w.document.write('<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Proposta WiserTech · ' + esc(st.answers.empresa || C.niche) + '</title>' + css +
            '</head><body class="pp-print"><header class="pp-print-h"><img src="' + location.origin + '/_shared/wisertech-simbolo.svg" alt=""><b>Wiser<span>Tech</span></b><small>wisertech.com.br · WhatsApp (31) 97509-5497</small></header>' +
            doc.outerHTML.replace(/<button[^>]*data-pp-demo[^>]*>.*?<\/button>/g, '') +
            '<footer class="pp-print-f">Proposta preliminar gerada a partir das respostas no diagnóstico. Valores de retorno são estimativas; investimento definido após a conversa de alinhamento.</footer>' +
            '<script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>');
        w.document.close();
    }

    /* ---------- Convite discreto depois de explorar a demo ---------- */
    if (params.get('proposta') === '1') { setTimeout(open, 400); }
    else if (!sessionStorage.getItem(KEY + ':nudge') && !st.done) {
        setTimeout(function () { if (box.hidden) { $('#pp-nudge').hidden = false; } }, 20000);
    }
})();
