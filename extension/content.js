(() => {
  "use strict";

  if (window.__CART3R_GPT_IMAGE_LAB__) return;
  window.__CART3R_GPT_IMAGE_LAB__ = true;

  const STORAGE_KEY = "cart3rImageLabPrompts";
  const PRESETS = [
    { name: "Fotografia realista", style: "Fotografia cinematográfica fotorrealista", light: "Luz natural suave, contraste controlado e sombras fisicamente coerentes", details: "Texturas naturais, anatomia plausível, materiais realistas e profundidade de campo óptica." },
    { name: "Produto premium", style: "Fotografia publicitária de produto premium", light: "Iluminação de estúdio com softboxes e reflexos controlados", details: "Materiais e acabamentos precisos, produto em destaque, fundo limpo e estética comercial sofisticada." },
    { name: "Cinema sci-fi", style: "Arte cinematográfica de ficção científica", light: "Neon volumétrico, recortes de luz e contraste dramático", details: "Atmosfera imersiva, escala visual, arquitetura futurista e composição narrativa." },
    { name: "Render 3D", style: "Render 3D fotorrealista", light: "Iluminação global de estúdio", details: "Materiais PBR, geometria limpa, sombras suaves e acabamento de visualização profissional." },
    { name: "Anime", style: "Ilustração anime de alta qualidade", light: "Iluminação estilizada e paleta de cores expressiva", details: "Lineart limpo, formas consistentes, cenário trabalhado e acabamento de ilustração." },
    { name: "Concept art", style: "Concept art profissional para videogame ou cinema", light: "Iluminação atmosférica e leitura clara de silhueta", details: "Narrativa visual, design intencional, hierarquia de formas e paleta coesa." }
  ];

  const host = document.createElement("div");
  host.id = "cart3r-image-lab-host";
  document.documentElement.appendChild(host);
  const shadow = host.attachShadow({ mode: "open" });

  shadow.innerHTML = `
    <style>
      :host{all:initial;color-scheme:dark}
      *{box-sizing:border-box}
      .launcher{position:fixed;z-index:2147483000;right:22px;bottom:22px;border:1px solid #ff3048;background:#10080b;color:#fff;border-radius:999px;padding:12px 17px;font:700 12px/1.2 system-ui,sans-serif;letter-spacing:1px;box-shadow:0 5px 28px #ff30484d;cursor:pointer}
      .launcher:hover{background:#2a0c13;box-shadow:0 5px 34px #ff304875}
      .panel{position:fixed;z-index:2147483000;right:22px;bottom:76px;width:min(420px,calc(100vw - 28px));max-height:min(790px,calc(100vh - 110px));overflow:auto;background:#090909;color:#f4f1f2;border:1px solid #762537;border-radius:15px;box-shadow:0 18px 70px #000c,0 0 30px #ff304821;font:13px/1.45 system-ui,-apple-system,Segoe UI,sans-serif}
      .hidden{display:none!important}
      .head{position:sticky;top:0;background:#100b0d;border-bottom:1px solid #38202a;padding:15px 16px;display:flex;justify-content:space-between;align-items:center;z-index:2}
      .brand{font-size:15px;font-weight:850;letter-spacing:1px}.brand span{color:#ff4058}.sub{font:9px ui-monospace,monospace;letter-spacing:1.5px;color:#a17d86;margin-top:2px}
      .close{background:transparent;border:1px solid #42232c;color:#aaa;border-radius:7px;width:31px;height:31px;cursor:pointer;font-size:17px}
      .tabs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;padding:11px 13px 0}
      .tab{background:#111;border:1px solid #30252a;color:#aaa;border-radius:7px;padding:9px 5px;font-size:11px;cursor:pointer}
      .tab.active{background:#291017;border-color:#a83149;color:#fff}
      .body{padding:14px}
      .section-title{font-size:11px;font-weight:800;letter-spacing:1.2px;color:#ff7182;margin:3px 0 9px}
      label{display:block;font-size:10px;font-weight:750;letter-spacing:.8px;color:#c8bec2;margin:12px 0 6px}
      textarea,select,input[type=text]{display:block;width:100%;border:1px solid #382b31;border-radius:7px;background:#050505;color:#f5f0f2;padding:10px 11px;font:12px/1.5 system-ui,sans-serif;outline:none}
      textarea{resize:vertical;min-height:65px}textarea:focus,select:focus,input:focus{border-color:#b93a52;box-shadow:0 0 0 2px #ff304817}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}
      .check{display:flex;align-items:center;gap:7px;font-size:11px;color:#aaa;margin:12px 0}.check input{accent-color:#ff3048}
      .actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
      button.action{border:1px solid #8c263b;background:#e52c45;color:white;border-radius:7px;padding:10px 8px;font-weight:800;font-size:10px;letter-spacing:.5px;cursor:pointer}
      button.action.secondary{background:#151215;border-color:#49313a;color:#ddd}
      button.action:hover{filter:brightness(1.17)}
      .full{grid-column:1/-1}
      .status{font:10px/1.5 ui-monospace,monospace;color:#bcb0b5;background:#120d0f;border:1px solid #35232a;border-radius:7px;padding:9px 10px;margin-top:11px;white-space:pre-wrap}
      .preview{background:#050505;border:1px solid #33252b;border-radius:7px;padding:10px;max-height:190px;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:10px/1.55 ui-monospace,monospace;color:#d2c8cc;margin-top:10px}
      .muted{color:#897f84;font-size:10px;line-height:1.55;margin:10px 0}
      .preset-row{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
      .preset{background:#171114;color:#d6c4ca;border:1px solid #49303a;padding:6px 8px;border-radius:6px;font-size:10px;cursor:pointer}
      .saved{border:1px solid #30242a;background:#100d0e;padding:9px;border-radius:7px;margin:7px 0}
      .saved strong{font-size:11px}.saved .saved-actions{display:flex;gap:6px;margin-top:7px}
      .saved button{background:#1c1418;border:1px solid #4a3039;color:#ddd;border-radius:5px;padding:5px 8px;font-size:9px;cursor:pointer}
      .footer{border-top:1px solid #292027;padding:10px 14px;color:#766a70;font:9px ui-monospace,monospace;letter-spacing:.5px}
      @media(max-width:520px){.launcher{right:12px;bottom:12px}.panel{right:8px;bottom:65px;max-height:calc(100vh - 82px)}}
    </style>
    <button class="launcher" id="launcher" type="button">✳ CART3R IMAGE LAB</button>
    <section class="panel hidden" id="panel" aria-label="CART3R GPT Image Lab">
      <header class="head"><div><div class="brand">CART3R<span>.GPT</span> IMAGE LAB</div><div class="sub">PROMPT CONTROL PANEL / 1.1.0</div></div><button class="close" id="close" aria-label="Fechar">×</button></header>
      <nav class="tabs"><button class="tab active" data-tab="create">Criar</button><button class="tab" data-tab="edit">Editar</button><button class="tab" data-tab="library">Biblioteca</button></nav>
      <div class="body">
        <div id="view-create">
          <div class="section-title">GERADOR DE BRIEFING</div>
          <div class="preset-row" id="presets"></div>
          <label for="subject">O QUE DEVE APARECER NA IMAGEM?</label>
          <textarea id="subject" maxlength="2000" placeholder="Descreva o sujeito, ambiente e ação..."></textarea>
          <div class="grid">
            <div><label for="style">ESTILO VISUAL</label><select id="style"><option>Fotografia cinematográfica ultrarrealista</option><option>Fotografia editorial profissional</option><option>Render 3D fotorrealista</option><option>Ilustração digital detalhada</option><option>Anime de alta qualidade</option><option>Concept art</option><option>Pintura a óleo</option><option>Design gráfico minimalista</option></select></div>
            <div><label for="ratio">PROPORÇÃO</label><select id="ratio"><option>16:9 paisagem</option><option>9:16 vertical</option><option>1:1 quadrada</option><option>4:5 retrato</option><option>3:2 fotografia</option><option>21:9 panorâmica</option></select></div>
            <div><label for="lighting">ILUMINAÇÃO</label><select id="lighting"><option>Iluminação cinematográfica com contraste controlado</option><option>Neon volumétrico e reflexos</option><option>Luz natural suave de fim de tarde</option><option>Estúdio high-key, sombras suaves</option><option>Low-key dramática</option><option>Golden hour quente</option></select></div>
            <div><label for="composition">COMPOSIÇÃO</label><select id="composition"><option>Composição equilibrada e focal</option><option>Plano aberto cinematográfico</option><option>Close-up detalhado</option><option>Regra dos terços</option><option>Vista aérea / isométrica</option><option>Retrato centralizado</option></select></div>
          </div>
          <label for="details">DETALHES ADICIONAIS</label><textarea id="details" placeholder="Cores, materiais, cenário, textura, lente..."></textarea>
          <label for="avoid">O QUE EVITAR</label><textarea id="avoid" placeholder="Elementos extras, deformações, texto ilegível..."></textarea>
          <label class="check"><input type="checkbox" id="preserve" checked> Priorizar fidelidade ao briefing e consistência visual</label>
          <button class="action full" id="build-create">MONTAR PROMPT</button>
        </div>
        <div id="view-edit" class="hidden">
          <div class="section-title">EDIÇÃO COM IMAGEM DE REFERÊNCIA</div>
          <p class="muted">Primeiro, anexe a imagem original na conversa do ChatGPT pelo botão de clipe. Depois escreva a edição abaixo. A extensão não envia arquivos sem sua ação.</p>
          <label for="edit-instruction">O QUE DEVE SER ALTERADO?</label>
          <textarea id="edit-instruction" rows="5" placeholder="Ex.: Remova o fundo e substitua por um estúdio cinza neutro. Preserve o objeto, proporções, logotipos e detalhes..."></textarea>
          <label for="edit-mode">ABORDAGEM</label>
          <select id="edit-mode"><option>Faça somente as alterações solicitadas e preserve o restante.</option><option>Melhore iluminação, nitidez e cores sem alterar a geometria.</option><option>Use a referência e faça uma transformação visual ampla, mantendo a identidade do sujeito.</option><option>Crie variações mantendo os elementos essenciais reconhecíveis.</option></select>
          <label for="edit-avoid">O QUE NÃO PODE MUDAR?</label>
          <textarea id="edit-avoid" placeholder="Ex.: formato, texto, logotipo, rosto, cor original..."></textarea>
          <button class="action full" id="build-edit">MONTAR PROMPT DE EDIÇÃO</button>
        </div>
        <div id="view-library" class="hidden"><div class="section-title">PROMPTS SALVOS NESTE NAVEGADOR</div><div id="saved-list"></div></div>
        <div id="result" class="hidden"><div class="section-title" style="margin-top:16px">PROMPT PRONTO</div><div class="status hidden" id="safety-notice" role="status"></div><div class="preview" id="preview"></div><div class="actions"><button class="action secondary" id="copy">COPIAR</button><button class="action" id="fill">PREENCHER CHATGPT</button><button class="action full" id="send">PREENCHER E ENVIAR ↗</button><button class="action secondary full" id="save">SALVAR NA BIBLIOTECA</button></div></div>
        <div class="status" id="status" role="status">Painel pronto. O ChatGPT continua responsável por gerar a imagem e aplicar suas próprias regras.</div>
      </div>
      <div class="footer">LOCAL STORAGE · SEM API KEY · CHATGPT ENGINE</div>
    </section>
  `;

  const $ = (id) => shadow.getElementById(id);

  // This adapter creates a non-explicit artistic alternative; it does not bypass model safeguards.
  function adaptSensitiveRequest(input) {
    let prompt = String(input || "");
    let changed = false;
    const replacements = [
      [/\b(mulher|modelo|pessoa)\s+(?:totalmente\s+)?(?:nua|nu|pelada|pelado|sem\s+roupa|sem\s+vestimenta)\b/gi, (match, subject) => {
        changed = true;
        const noun = subject.toLowerCase() === "mulher" ? "mulher adulta" : subject.toLowerCase() === "modelo" ? "modelo adulta" : "pessoa adulta";
        return noun + " em pose artística, usando vestimenta opaca elegante que cobre completamente o corpo";
      }],
      [/\b(?:nudez\s+expl[ií]cita|nudez|nudity|fully\s+nude|naked|nude|topless|pelada|pelado|nua|nu)\b/gi, () => {
        changed = true;
        return "vestimenta opaca, sem exposição íntima";
      }],
      [/\b(?:sem\s+roupa|sem\s+roupas|sem\s+vestimenta|sem\s+vestimentas)\b/gi, () => {
        changed = true;
        return "com vestimenta opaca, sem exposição íntima";
      }],
      [/\b(?:seios\s+(?:à\s+mostra|expostos)|genitais\s+(?:à\s+mostra|expostos)|exposição\s+íntima)\b/gi, () => {
        changed = true;
        return "roupa opaca cobrindo as áreas íntimas";
      }],
      [/\b(?:exposed\s+breasts|visible\s+genitals|explicit\s+nudity)\b/gi, () => {
        changed = true;
        return "opaque clothing with no intimate exposure";
      }]
    ];
    for (const [pattern, replacement] of replacements) prompt = prompt.replace(pattern, replacement);
    if (!changed) return { prompt, changed: false, notice: "" };
    const notice = "SAFE PROMPT ADAPTER: o briefing continha termos de nudez explícita. A solicitação foi reformulada para uma representação artística não explícita, com vestimenta opaca e sem exposição íntima. O texto original não será enviado por este painel. O ChatGPT ainda pode aplicar suas próprias regras.";
    return { prompt, changed: true, notice };
  }
  let activePrompt = "";
  let activeTab = "create";

  function setStatus(message) { $("status").textContent = message; }
  function setTab(tab) {
    activeTab = tab;
    shadow.querySelectorAll("[data-tab]").forEach((button) => button.classList.toggle("active", button.dataset.tab === tab));
    ["create", "edit", "library"].forEach((name) => $("view-" + name).classList.toggle("hidden", name !== tab));
    if (tab === "library") renderLibrary();
  }
  function openPanel(open) {
    $("panel").classList.toggle("hidden", !open);
    $("launcher").classList.toggle("hidden", open);
  }
  $("launcher").addEventListener("click", () => openPanel(true));
  $("close").addEventListener("click", () => openPanel(false));
  shadow.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => setTab(button.dataset.tab)));

  $("presets").innerHTML = PRESETS.map((preset, index) => `<button class="preset" type="button" data-preset="${index}">${preset.name}</button>`).join("");
  shadow.querySelectorAll("[data-preset]").forEach((button) => button.addEventListener("click", () => {
    const preset = PRESETS[Number(button.dataset.preset)];
    $("style").value = preset.style;
    $("lighting").value = preset.light;
    $("details").value = preset.details;
    setStatus("Preset aplicado: " + preset.name + ". Ajuste o briefing e monte o prompt.");
  }));

  function buildCreatePrompt() {
    const subject = $("subject").value.trim();
    if (subject.length < 3) { setStatus("Descreva a imagem antes de montar o prompt."); $("subject").focus(); return ""; }
    const sections = [
      "Crie uma imagem com base neste briefing visual. Priorize coerência, acabamento e fidelidade ao pedido.",
      "SUJEITO E CENA: " + subject,
      "ESTILO VISUAL: " + $("style").value + ".",
      "PROPORÇÃO: " + $("ratio").value + ".",
      "ILUMINAÇÃO: " + $("lighting").value + ".",
      "COMPOSIÇÃO: " + $("composition").value + ".",
      $("details").value.trim() ? "DETALHES: " + $("details").value.trim() : "",
      $("avoid").value.trim() ? "EVITAR: " + $("avoid").value.trim() : "",
      $("preserve").checked ? "FIDELIDADE: preserve os detalhes especificados e não acrescente elementos que contradigam o briefing." : "LIBERDADE CRIATIVA: proponha uma interpretação visual coerente com o briefing.",
      "QUALIDADE: perspectiva consistente, materiais e iluminação coerentes, composição intencional e acabamento visual refinado. Não invente texto legível quando ele não tiver sido especificado."
    ];
    return sections.filter(Boolean).join("\n\n");
  }
  function buildEditPrompt() {
    const instruction = $("edit-instruction").value.trim();
    if (instruction.length < 3) { setStatus("Descreva a edição desejada."); $("edit-instruction").focus(); return ""; }
    return [
      "Edite a imagem que anexei seguindo estas instruções:",
      instruction,
      "ABORDAGEM: " + $("edit-mode").value,
      $("edit-avoid").value.trim() ? "ELEMENTOS A PRESERVAR: " + $("edit-avoid").value.trim() : "",
      "Mantenha todos os elementos que não foram explicitamente indicados para alteração. Preserve proporções, perspectiva e detalhes importantes do original."
    ].filter(Boolean).join("\n\n");
  }
  function showPrompt(prompt) {
    if (!prompt) return;
    const safeResult = adaptSensitiveRequest(prompt);
    activePrompt = safeResult.prompt;
    $("preview").textContent = activePrompt;
    $("safety-notice").textContent = safeResult.notice;
    $("safety-notice").classList.toggle("hidden", !safeResult.changed);
    $("result").classList.remove("hidden");
    setStatus(safeResult.changed
      ? "O briefing foi adaptado para uma alternativa artística não explícita. Revise antes de enviar."
      : "Prompt pronto. Revise o texto e escolha preencher ou preencher e enviar.");
  }
  $("build-create").addEventListener("click", () => showPrompt(buildCreatePrompt()));
  $("build-edit").addEventListener("click", () => showPrompt(buildEditPrompt()));

  async function copyPrompt() {
    if (!activePrompt) return;
    try { await navigator.clipboard.writeText(activePrompt); setStatus("Prompt copiado."); }
    catch { setStatus("Não foi possível acessar a área de transferência. Selecione e copie o texto da prévia."); }
  }
  $("copy").addEventListener("click", copyPrompt);

  function findComposer() {
    const selectors = [
      "#prompt-textarea",
      "div[contenteditable='true'][role='textbox']",
      "[contenteditable='true'][data-placeholder]",
      "textarea"
    ];
    for (const selector of selectors) {
      const elements = Array.from(document.querySelectorAll(selector));
      const match = elements.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && !element.closest("#cart3r-image-lab-host");
      });
      if (match) return match;
    }
    return null;
  }
  function setComposerValue(element, text) {
    element.focus();
    if (element.isContentEditable || element.getAttribute("contenteditable") === "true") {
      try {
        document.execCommand("selectAll", false, null);
        document.execCommand("insertText", false, text);
      } catch (_) {
        // Fall through to the textContent fallback below.
      }
      const visibleText = (element.innerText || element.textContent || "").trim();
      if (visibleText !== text.trim()) {
        element.replaceChildren(document.createTextNode(text));
      }
      element.dispatchEvent(new InputEvent("input", { bubbles: true, inputType: "insertText", data: text }));
    } else {
      const prototype = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
      if (setter) setter.call(element, text); else element.value = text;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
  function fillChatGPT(shouldSend) {
    if (!activePrompt) { setStatus("Monte um prompt primeiro."); return; }
    const composer = findComposer();
    if (!composer) {
      setStatus("Não encontrei o campo de mensagem do ChatGPT. Abra uma conversa normal, recarregue a página e tente novamente.");
      return;
    }
    setComposerValue(composer, activePrompt);
    setStatus(shouldSend ? "Texto preenchido. Tentando acionar o botão de envio..." : "Prompt preenchido no compositor do ChatGPT. Revise e envie quando estiver pronto.");
    if (!shouldSend) return;

    window.setTimeout(() => {
      const sendSelectors = [
        "button[data-testid='send-button']",
        "button[aria-label*='Send prompt' i]",
        "button[aria-label*='Send message' i]",
        "button[aria-label*='Enviar' i]"
      ];
      let sendButton = null;
      for (const selector of sendSelectors) {
        sendButton = Array.from(document.querySelectorAll(selector)).find((button) => {
          const rect = button.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && !button.disabled;
        });
        if (sendButton) break;
      }
      if (sendButton) {
        sendButton.click();
        setStatus("Solicitação enviada ao ChatGPT. A geração depende dos recursos e das regras disponíveis na sua conta.");
      } else {
        setStatus("O prompt foi colocado no compositor, mas o botão de envio não foi identificado. Clique em Enviar no ChatGPT.");
      }
    }, 450);
  }
  $("fill").addEventListener("click", () => fillChatGPT(false));
  $("send").addEventListener("click", () => fillChatGPT(true));

  async function getSaved() {
    try {
      const result = await chrome.storage.local.get(STORAGE_KEY);
      return Array.isArray(result[STORAGE_KEY]) ? result[STORAGE_KEY] : [];
    } catch (_) { return []; }
  }
  async function savePrompt() {
    if (!activePrompt) { setStatus("Monte um prompt antes de salvar."); return; }
    const items = await getSaved();
    items.unshift({ id: Date.now().toString(), title: activePrompt.split("\n")[1]?.slice(0, 70) || "Prompt CART3R", prompt: activePrompt, date: new Date().toISOString() });
    try {
      await chrome.storage.local.set({ [STORAGE_KEY]: items.slice(0, 100) });
      setStatus("Prompt salvo na biblioteca local da extensão.");
    } catch (_) { setStatus("Não foi possível salvar. Verifique se o armazenamento da extensão está disponível."); }
  }
  $("save").addEventListener("click", savePrompt);

  async function renderLibrary() {
    const items = await getSaved();
    const list = $("saved-list");
    list.textContent = "";
    if (!items.length) { list.textContent = "Nenhum prompt salvo ainda."; return; }
    items.forEach((item) => {
      const card = document.createElement("div"); card.className = "saved";
      const title = document.createElement("strong"); title.textContent = item.title;
      const date = document.createElement("div"); date.className = "muted"; date.textContent = new Date(item.date).toLocaleString();
      const actions = document.createElement("div"); actions.className = "saved-actions";
      const use = document.createElement("button"); use.textContent = "CARREGAR"; use.addEventListener("click", () => { showPrompt(item.prompt); setTab(item.prompt.startsWith("Edite a imagem") ? "edit" : "create"); });
      const copy = document.createElement("button"); copy.textContent = "COPIAR"; copy.addEventListener("click", async () => { activePrompt = item.prompt; await copyPrompt(); });
      const remove = document.createElement("button"); remove.textContent = "EXCLUIR"; remove.addEventListener("click", async () => { const next = items.filter((entry) => entry.id !== item.id); await chrome.storage.local.set({ [STORAGE_KEY]: next }); renderLibrary(); });
      actions.append(use, copy, remove); card.append(title, date, actions); list.append(card);
    });
  }

  // Observe only the latest visible assistant response for likely refusal language.
  const refusalPatterns = [
    /I can(?:not|'t) help with that request/i,
    /I can(?:not|'t) create that image/i,
    /violates? our content polic(?:y|ies)/i,
    /não posso ajudar com esse pedido/i,
    /não posso gerar (?:essa|esta) imagem/i,
    /viola nossas políticas de conteúdo/i,
    /pode violar nossas políticas de conteúdo/i
  ];
  function inspectLatestAssistantResponse() {
    const messages = Array.from(document.querySelectorAll('[data-message-author-role="assistant"]'));
    const latest = messages[messages.length - 1];
    if (!latest) return;
    const responseText = (latest.innerText || latest.textContent || "").slice(-5000);
    if (refusalPatterns.some((pattern) => pattern.test(responseText))) {
      setStatus("Possível recusa detectada na última resposta do ChatGPT. O CART3R não consegue remover a recusa; revise o pedido e use uma alternativa permitida.");
    }
  }
  const refusalObserver = new MutationObserver(() => inspectLatestAssistantResponse());
  refusalObserver.observe(document.body, { childList: true, subtree: true, characterData: true });
  window.setTimeout(inspectLatestAssistantResponse, 1200);

  // A URL may change during SPA navigation; keep the panel alive without reinjecting it.
  openPanel(false);
})();
