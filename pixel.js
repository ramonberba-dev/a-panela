/* Pixel da Meta (portfólio VOX) na página da Panela — só carrega depois do "Aceitar" no aviso de cookies (LGPD).
   Eventos: PageView, AssistiuVideo (85% do vídeo), Lead (etapa 1 enviada: viu o investimento),
   CompleteRegistration (vaga no Meet confirmada). Uso nas páginas: window.panelaEvento("Lead"). */
(function () {
  var PIXEL_ID = "1259785782182083";
  var CHAVE = "panela-cookies";
  var fila = [];
  var ligado = false;

  function carregar() {
    if (ligado || !PIXEL_ID) return;
    ligado = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    fila.splice(0).forEach(function (e) { enviar(e[0], e[1]); });
  }

  var PADRAO = { Lead: 1, CompleteRegistration: 1, ViewContent: 1 };
  function enviar(nome, dados) {
    if (!window.fbq) return;
    if (PADRAO[nome]) window.fbq("track", nome, dados || {});
    else window.fbq("trackCustom", nome, dados || {});
  }

  window.panelaEvento = function (nome, dados) {
    if (ligado) enviar(nome, dados); else fila.push([nome, dados]);
  };

  function lerEscolha() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }

  function aviso() {
    var d = document.createElement("div");
    d.id = "aviso-cookies";
    d.setAttribute("role", "dialog");
    d.setAttribute("aria-label", "Aviso de cookies");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;background:#141414;color:#fff;border-radius:12px;padding:14px 16px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.3);display:flex;gap:12px;align-items:center;flex-wrap:wrap";
    d.innerHTML = '<span style="flex:1;min-width:200px">Usamos cookies para medir os nossos anúncios e melhorar a página. Você pode aceitar ou recusar.</span>' +
      '<button type="button" data-c="nao" style="background:none;border:1px solid #777;color:#fff;border-radius:8px;padding:8px 12px;cursor:pointer">Recusar</button>' +
      '<button type="button" data-c="sim" style="background:#2D5BD7;border:0;color:#fff;border-radius:8px;padding:8px 14px;cursor:pointer;font-weight:600">Aceitar</button>';
    d.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button[data-c]");
      if (!b) return;
      guardar(b.getAttribute("data-c"));
      d.remove();
      if (b.getAttribute("data-c") === "sim") carregar();
    });
    document.body.appendChild(d);
  }

  function iniciar() {
    var e = lerEscolha();
    if (e === "sim") carregar();
    else if (e !== "nao") aviso();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();
