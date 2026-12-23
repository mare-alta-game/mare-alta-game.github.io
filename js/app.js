/* ============================================================
   MARÉ ALTA — interações do site
   Sem dependências de rede. Lê tudo de window.MARE_CONFIG.
   Funciona em português (index.html) e inglês (en/index.html):
   o idioma vem de <html lang="...">.
   ============================================================ */
(function () {
  'use strict';

  /* deixa o CSS de animação (.js .reveal) ligado só quando há JS */
  document.documentElement.classList.add('js');

  /* efeitos ligados por padrão; quem desliga a escolha fica salva (ou vem de ?fx=off) */
  var FX_OFF_KEY = 'marealta-fx-off';
  (function () {
    var off = false;
    try { off = window.localStorage.getItem(FX_OFF_KEY) === '1'; } catch (e) {}
    var m = /[?&]fx=(off|on)(?:&|$)/.exec(window.location.search || '');
    if (m) {
      off = m[1] === 'off';
      try {
        if (off) window.localStorage.setItem(FX_OFF_KEY, '1');
        else window.localStorage.removeItem(FX_OFF_KEY);
      } catch (e) {}
    }
    if (off) document.documentElement.classList.add('fx-off');
  })();

  var cfg = window.MARE_CONFIG || {};
  var EN = /^en/i.test(document.documentElement.lang || '');
  var LOCALE = EN ? 'en-US' : 'pt-BR';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var toastTimer = null;
  var sendingNews = false;

  /* ---------- textos da interface ---------- */
  var STR = {
    pt: {
      supportersOne: '{n} apoiador',
      supportersMany: '{n} apoiadores',
      supporterLabelOne: 'apoiador',
      supporterLabelMany: 'apoiadores',
      toTop: 'Voltar ao topo',
      wipeLoading: 'Abrindo a demo…',
      fxOn: 'Ativar animações',
      fxOff: 'Desligar animações',
      fxOnTitle: 'Ligar os efeitos e animações do site.',
      fxOffTitle: 'Desligar os efeitos e animações do site (modo sem movimento).',
      campNone: 'Ainda sem apoios',
      campDone: 'Meta de referência atingida',
      campActive: 'Apoio em andamento',
      autorFallback: 'Projeto independente',
      pixKey: 'Chave Pix: ',
      pixActive: 'Pix ativo · recebimento direto, sem taxa de plataforma',
      pixSoon: 'Pix em breve',
      pixSoonLong: 'Pagamento via Pix em breve. Enquanto isso, fale com o projeto.',
      pixSoonToast: 'O Pix ainda está sendo configurado. Enquanto isso, veja os outros canais ou fale com o projeto.',
      pixKeySoonToast: 'Pix ainda não configurado para este projeto.',
      pixBuildFail: 'Não foi possível gerar o Pix: {msg}',
      pixErrGeneric: 'erro',
      pixTitleFree: 'Apoiar via Pix',
      pixTitleAmount: 'Apoiar com {v}',
      pixAmountFree: 'Valor livre',
      qrAria: 'QR Code Pix para apoio',
      qrUnavailable: 'QR Code indisponível. Use o código Copia e Cola abaixo.',
      qrError: 'Não foi possível gerar o QR Code. Use o código Copia e Cola abaixo.',
      copyCodeOk: 'Código Pix copiado! Abra o banco e escolha Pix Copia e Cola.',
      copyCodeFail: 'Selecione o código abaixo e copie manualmente.',
      copyKeyOk: 'Chave Pix copiada!',
      copyKeyFail: 'Não foi possível copiar. Selecione a chave manualmente.',
      copyKeyFail2: 'Não foi possível copiar a chave.',
      tierFlag: 'Mais popular',
      tierPay: 'Apoiar com Pix',
      tierOther: 'ou apoiar em outro canal',
      supportersEmpty: 'Ainda não há apoiadores registrados. Quando alguém apoiar, o nome aparece aqui.',
      statusLive: 'No ar',
      statusSoon: 'Em breve',
      soonCardToast: 'Este canal ainda está em preparação. Enquanto isso, acompanhe as novidades por aqui.',
      soonGenericToast: 'Ainda não publicado. Em breve!',
      waHello: 'Olá! Quero apoiar o MARÉ ALTA.',
      newsInvalid: 'Digite um e-mail válido para receber as novidades.',
      newsSending: 'Enviando...',
      newsOk: 'Pronto! Você vai receber as novidades do projeto por e-mail.',
      newsOkToast: 'Pronto! E-mail cadastrado.',
      newsFail: 'Não foi possível cadastrar agora. Tente de novo ou envie um e-mail para o contato.',
      newsMailSubject: 'Quero receber novidades do MARÉ ALTA',
      newsMailBody: 'Oi! Quero receber novidades do MARÉ ALTA por e-mail.\n\nMeu e-mail: {email}\n\n(Enviado pelo site)',
      newsMailOpened: 'Abrimos seu aplicativo de e-mail com a mensagem pronta. Envie para confirmar.',
      newsUnavailable: 'O cadastro de novidades ainda está sendo preparado. Por enquanto, acompanhe as atualizações por aqui — e jogue a demo quando quiser.',
      shareText: 'Conheça MARÉ ALTA: um jogo de ação em mundo aberto em Imbituba (SC), feito em WebGL2 para rodar no navegador e no celular. A demo já está disponível para jogar de graça. {url}',
      shareXText: 'Conheça MARÉ ALTA: mundo aberto em Imbituba (SC) feito em WebGL2 para rodar no navegador e no celular. A demo já está disponível para jogar de graça.',
      copyLinkOk: 'Link copiado!',
      copyLinkFail: 'Não foi possível copiar o link.',
      copyPitchOk: 'Texto de divulgação copiado!',
      copyPitchFail: 'Não foi possível copiar o texto.'
    },
    en: {
      supportersOne: '{n} supporter',
      supportersMany: '{n} supporters',
      supporterLabelOne: 'supporter',
      supporterLabelMany: 'supporters',
      toTop: 'Back to top',
      wipeLoading: 'Opening the demo…',
      fxOn: 'Turn on animations',
      fxOff: 'Turn off animations',
      fxOnTitle: 'Turn site effects and animations back on.',
      fxOffTitle: 'Turn off site effects and animations (reduced-motion mode).',
      campNone: 'No support yet',
      campDone: 'Reference goal reached',
      campActive: 'Support in progress',
      autorFallback: 'Independent project',
      pixKey: 'Pix key: ',
      pixActive: 'Pix active · direct transfer, no platform fee',
      pixSoon: 'Pix coming soon',
      pixSoonLong: 'Pix payment coming soon. In the meantime, contact the project.',
      pixSoonToast: 'Pix is still being set up. In the meantime, check the other channels or contact the project.',
      pixKeySoonToast: 'Pix is not configured for this project yet.',
      pixBuildFail: 'Could not generate the Pix code: {msg}',
      pixErrGeneric: 'error',
      pixTitleFree: 'Support via Pix',
      pixTitleAmount: 'Support with {v}',
      pixAmountFree: 'Any amount',
      qrAria: 'Pix QR Code for support',
      qrUnavailable: 'QR Code unavailable. Use the copy-and-paste code below.',
      qrError: 'Could not generate the QR Code. Use the copy-and-paste code below.',
      copyCodeOk: 'Pix code copied! Open your bank app and choose Pix Copia e Cola (copy and paste).',
      copyCodeFail: 'Select the code below and copy it manually.',
      copyKeyOk: 'Pix key copied!',
      copyKeyFail: 'Could not copy. Select the key manually.',
      copyKeyFail2: 'Could not copy the key.',
      tierFlag: 'Most popular',
      tierPay: 'Support via Pix',
      tierOther: 'or support through another channel',
      supportersEmpty: 'No supporters listed yet. Once someone supports the project, their name appears here.',
      statusLive: 'Live',
      statusSoon: 'Coming soon',
      soonCardToast: 'This channel is still being prepared. In the meantime, follow the updates here.',
      soonGenericToast: 'Not published yet. Coming soon!',
      waHello: 'Hi! I would like to support MARÉ ALTA.',
      newsInvalid: 'Enter a valid email to receive updates.',
      newsSending: 'Sending...',
      newsOk: 'Done! You will receive project updates by email.',
      newsOkToast: 'Done! Email registered.',
      newsFail: 'Could not register right now. Try again or send an email to the contact address.',
      newsMailSubject: 'I want to receive MARÉ ALTA updates',
      newsMailBody: 'Hi! I would like to receive MARÉ ALTA updates by email.\n\nMy email: {email}\n\n(Sent from the site)',
      newsMailOpened: 'We opened your email app with the message ready. Send it to confirm.',
      newsUnavailable: 'The updates signup is still being prepared. For now, follow the updates here — and play the demo whenever you like.',
      shareText: 'Check out MARÉ ALTA: an open-world action game set in Imbituba, Brazil, built in WebGL2 to run in the browser and on phones. The demo is free to play now. {url}',
      shareXText: 'Check out MARÉ ALTA: an open-world action game set in Imbituba, Brazil, built in WebGL2 to run in the browser and on phones. The demo is free to play now.',
      copyLinkOk: 'Link copied!',
      copyLinkFail: 'Could not copy the link.',
      copyPitchOk: 'Share text copied!',
      copyPitchFail: 'Could not copy the text.'
    }
  };

  function t(key, vars) {
    var s = STR[EN ? 'en' : 'pt'][key];
    if (s == null) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
      });
    }
    return s;
  }

  /* lê uma chave do config; em inglês usa cfg.en.<chave> quando existir */
  function loc(key) {
    if (EN && cfg.en && cfg.en[key] != null) return cfg.en[key];
    return cfg[key];
  }

  /* ---------- utilidades ---------- */
  function fmtBRL(v, cents) {
    var n = Number(v) || 0;
    try {
      return new Intl.NumberFormat(LOCALE, {
        style: 'currency', currency: 'BRL',
        minimumFractionDigits: cents ? 2 : 0,
        maximumFractionDigits: cents ? 2 : 0
      }).format(n);
    } catch (e) {
      return 'R$ ' + n.toFixed(cents ? 2 : 0).replace('.', EN ? '.' : ',');
    }
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function systemReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* só o modo sem animações escolhido pela pessoa (html.fx-off) desliga os efeitos */
  function prefersReduced() {
    return document.documentElement.classList.contains('fx-off');
  }

  function finePointer() {
    return !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  }

  /* conta de 0 até `to`; com movimento reduzido (ou valor zero) vai direto */
  function animateCount(el, to, fmt, dur) {
    if (!el) return;
    if (prefersReduced() || !(to > 0)) { el.textContent = fmt(to); return; }
    var total = dur || 800;
    var start = null;
    el.textContent = fmt(0);
    function step(ts) {
      if (start === null) start = ts;
      var t = Math.min(1, (ts - start) / total);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(to * eased);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = fmt(to);
    }
    requestAnimationFrame(step);
  }

  function fmtPct(pctReal) {
    var txt = (pctReal > 0 && pctReal < 1) ? pctReal.toFixed(1) : String(Math.round(pctReal));
    if (!EN) txt = txt.replace('.', ',');
    return txt + '%';
  }

  function toast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return legacyCopy(text); });
    }
    return Promise.resolve(legacyCopy(text));
  }

  function legacyCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.setAttribute('aria-hidden', 'true');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function openDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
      dlg.classList.add('fallback-open');
    }
  }

  function closeDialog(dlg) {
    if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  /* ---------- progresso do apoio ---------- */
  function initCampaign() {
    var meta = Number(cfg.meta) || 1;
    var arrecadado = Number(cfg.arrecadado) || 0;
    var pctReal = (arrecadado / meta) * 100;
    var pct = Math.max(0, Math.min(100, pctReal));

    var set = function (sel, text) { var el = $(sel); if (el) el.textContent = text; };
    set('#goal', fmtBRL(meta));
    var nSupporters = Number(cfg.apoiadores) || 0;
    var supEl = $('#supporters');
    var pctEl = $('#percent');
    var bar = $('#progressFill');
    set('#supportersLabel', nSupporters === 1 ? t('supporterLabelOne') : t('supporterLabelMany'));
    set('#budgetTotal', fmtBRL(meta, true));
    set('#updatedAt', (EN && cfg.atualizadoEmEn) ? cfg.atualizadoEmEn : (cfg.atualizadoEm || '—'));
    if (prefersReduced()) {
      if (supEl) supEl.textContent = String(nSupporters);
      if (pctEl) pctEl.textContent = fmtPct(pctReal);
      if (bar) bar.style.width = pct.toFixed(1) + '%';
    } else {
      animateCount(supEl, nSupporters, function (n) { return String(Math.round(n)); }, 700);
      animateCount(pctEl, pctReal, function (v) { return fmtPct(v); }, 700);
      if (bar) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { bar.style.width = pct.toFixed(1) + '%'; });
        });
      }
    }
    var prog = $('#campaignProgress');
    if (prog) prog.setAttribute('aria-valuenow', String(Math.round(pct)));
    var status = $('#campaignStatus');
    if (status) {
      if (arrecadado <= 0) status.textContent = t('campNone');
      else if (pctReal >= 100) status.textContent = t('campDone');
      else status.textContent = t('campActive');
    }
    var year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* ---------- autor ---------- */
  function initAutor() {
    var a = cfg.autor || {};
    var locAutor = (EN && cfg.en && cfg.en.autor) || {};
    var nome = $('#autorNome');
    if (nome) nome.textContent = (a.nome && String(a.nome).trim()) ? String(a.nome).trim() : t('autorFallback');
    var local = $('#autorLocal');
    if (local) {
      if (a.local && String(a.local).trim()) local.textContent = String(a.local).trim();
      else local.hidden = true;
    }
    var bio = $('#autorBio');
    var bioTxt = (locAutor.bio && String(locAutor.bio).trim())
      ? String(locAutor.bio).trim()
      : ((a.bio && String(a.bio).trim()) ? String(a.bio).trim() : '');
    if (bio && bioTxt) bio.textContent = bioTxt;
  }

  /* ---------- Pix ---------- */
  function pixConfigured() {
    var p = cfg.pix || {};
    /* nome e cidade são exigidos pelo padrão do BR Code, mesmo sem aparecer na página */
    return !!(p.chave && String(p.chave).trim() && p.nome && String(p.nome).trim());
  }

  function initPixAvailability() {
    var ok = pixConfigured();
    var p = cfg.pix || {};
    var keyBtn = $('#copyPixKey');
    var freeBtn = $('#openPixFree');
    var beneficiary = $('#pixBeneficiary');
    var status = $('#pixStatus');
    if (ok) {
      if (beneficiary) beneficiary.textContent = t('pixKey') + p.chave;
      if (status) status.textContent = t('pixActive');
    } else {
      if (beneficiary) beneficiary.textContent = t('pixSoonLong');
      if (status) status.textContent = t('pixSoon');
    }
    $$('[data-pix-ready]').forEach(function (el) { el.dataset.pixReady = ok ? '1' : '0'; });
    $$('button[data-pix-ready]').forEach(function (btn) {
      btn.classList.toggle('is-disabled', !ok);
      if (ok) btn.removeAttribute('aria-disabled');
      else btn.setAttribute('aria-disabled', 'true');
    });
  }

  function renderQr(payload) {
    var box = $('#pixQr');
    if (!box) return;
    box.innerHTML = '';
    if (typeof window.qrcode !== 'function') {
      box.innerHTML = '<p class="qr-fallback">' + esc(t('qrUnavailable')) + '</p>';
      return;
    }
    try {
      var qr = window.qrcode(0, 'M');
      qr.addData(payload, 'Byte');
      qr.make();
      var n = qr.getModuleCount();
      var quiet = 4;
      var total = n + quiet * 2;
      var parts = [];
      for (var r = 0; r < n; r++) {
        for (var c = 0; c < n; c++) {
          if (qr.isDark(r, c)) parts.push('M' + (c + quiet) + ' ' + (r + quiet) + 'h1v1h-1z');
        }
      }
      box.innerHTML =
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + total + ' ' + total + '" shape-rendering="crispEdges" role="img" aria-label="' + esc(t('qrAria')) + '">' +
        '<rect width="' + total + '" height="' + total + '" fill="#ffffff"/>' +
        '<path d="' + parts.join('') + '" fill="#071a22"/>' +
        '</svg>';
    } catch (err) {
      box.innerHTML = '<p class="qr-fallback">' + esc(t('qrError')) + '</p>';
    }
  }

  function openPix(amount, tierName) {
    if (!pixConfigured()) {
      toast(t('pixSoonToast'));
      return;
    }
    var p = cfg.pix || {};
    var dlg = $('#pixDialog');
    if (!dlg) return;
    var val = Number(amount) || 0;
    if (val < 0) val = 0;
    if (val > 0) val = Math.round(val * 100) / 100;
    var payload;
    try {
      payload = window.PixBR.build({
        key: p.chave,
        name: p.nome,
        city: p.cidade,
        description: p.descricao,
        txid: p.txid,
        amount: val || 0
      });
    } catch (err) {
      toast(t('pixBuildFail', { msg: (err && err.message) ? err.message : t('pixErrGeneric') }));
      return;
    }
    var title = $('#pixDialogTitle');
    if (title) title.textContent = val ? t('pixTitleAmount', { v: fmtBRL(val, true) }) : t('pixTitleFree');
    var amountLabel = $('#pixAmount');
    if (amountLabel) {
      amountLabel.textContent = val
        ? (tierName ? tierName + ' · ' : '') + fmtBRL(val, true)
        : t('pixAmountFree');
    }
    var ben = $('#pixDialogBeneficiary');
    if (ben) ben.textContent = t('pixKey') + p.chave;
    var other = $('#pixOtherAmount');
    if (other) {
      other.hidden = !val;
      other.onclick = function (ev) { ev.preventDefault(); openPix(0, ''); };
    }
    var code = $('#pixCode');
    if (code) code.value = payload;
    dlg.dataset.payload = payload;
    renderQr(payload);
    openDialog(dlg);
  }

  function initPix() {
    initPixAvailability();
    var free = $('#openPixFree');
    if (free) free.addEventListener('click', function (ev) {
      ev.preventDefault();
      openPix(0, '');
    });
    var keyBtn = $('#copyPixKey');
    if (keyBtn) keyBtn.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (!pixConfigured()) { toast(t('pixKeySoonToast')); return; }
      copyText(String(cfg.pix.chave)).then(function (ok) {
        toast(ok ? t('copyKeyOk') : t('copyKeyFail'));
      });
    });
    var dlg = $('#pixDialog');
    if (dlg) {
      var closeBtn = $('[data-close-dialog]', dlg);
      if (closeBtn) closeBtn.addEventListener('click', function () { closeDialog(dlg); });
      dlg.addEventListener('click', function (ev) { if (ev.target === dlg) closeDialog(dlg); });
      var copyCode = $('#copyPixCode');
      if (copyCode) copyCode.addEventListener('click', function () {
        var payload = dlg.dataset.payload || '';
        copyText(payload).then(function (ok) {
          toast(ok ? t('copyCodeOk') : t('copyCodeFail'));
          if (!ok) { var ta = $('#pixCode'); if (ta) { ta.focus(); ta.select(); } }
        });
      });
      var copyKey = $('#pixDialogKeyCopy');
      if (copyKey) copyKey.addEventListener('click', function () {
        copyText(String((cfg.pix || {}).chave || '')).then(function (ok) {
          toast(ok ? t('copyKeyOk') : t('copyKeyFail2'));
        });
      });
    }
  }

  /* ---------- PayPal (QR Code em USD) ---------- */
  function initPaypal() {
    var dlg = $('#paypalDialog');
    if (!dlg) return;
    var open = $('#openPaypal');
    if (open) open.addEventListener('click', function () { openDialog(dlg); });
    var closeBtn = $('[data-close-dialog]', dlg);
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDialog(dlg); });
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) closeDialog(dlg); });
  }

  /* ---------- recompensas ---------- */
  function renderTiers() {
    var wrap = $('#tiers');
    if (!wrap) return;
    var tiersCfg = loc('tiers');
    var tiers = Array.isArray(tiersCfg) ? tiersCfg : [];
    wrap.innerHTML = tiers.map(function (item, i) {
      var benefits = (item.beneficios || []).map(function (b) {
        return '<li>' + esc(b) + '</li>';
      }).join('');
      return '' +
        '<article class="tier reveal' + (item.destaque ? ' tier-featured' : '') + '">' +
          (item.destaque ? '<span class="tier-flag">' + esc(t('tierFlag')) + '</span>' : '') +
          '<p class="tier-price">' + esc(fmtBRL(item.valor)) + '</p>' +
          '<h3 class="tier-name">' + esc(item.nome) + '</h3>' +
          (item.chamada ? '<p class="tier-tagline">' + esc(item.chamada) + '</p>' : '') +
          '<ul class="tier-list">' + benefits + '</ul>' +
          (item.prazo ? '<p class="tier-prazo">' + esc(item.prazo) + '</p>' : '') +
          '<button type="button" class="btn ' + (item.destaque ? 'btn-sun' : 'btn-outline') + ' btn-block" data-tier-pay="' + i + '" data-pix-ready="0">' + esc(t('tierPay')) + '</button>' +
          '<a class="tier-alt" href="#apoio">' + esc(t('tierOther')) + '</a>' +
        '</article>';
    }).join('');
    $$('#tiers [data-tier-pay]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = tiers[Number(btn.dataset.tierPay)];
        if (item) openPix(item.valor, item.nome);
      });
    });
    $$('#tiers .reveal').forEach(function (el) { observeReveal(el); });
    initPixAvailability();
  }

  function renderSupporters() {
    var wrap = $('#supportersWall');
    if (!wrap) return;
    var list = Array.isArray(cfg.apoiadoresLista) ? cfg.apoiadoresLista : [];
    if (!list.length) {
      wrap.innerHTML = '<p class="supporters-empty">' + esc(t('supportersEmpty')) + '</p>';
      return;
    }
    wrap.innerHTML = list.map(function (name) {
      return '<span class="supporter-chip">' + esc(name) + '</span>';
    }).join('');
  }

  /* ---------- orçamento e metas ---------- */
  function renderBudget() {
    var wrap = $('#budgetBars');
    var custosCfg = loc('custos');
    var custos = Array.isArray(custosCfg) ? custosCfg : [];
    if (wrap) {
      wrap.innerHTML = custos.map(function (c, i) {
        return '' +
          '<div class="budget-row reveal">' +
            '<div class="budget-head"><span class="budget-name">' + esc(c.nome) + '</span>' +
              '<span class="budget-val">' + esc((Number(c.pct) || 0) + '%') + ' · ' + esc(fmtBRL(c.valor)) + '</span></div>' +
            '<div class="budget-track"><span class="budget-fill c' + ((i % 5) + 1) + '"></span></div>' +
            (c.desc ? '<p class="budget-desc">' + esc(c.desc) + '</p>' : '') +
          '</div>';
      }).join('');
      $$('#budgetBars .budget-row').forEach(function (row, i) {
        var fill = $('.budget-fill', row);
        var c = custos[i] || {};
        var pct = Number(c.pct);
        if (!isFinite(pct)) pct = 0;
        pct = Math.max(0, Math.min(100, pct));
        if (fill) fill.style.setProperty('--pct', pct + '%');
      });
      $$('#budgetBars .reveal').forEach(function (el) { observeReveal(el); });
    }
    var goals = $('#goalsList');
    if (goals) {
      var metasCfg = loc('metas');
      var metas = Array.isArray(metasCfg) ? metasCfg : [];
      var arrecadado = Number(cfg.arrecadado) || 0;
      goals.innerHTML = metas.map(function (m) {
        var done = arrecadado >= Number(m.valor);
        return '' +
          '<li class="goal' + (done ? ' done' : '') + '">' +
            '<span class="goal-dot" aria-hidden="true"></span>' +
            '<div><b>' + esc(fmtBRL(m.valor)) + ' — ' + esc(m.titulo) + '</b>' +
            '<span>' + esc(m.desc) + '</span></div>' +
          '</li>';
      }).join('');
    }
  }

  /* ---------- links externos / contato ---------- */
  function parseHttpUrl(u) {
    if (typeof u !== 'string') return '';
    var s = u.trim();
    if (!/^https?:\/\//i.test(s)) return '';
    try {
      var x = new URL(s);
      return (x.protocol === 'https:' || x.protocol === 'http:') ? s : '';
    } catch (e) { return ''; }
  }

  function parseHttpsUrl(u) {
    var s = parseHttpUrl(u);
    return /^https:\/\//i.test(s) ? s : '';
  }

  /* caminho relativo simples (ex.: demo/index.html), sem esquema, sem "..", sem "//" */
  function safeRelativePath(u) {
    if (typeof u !== 'string') return '';
    var s = u.trim();
    if (!s || /^[/\\.]/.test(s) || /[\\<>"'\s]/.test(s)) return '';
    if (!/^[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)*\/?(?:\?[A-Za-z0-9._~=&%-]*)?(?:#[A-Za-z0-9._~-]*)?$/.test(s)) return '';
    return s;
  }

  function parseEmail(u) {
    if (typeof u !== 'string') return '';
    var s = u.trim();
    return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(s) ? s : '';
  }

  function parsePhone(u) {
    var s = String(u == null ? '' : u).replace(/\D/g, '');
    return (s.length >= 10 && s.length <= 15) ? s : '';
  }

  /* endereço final de um link do config; a demo local vira ../demo/... + ?lang=en no site em inglês */
  function resolveLink(key) {
    var raw = (cfg.links || {})[key];
    if (key === 'demo') {
      var rel = safeRelativePath(raw);
      if (rel) {
        if (EN) {
          rel = '../' + rel.replace(/^\.\//, '');
          rel += (rel.indexOf('?') >= 0 ? '&' : '?') + 'lang=en';
        }
        return rel;
      }
      return parseHttpUrl(raw);
    }
    return parseHttpUrl(raw);
  }

  /* acrescenta UTM em links externos, sem mexer em caminhos locais */
  function withUtm(u, key) {
    if (!/^https?:\/\//i.test(u)) return u;
    try {
      var url = new URL(u);
      if (!url.searchParams.has('utm_source')) url.searchParams.set('utm_source', 'marealta-site');
      if (!url.searchParams.has('utm_medium')) url.searchParams.set('utm_medium', key === 'demo' ? 'demo' : 'apoio');
      if (!url.searchParams.has('utm_campaign')) url.searchParams.set('utm_campaign', 'mare_alta');
      return url.toString();
    } catch (e) { return u; }
  }

  function initLinks() {
    var links = cfg.links || {};
    /* troca só o rótulo, preservando o ícone SVG quando existe */
    function setLabel(a, text) {
      if (!a.querySelector('svg')) { a.textContent = text; return; }
      for (var n = a.lastChild; n; n = n.previousSibling) {
        if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim()) { n.nodeValue = ' ' + text; return; }
      }
      a.appendChild(document.createTextNode(' ' + text));
    }
    $$('[data-link]').forEach(function (a) {
      var key = a.dataset.link;
      var url = resolveLink(key);
      if (url) {
        a.href = withUtm(url, key);
        a.classList.remove('is-soon');
        a.removeAttribute('aria-disabled');
        var localDemo = key === 'demo' && !/^https?:\/\//i.test(url);
        if (key !== 'email' && key !== 'whatsapp' && !localDemo) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        } else {
          a.removeAttribute('target');
          a.removeAttribute('rel');
        }
        if (a.dataset.labelReady) setLabel(a, a.dataset.labelReady);
      } else {
        a.classList.add('is-soon');
        a.setAttribute('aria-disabled', 'true');
        a.removeAttribute('target');
        a.removeAttribute('rel');
        a.href = '#apoio';
        if (a.dataset.labelSoon) setLabel(a, a.dataset.labelSoon);
      }
    });
    /* links de contato gerados a partir de email/whatsapp */
    var email = parseEmail(links.email);
    var wa = parsePhone(links.whatsapp);
    $$('[data-contact="email"]').forEach(function (a) {
      if (email) {
        a.href = 'mailto:' + email;
        if (!a.dataset.keepText) a.textContent = email;
        a.classList.remove('is-soon');
        a.removeAttribute('aria-disabled');
      } else {
        a.classList.add('is-soon');
        a.setAttribute('aria-disabled', 'true');
        a.href = '#apoio';
      }
    });
    $$('[data-contact="whatsapp"]').forEach(function (a) {
      if (wa) {
        a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(t('waHello'));
        a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.classList.remove('is-soon');
        a.removeAttribute('aria-disabled');
      } else {
        a.classList.add('is-soon');
        a.setAttribute('aria-disabled', 'true');
        a.removeAttribute('target');
        a.removeAttribute('rel');
        a.href = '#apoio';
      }
    });
    /* cartões de plataforma: estado "em breve" */
    $$('[data-link-card]').forEach(function (card) {
      var key = card.dataset.linkCard;
      var ready = !!resolveLink(key);
      card.classList.toggle('is-soon-card', !ready);
      var badge = $('.support-status', card);
      if (badge) badge.textContent = ready ? t('statusLive') : t('statusSoon');
      if (!ready) card.dataset.soon = '1';
      else delete card.dataset.soon;
    });
    /* botões "em breve" não devem navegar */
    $$('a.is-soon').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (a.dataset.link || a.dataset.contact) {
          ev.preventDefault();
          var card = a.closest('[data-link-card]');
          toast(card ? t('soonCardToast') : t('soonGenericToast'));
        }
      });
    });
  }

  /* ---------- menu mobile e header ---------- */
  function initNav() {
    var header = $('#topo');
    var nav = $('#nav');
    var toggle = $('#navToggle');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      });
      $$('a', nav).forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('click', function (ev) {
        if (!nav.classList.contains('open')) return;
        if (nav.contains(ev.target) || toggle.contains(ev.target)) return;
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
    }
    if (header) {
      var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 12); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }

  /* ---------- galeria / lightbox ---------- */
  function initGallery() {
    var dlg = $('#lightboxDialog');
    var img = $('#lightboxImg');
    var cap = $('#lightboxCap');
    var items = $$('[data-lightbox]');
    var current = 0;
    var closing = null;
    if (!dlg || !img || !items.length) return;

    function show(index) {
      current = (index + items.length) % items.length;
      var btn = items[current];
      var src = btn.dataset.lightbox || '';
      if (!/^(assets\/|\.\.\/assets\/)[A-Za-z0-9._-]+\.(webp|jpg|jpeg|png)(\?[A-Za-z0-9=&._-]*)?$/i.test(src)) return;
      if (closing) { clearTimeout(closing); closing = null; }
      dlg.classList.remove('is-closing');
      img.src = src;
      img.alt = btn.dataset.alt || '';
      if (cap) cap.textContent = btn.dataset.caption || '';
      img.classList.remove('is-pop');
      void img.offsetWidth;
      img.classList.add('is-pop');
      openDialog(dlg);
    }
    function closeBox() {
      if (!dlg.hasAttribute('open')) return;
      if (prefersReduced()) { closeDialog(dlg); return; }
      if (closing) return;
      dlg.classList.add('is-closing');
      closing = setTimeout(function () {
        closing = null;
        dlg.classList.remove('is-closing');
        closeDialog(dlg);
      }, 180);
    }
    items.forEach(function (btn, i) {
      btn.addEventListener('click', function () { show(i); });
    });
    var prev = $('#lightboxPrev'); var next = $('#lightboxNext'); var close = $('#lightboxClose');
    if (prev) prev.addEventListener('click', function () { show(current - 1); });
    if (next) next.addEventListener('click', function () { show(current + 1); });
    if (close) close.addEventListener('click', closeBox);
    dlg.addEventListener('click', function (ev) { if (ev.target === dlg) closeBox(); });
    dlg.addEventListener('cancel', function (ev) { ev.preventDefault(); closeBox(); });
    dlg.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') show(current - 1);
      if (ev.key === 'ArrowRight') show(current + 1);
    });
  }

  /* ---------- FAQ (acordeão com abertura suave) ---------- */
  function initFaq() {
    var reduce = prefersReduced();
    $$('.faq-item').forEach(function (item) {
      var btn = $('.faq-q', item);
      var panel = btn ? document.getElementById(btn.getAttribute('aria-controls') || '') : null;
      if (!btn || !panel) return;
      var timer = null;
      function open() {
        clearTimeout(timer);
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        if (reduce) { panel.style.maxHeight = 'none'; return; }
        panel.style.maxHeight = '0px';
        void panel.offsetHeight;
        panel.style.maxHeight = (panel.scrollHeight + 24) + 'px';
        timer = setTimeout(function () {
          if (item.classList.contains('is-open')) panel.style.maxHeight = 'none';
        }, 360);
      }
      function close() {
        clearTimeout(timer);
        item.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        if (reduce) { panel.style.maxHeight = ''; panel.hidden = true; return; }
        panel.style.maxHeight = panel.scrollHeight + 'px';
        void panel.offsetHeight;
        panel.style.maxHeight = '0px';
        timer = setTimeout(function () {
          if (!item.classList.contains('is-open')) {
            panel.hidden = true;
            panel.style.maxHeight = '';
          }
        }, 340);
      }
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        if (isOpen) close(); else open();
      });
    });
  }

  /* ---------- novidades (avise-me) ---------- */
  function initNewsletter() {
    var form = $('#newsletterForm');
    if (!form) return;
    var input = $('#newsletterEmail');
    var status = $('#newsletterStatus');
    var submit = form.querySelector('button[type="submit"]');
    var setStatus = function (msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.classList.toggle('ok', !!ok);
    };
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (sendingNews) return;
      var email = input ? String(input.value || '').trim() : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
        setStatus(t('newsInvalid'), false);
        if (input) input.focus();
        return;
      }
      var endpoint = parseHttpsUrl((cfg.novidades || {}).endpoint);
      var contact = parseEmail((cfg.links || {}).email);
      if (endpoint) {
        sendingNews = true;
        if (submit) submit.disabled = true;
        setStatus(t('newsSending'), true);
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ email: email, origem: 'site-mare-alta', projeto: 'Mare Alta' }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          cache: 'no-store'
        }).then(function (res) {
          if (!res.ok) throw new Error('http ' + res.status);
          form.reset();
          setStatus(t('newsOk'), true);
          toast(t('newsOkToast'));
        }).catch(function () {
          setStatus(t('newsFail'), false);
        }).then(function () {
          sendingNews = false;
          if (submit) submit.disabled = false;
        });
        return;
      }
      if (contact) {
        var subject = encodeURIComponent(t('newsMailSubject'));
        var body = encodeURIComponent(t('newsMailBody', { email: email }));
        window.location.href = 'mailto:' + contact + '?subject=' + subject + '&body=' + body;
        setStatus(t('newsMailOpened'), true);
        return;
      }
      setStatus(t('newsUnavailable'), false);
    });
  }

  /* ---------- compartilhamento ---------- */
  function shareUrl(baseUrl, source) {
    if (!/^https?:\/\//i.test(baseUrl)) return baseUrl;
    try {
      var u = new URL(baseUrl);
      u.searchParams.set('utm_source', source);
      u.searchParams.set('utm_medium', 'share');
      u.searchParams.set('utm_campaign', 'mare_alta');
      return u.toString();
    } catch (e) { return baseUrl; }
  }

  function initShare() {
    var url = window.location.href.split('#')[0].split('?')[0];
    var baseUrl = url.replace(/index\.html$/, '');
    var share = {
      whatsapp: 'https://wa.me/?text=' + encodeURIComponent(t('shareText', { url: shareUrl(baseUrl, 'whatsapp') })),
      x: 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(t('shareXText')) + '&url=' + encodeURIComponent(shareUrl(baseUrl, 'x')),
      telegram: 'https://t.me/share/url?url=' + encodeURIComponent(shareUrl(baseUrl, 'telegram')) + '&text=' + encodeURIComponent(t('shareXText')),
      facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(shareUrl(baseUrl, 'facebook'))
    };
    $$('[data-share]').forEach(function (a) {
      var net = a.dataset.share;
      if (share[net]) { a.href = share[net]; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });
    var copyLink = $('#copyLink');
    if (copyLink) copyLink.addEventListener('click', function () {
      copyText(baseUrl).then(function (ok) { toast(ok ? t('copyLinkOk') : t('copyLinkFail')); });
    });
    var copyPitch = $('#copyPitch');
    if (copyPitch) copyPitch.addEventListener('click', function () {
      copyText(t('shareText', { url: baseUrl })).then(function (ok) { toast(ok ? t('copyPitchOk') : t('copyPitchFail')); });
    });
  }

  /* ---------- animação de entrada ---------- */
  var revealObserver = null;
  function observeReveal(el) {
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    revealObserver.observe(el);
  }

  function initReveal() {
    if (prefersReduced()) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    $$('.reveal').forEach(observeReveal);
  }

  /* botão para desligar/ligar os efeitos; aparece quando o sistema pede menos
     movimento ou quando a pessoa já escolheu o modo sem animações */
  function initFxToggle() {
    var off = document.documentElement.classList.contains('fx-off');
    if (!systemReduced() && !off) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fx-toggle';
    btn.title = t(off ? 'fxOnTitle' : 'fxOffTitle');
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l1.7 4.7L18.5 9l-4.8 1.3L12 15l-1.7-4.7L5.5 9l4.8-1.3L12 3zm6.5 9.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9.9-2.4z" fill="currentColor"/></svg>' +
      '<span></span>';
    btn.lastChild.textContent = t(off ? 'fxOn' : 'fxOff');
    btn.addEventListener('click', function () {
      var nextOff = !document.documentElement.classList.contains('fx-off');
      var saved = false;
      try {
        if (nextOff) window.localStorage.setItem(FX_OFF_KEY, '1');
        else window.localStorage.removeItem(FX_OFF_KEY);
        saved = true;
      } catch (e) {}
      document.documentElement.classList.toggle('fx-off', nextOff);
      /* recarrega para contadores, reveal e transições começarem do estado certo */
      if (saved) {
        try {
          var cur = new URL(window.location.href);
          if (cur.searchParams.has('fx')) {
            cur.searchParams.delete('fx');
            window.location.replace(cur.toString());
            return;
          }
        } catch (e) {}
        window.location.reload();
        return;
      }
      /* sem localStorage (ex.: file://): mantém a escolha na URL */
      try {
        var u = new URL(window.location.href);
        u.searchParams.set('fx', nextOff ? 'off' : 'on');
        window.location.replace(u.toString());
      } catch (e) { window.location.reload(); }
    });
    document.body.appendChild(btn);
  }

  /* ---------- efeitos visuais e animações interativas ---------- */
  function initFx() {
    var reduce = prefersReduced();
    var fine = finePointer() && !reduce;
    var header = $('#topo');

    /* barra de leitura no topo */
    var progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.setAttribute('aria-hidden', 'true');
    progress.innerHTML = '<span></span>';
    document.body.appendChild(progress);
    var progressBar = progress.firstChild;

    /* botão de voltar ao topo, com anel de progresso */
    var toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'to-top';
    toTop.setAttribute('aria-label', t('toTop'));
    toTop.innerHTML =
      '<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="ring-track" cx="24" cy="24" r="21"/><circle class="ring-bar" cx="24" cy="24" r="21"/></svg>' +
      '<svg class="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    document.body.appendChild(toTop);
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });

    /* hero: jogo entrando em quadro, gaivotas, brilho e brisa */
    var hero = $('.hero');
    if (hero) {
      var gulls = document.createElement('div');
      gulls.className = 'hero-gulls';
      gulls.setAttribute('aria-hidden', 'true');
      gulls.innerHTML =
        '<svg class="gull gull-1" viewBox="0 0 34 14" focusable="false"><path d="M2 9 Q9 2 17 8 Q25 2 32 9"/></svg>' +
        '<svg class="gull gull-2" viewBox="0 0 34 14" focusable="false"><path d="M2 9 Q9 2 17 8 Q25 2 32 9"/></svg>' +
        '<svg class="gull gull-3" viewBox="0 0 34 14" focusable="false"><path d="M2 9 Q9 2 17 8 Q25 2 32 9"/></svg>';
      hero.appendChild(gulls);

      var shine = document.createElement('div');
      shine.className = 'hero-shine';
      shine.setAttribute('aria-hidden', 'true');
      hero.appendChild(shine);

      var motes = document.createElement('div');
      motes.className = 'hero-motes';
      motes.setAttribute('aria-hidden', 'true');
      [
        ['7%', '38%', '6px', '15s', '-3s', '26px', '-44vh', '.75'],
        ['16%', '54%', '4px', '12s', '-8s', '-18px', '-34vh', '.6'],
        ['27%', '30%', '8px', '18s', '-5s', '34px', '-48vh', '.8'],
        ['39%', '48%', '5px', '13s', '-10s', '-24px', '-38vh', '.65'],
        ['51%', '36%', '7px', '16s', '-1s', '20px', '-46vh', '.7'],
        ['62%', '52%', '4px', '11.5s', '-6s', '28px', '-32vh', '.6'],
        ['73%', '32%', '9px', '19s', '-12s', '-30px', '-50vh', '.8'],
        ['84%', '47%', '5px', '14s', '-2.5s', '22px', '-40vh', '.7'],
        ['93%', '28%', '6px', '16.5s', '-9s', '-16px', '-45vh', '.65']
      ].forEach(function (m) {
        var sp = document.createElement('span');
        sp.style.setProperty('--x', m[0]);
        sp.style.setProperty('--y', m[1]);
        sp.style.setProperty('--s', m[2]);
        sp.style.setProperty('--d', m[3]);
        sp.style.setProperty('--dl', m[4]);
        sp.style.setProperty('--dx', m[5]);
        sp.style.setProperty('--dy', m[6]);
        sp.style.setProperty('--o', m[7]);
        motes.appendChild(sp);
      });
      hero.appendChild(motes);

      if (fine) {
        hero.addEventListener('pointermove', function (ev) {
          if (ev.pointerType && ev.pointerType !== 'mouse' && ev.pointerType !== 'pen') return;
          var r = hero.getBoundingClientRect();
          if (!r.width || !r.height) return;
          hero.style.setProperty('--mx', (((ev.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          hero.style.setProperty('--my', (((ev.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
          hero.classList.add('has-pointer');
        });
        hero.addEventListener('pointerleave', function () { hero.classList.remove('has-pointer'); });
      }
    }

    /* navegação: seção atual */
    var spyTargets = $$('#nav a[href^="#"]').map(function (a) {
      return { a: a, el: document.getElementById((a.getAttribute('href') || '').slice(1)) };
    }).filter(function (o) { return !!o.el; });
    var lastSpy = null;
    function spy(y, vh) {
      if (!spyTargets.length) return;
      var line = y + Math.min(vh * 0.35, 220);
      var cur = null;
      spyTargets.forEach(function (o) {
        var top = o.el.getBoundingClientRect().top + y;
        if (top <= line) cur = o.a;
      });
      if (cur === lastSpy) return;
      lastSpy = cur;
      spyTargets.forEach(function (o) {
        var on = o.a === cur;
        o.a.classList.toggle('is-current', on);
        if (on) o.a.setAttribute('aria-current', 'location');
        else o.a.removeAttribute('aria-current');
      });
    }

    /* rolagem: header, barra de leitura, anel do topo, paralaxe e seção atual */
    var ticking = false;
    function onFrame() {
      ticking = false;
      var doc = document.documentElement;
      var y = window.pageYOffset || doc.scrollTop || 0;
      var vh = window.innerHeight || doc.clientHeight || 0;
      var max = Math.max(1, doc.scrollHeight - vh);
      var p = Math.min(1, Math.max(0, y / max));
      progressBar.style.setProperty('--sp', p.toFixed(4));
      toTop.style.setProperty('--sp', p.toFixed(4));
      toTop.classList.toggle('show', y > Math.min(560, vh * 0.85));
      if (header) header.classList.toggle('scrolled', y > 12);
      if (hero && fine) hero.style.setProperty('--py', Math.min(y * 0.16, 90).toFixed(1) + 'px');
      spy(y, vh);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(onFrame);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    /* botões: ripple ao pressionar */
    $$('.btn').forEach(function (btn) {
      btn.addEventListener('pointerdown', function (ev) {
        if (ev.button !== undefined && ev.button !== 0) return;
        var r = btn.getBoundingClientRect();
        var size = Math.max(r.width, r.height) * 2.2;
        var hasPt = ev.clientX || ev.clientY;
        var x = hasPt ? ev.clientX - r.left : r.width / 2;
        var y = hasPt ? ev.clientY - r.top : r.height / 2;
        var drop = document.createElement('span');
        drop.className = 'ripple';
        drop.style.width = drop.style.height = size.toFixed(1) + 'px';
        drop.style.left = (x - size / 2).toFixed(1) + 'px';
        drop.style.top = (y - size / 2).toFixed(1) + 'px';
        btn.appendChild(drop);
        drop.addEventListener('animationend', function () {
          if (drop.parentNode) drop.parentNode.removeChild(drop);
        });
        if (reduce) setTimeout(function () { if (drop.parentNode) drop.parentNode.removeChild(drop); }, 300);
      });
    });

    if (!fine) return;

    /* ponteiro fino: ímã nos botões e inclinação nos cartões */
    $$('.btn-sun, .btn-outline, .btn-mint').forEach(function (btn) {
      btn.classList.add('magnet');
      btn.addEventListener('pointermove', function (ev) {
        if (ev.pointerType === 'touch') return;
        var r = btn.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var dx = (ev.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (ev.clientY - (r.top + r.height / 2)) / (r.height / 2);
        dx = Math.max(-1, Math.min(1, dx));
        dy = Math.max(-1, Math.min(1, dy));
        btn.style.setProperty('--tx', (dx * 5).toFixed(1) + 'px');
        btn.style.setProperty('--ty', (dy * 4).toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--tx', '0px');
        btn.style.setProperty('--ty', '0px');
      });
    });

    var MAX_TILT = 4;
    $$('.feature, .pay-card, .tier, .status-card, .author-panel, .budget-panel, .progress-card').forEach(function (card) {
      card.classList.add('tilt');
      card.addEventListener('pointermove', function (ev) {
        if (ev.pointerType === 'touch') return;
        var r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var nx = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
        var ny = Math.max(0, Math.min(1, (ev.clientY - r.top) / r.height));
        card.style.setProperty('--ry', ((nx - .5) * MAX_TILT * 2).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((.5 - ny) * MAX_TILT * 2).toFixed(2) + 'deg');
        card.style.setProperty('--gx', (nx * 100).toFixed(1) + '%');
        card.style.setProperty('--gy', (ny * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--gx', '50%');
        card.style.setProperty('--gy', '50%');
      });
    });
  }

  /* ---------- transição ao abrir a demo ---------- */
  function initPlayWipe() {
    var reduce = prefersReduced();
    var wiping = false;
    var overlay = null;
    var overlayTimer = null;
    var failsafe = null;
    function cleanup() {
      wiping = false;
      document.documentElement.classList.remove('is-wiping');
      if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
      overlay = null;
      if (overlayTimer) { clearTimeout(overlayTimer); overlayTimer = null; }
      if (failsafe) { clearTimeout(failsafe); failsafe = null; }
    }
    window.addEventListener('pageshow', function (ev) { if (ev.persisted) cleanup(); });
    $$('a[data-link="demo"]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        if (reduce || wiping) return;
        if (ev.defaultPrevented || ev.button !== 0) return;
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        if (a.classList.contains('is-soon') || a.getAttribute('aria-disabled') === 'true') return;
        var href = a.getAttribute('href') || '';
        if (!href || href.charAt(0) === '#' || a.target === '_blank') return;
        ev.preventDefault();
        wiping = true;
        var r = a.getBoundingClientRect();
        var hasPt = ev.clientX || ev.clientY;
        var x = hasPt ? ev.clientX : r.left + r.width / 2;
        var y = hasPt ? ev.clientY : r.top + r.height / 2;
        var vw = window.innerWidth || 360;
        var vh = window.innerHeight || 640;
        var radius = Math.ceil(Math.hypot(Math.max(x, vw - x), Math.max(y, vh - y))) + 24;
        overlay = document.createElement('div');
        overlay.className = 'play-wipe';
        overlay.setAttribute('role', 'status');
        overlay.setAttribute('aria-live', 'polite');
        overlay.style.setProperty('--ox', x.toFixed(0) + 'px');
        overlay.style.setProperty('--oy', y.toFixed(0) + 'px');
        overlay.style.setProperty('--r', radius + 'px');
        var brand = document.createElement('div');
        brand.className = 'play-wipe-brand';
        brand.textContent = 'MARÉ ALTA';
        var sp = document.createElement('div');
        sp.className = 'play-wipe-spin';
        sp.setAttribute('aria-hidden', 'true');
        var label = document.createElement('div');
        label.className = 'play-wipe-label';
        label.textContent = t('wipeLoading');
        overlay.appendChild(brand);
        overlay.appendChild(sp);
        overlay.appendChild(label);
        document.documentElement.classList.add('is-wiping');
        document.body.appendChild(overlay);
        overlayTimer = setTimeout(function () { window.location.href = href; }, 430);
        failsafe = setTimeout(cleanup, 8000);
      });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    initCampaign();
    initAutor();
    renderTiers();
    renderSupporters();
    renderBudget();
    initPix();
    initPaypal();
    initLinks();
    initNewsletter();
    initNav();
    initFx();
    initFxToggle();
    initFaq();
    initGallery();
    initShare();
    initPlayWipe();
    initReveal();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
