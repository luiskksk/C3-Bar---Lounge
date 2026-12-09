(() => {
  if (document.getElementById("c3-acessibilidade")) return;
  const css = document.createElement("style");
  css.textContent = [
    "#c3-acessibilidade, #c3-acessibilidade * { box-sizing:border-box; }",
    "#c3-acessibilidade { position:fixed; top:18px; left:18px; z-index:999999; font-family:Arial,Helvetica,sans-serif; color:#fff; }",
    "#c3-acessibilidade .c3-a11y-toggle { width:54px;height:54px;display:grid;place-items:center;border:1px solid rgba(255,255,255,.35);border-radius:16px;background:linear-gradient(145deg,#a45cff,#6425a7);color:#fff;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,.4),0 0 22px rgba(164,92,255,.35);transition:transform .2s,box-shadow .2s; }",
    "#c3-acessibilidade .c3-a11y-toggle:hover { transform:translateY(-2px);box-shadow:0 10px 32px rgba(164,92,255,.5); }",
    "#c3-acessibilidade button:focus-visible { outline:3px solid #fff;outline-offset:4px; }",
    "#c3-acessibilidade .c3-a11y-panel { display:none;position:absolute;top:64px;left:0;width:min(330px,calc(100vw - 36px));max-height:calc(100vh - 100px);overflow:auto;padding:20px;border:1px solid rgba(190,140,255,.5);border-radius:18px;background:rgba(9,8,16,.97);box-shadow:0 18px 55px rgba(0,0,0,.65),0 0 30px rgba(164,92,255,.18);backdrop-filter:blur(16px); }",
    "#c3-acessibilidade.open .c3-a11y-panel { display:block;animation:c3A11yIn .18s ease-out; }",
    "@keyframes c3A11yIn { from {opacity:0;transform:translateY(-7px)} to {opacity:1;transform:translateY(0)} }",
    "#c3-acessibilidade .c3-a11y-head { display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:7px; }",
    "#c3-acessibilidade h2 { margin:0;color:#fff;font-size:18px;letter-spacing:.3px; }",
    "#c3-acessibilidade .c3-a11y-sub { margin:0 0 16px;color:#c8bfd8;font-size:12px;line-height:1.5; }",
    "#c3-acessibilidade .c3-a11y-close { width:30px;height:30px;border:1px solid #66527d;border-radius:9px;background:#21172d;color:#fff;cursor:pointer;font-size:18px; }",
    "#c3-acessibilidade .c3-a11y-actions { display:grid;grid-template-columns:1fr 1fr;gap:9px; }",
    "#c3-acessibilidade .c3-a11y-actions button { min-height:43px;padding:9px 10px;border:1px solid rgba(190,140,255,.35);border-radius:10px;background:#17121f;color:#fff;font-size:12px;font-weight:700;cursor:pointer;text-align:left; }",
    "#c3-acessibilidade .c3-a11y-actions button:hover,#c3-acessibilidade .c3-a11y-actions button[aria-pressed=true] { background:#392052;border-color:#b47cff; }",
    "#c3-acessibilidade .c3-a11y-actions .wide { grid-column:1/-1; }",
    "#c3-acessibilidade .c3-a11y-foot { margin-top:13px;color:#a99bb9;font-size:10px;line-height:1.5; }",
    "body.c3-a11y-large p,body.c3-a11y-large li,body.c3-a11y-large label,body.c3-a11y-large input,body.c3-a11y-large textarea,body.c3-a11y-large select,body.c3-a11y-large button:not(#c3-acessibilidade button),body.c3-a11y-large a { font-size:1.12em!important; }",
    "body.c3-a11y-larger p,body.c3-a11y-larger li,body.c3-a11y-larger label,body.c3-a11y-larger input,body.c3-a11y-larger textarea,body.c3-a11y-larger select,body.c3-a11y-larger button:not(#c3-acessibilidade button),body.c3-a11y-larger a { font-size:1.24em!important; }",
    "body.c3-a11y-contrast { background:#000!important;color:#fff!important; }",
    "body.c3-a11y-contrast :not(img):not(video):not(svg):not(path):not(#c3-acessibilidade):not(#c3-acessibilidade *) { color:#fff!important;border-color:#fff!important; }",
    "body.c3-a11y-contrast a,body.c3-a11y-contrast button { outline-color:#ff0!important; }",
    "body.c3-a11y-color a { text-decoration:underline!important;text-decoration-thickness:2px!important; }",
    "body.c3-a11y-color button,body.c3-a11y-color input,body.c3-a11y-color select,body.c3-a11y-color textarea { outline:1px solid #fff;outline-offset:2px; }",
    "body.c3-a11y-motion *,body.c3-a11y-motion *::before,body.c3-a11y-motion *::after { animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important; }",
    "body :focus-visible { outline:3px solid #d6b2ff;outline-offset:3px; }",
    "@media(max-width:600px) { #c3-acessibilidade{top:12px;left:12px}#c3-acessibilidade .c3-a11y-toggle{width:48px;height:48px} }"
  ].join("\n");
  document.head.appendChild(css);
  const root = document.createElement("div");
  root.id = "c3-acessibilidade";
  root.innerHTML = '<button class="c3-a11y-toggle" type="button" aria-label="Abrir opções de acessibilidade" aria-expanded="false" aria-controls="c3-a11y-panel"><svg viewBox="0 0 48 48" width="29" height="29" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="8" r="5" fill="currentColor" stroke="none"></circle><path d="M9 17h30M24 17v13m0 0-10 13m10-13 10 13M14 17l-5 12m25-12 5 12"></path></svg></button><section class="c3-a11y-panel" id="c3-a11y-panel" aria-label="Opções de acessibilidade"><div class="c3-a11y-head"><h2>Acessibilidade</h2><button class="c3-a11y-close" type="button" aria-label="Fechar painel">×</button></div><p class="c3-a11y-sub">Personalize a visualização do site C3.</p><div class="c3-a11y-actions"><button type="button" data-action="text-plus">A+ Aumentar texto</button><button type="button" data-action="text-minus">A− Texto normal</button><button type="button" data-action="contrast" aria-pressed="false">◐ Alto contraste</button><button type="button" data-action="color" aria-pressed="false">◉ Apoio para cores</button><button type="button" data-action="read" class="wide">🔊 Ler conteúdo da página</button><button type="button" data-action="stop" class="wide">■ Parar leitura</button><button type="button" data-action="motion" class="wide" aria-pressed="false">⏸ Reduzir animações</button><button type="button" data-action="reset" class="wide">↺ Restaurar padrão</button></div><p class="c3-a11y-foot">Dica: use Tab para navegar e Enter para ativar os controles.</p></section>';
  document.body.appendChild(root);
  const toggle = root.querySelector(".c3-a11y-toggle");
  const close = root.querySelector(".c3-a11y-close");
  const setOpen = (open) => {
    root.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar opções de acessibilidade" : "Abrir opções de acessibilidade");
    if (open) close.focus(); else toggle.focus();
  };
  toggle.addEventListener("click", () => setOpen(!root.classList.contains("open")));
  close.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && root.classList.contains("open")) setOpen(false); });
  let textLevel = 0;
  const body = document.body;
  const toggleClass = (cls, button) => {
    const active = body.classList.toggle(cls);
    button.setAttribute("aria-pressed", String(active));
  };
  root.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "text-plus") {
      textLevel = Math.min(2, textLevel + 1);
      body.classList.toggle("c3-a11y-large", textLevel === 1);
      body.classList.toggle("c3-a11y-larger", textLevel === 2);
    } else if (action === "text-minus") {
      textLevel = 0;
      body.classList.remove("c3-a11y-large", "c3-a11y-larger");
    } else if (action === "contrast") toggleClass("c3-a11y-contrast", button);
    else if (action === "color") toggleClass("c3-a11y-color", button);
    else if (action === "motion") toggleClass("c3-a11y-motion", button);
    else if (action === "read") {
      if (!("speechSynthesis" in window)) { alert("A leitura em voz alta não está disponível neste navegador."); return; }
      window.speechSynthesis.cancel();
      const selection = window.getSelection()?.toString().trim();
      const content = selection || (document.querySelector("main")?.innerText || document.body.innerText);
      const utterance = new SpeechSynthesisUtterance(content.replace(/\s+/g, " ").slice(0, 12000));
      utterance.lang = "pt-BR";
      window.speechSynthesis.speak(utterance);
    } else if (action === "stop") window.speechSynthesis?.cancel();
    else if (action === "reset") {
      textLevel = 0;
      body.classList.remove("c3-a11y-large", "c3-a11y-larger", "c3-a11y-contrast", "c3-a11y-color", "c3-a11y-motion");
      root.querySelectorAll('[aria-pressed="true"]').forEach((item) => item.setAttribute("aria-pressed", "false"));
      window.speechSynthesis?.cancel();
    }
  });
})();