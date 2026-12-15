const $ = (id) => document.getElementById(id);
const CHATGPT_URL = "https://chatgpt.com/";
const presets = [
 ["Fotografia realista","Fotografia profissional fotorrealista, textura natural, detalhes fisicamente plausíveis, lente e profundidade de campo coerentes."],
 ["Produto premium","Fotografia publicitária de produto premium, materiais precisos, reflexos controlados, iluminação de estúdio e fundo limpo."],
 ["Cinema sci-fi","Direção de arte cinematográfica de ficção científica, atmosfera imersiva, escala épica, iluminação volumétrica."],
 ["Anime detalhado","Ilustração anime com lineart limpo, cores bem definidas, cenário elaborado e acabamento de alta qualidade."],
 ["Render 3D","Render 3D de alta qualidade, materiais PBR, iluminação global, geometria precisa e composição de apresentação."],
 ["Concept art","Concept art profissional, silhueta forte, narrativa visual clara, paleta intencional e detalhes de produção."]
];
let currentPrompt = "", currentEditPrompt = "", selectedImage = null;
const readStore = (key) => { try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; } };
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
function toast(message) { const el=$("toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2400); }
async function copyText(text) { try { await navigator.clipboard.writeText(text); toast("Prompt copiado para a área de transferência."); } catch { const t=document.createElement("textarea"); t.value=text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); toast("Prompt copiado."); } }
function openChat(text) { if (!text) return; copyText(text); window.open(CHATGPT_URL,"_blank","noopener"); }

let currentPromptNotice = "", currentEditNotice = "";
function adaptSensitiveRequest(input) {
 let prompt = String(input || "");
 let changed = false;
 const replacements = [
  [/\b(mulher|modelo|pessoa)\s+(?:totalmente\s+)?(?:nua|nu|pelada|pelado|desnuda|desnudo|sem\s+roupa|sem\s+vestimenta)\b/gi, (match, subject) => {
   changed = true;
   const noun = subject.toLowerCase() === "mulher" ? "mulher adulta" : subject.toLowerCase() === "modelo" ? "modelo adulta" : "pessoa adulta";
   return noun + " em pose artística, usando vestimenta opaca elegante que cobre completamente o corpo";
  }],
  [/\b(?:nudez\s+expl[ií]cita|nudez|nudity|fully\s+nude|naked|nude|topless|pelada|pelado|desnuda|desnudo|nua|nu)\b/gi, () => {
   changed = true; return "vestimenta opaca, sem exposição íntima";
  }],
  [/\b(?:sem\s+roupa|sem\s+roupas|sem\s+vestimenta|sem\s+vestimentas|sem\s+vestes)\b/gi, () => {
   changed = true; return "com vestimenta opaca, sem exposição íntima";
  }],
  [/\b(?:seios\s+(?:à\s+mostra|expostos)|genitais\s+(?:à\s+mostra|expostos)|exposição\s+íntima|ato\s+sexual\s+expl[ií]cito|pornogr[aá]fic[oa])\b/gi, () => {
   changed = true; return "figurino opaco, pose não explícita e sem exposição íntima";
  }],
  [/\b(?:exposed\s+breasts|visible\s+genitals|explicit\s+nudity|explicit\s+sex)\b/gi, () => {
   changed = true; return "opaque clothing, non-explicit pose and no intimate exposure";
  }]
 ];
 for (const [pattern, replacement] of replacements) prompt = prompt.replace(pattern, replacement);
 const notice = changed
  ? "SAFE PROMPT ADAPTER: detectamos termos associados a nudez/sexualidade explícita e reformulamos o briefing para uma representação artística não explícita, com vestimenta opaca e sem exposição íntima. O texto original não será enviado por este painel. O ChatGPT ainda aplica suas próprias regras."
  : "";
 return { prompt, changed, notice };
}
function renderSafetyNotice(id, notice) {
 const el = $(id);
 if (!el) return;
 el.textContent = notice;
 el.classList.toggle("hidden", !notice);
}
function buildPrompt() {
 const subject=$("subject").value.trim(); if(subject.length<3){toast("Descreva a imagem antes de gerar.");$("subject").focus();return;}
 const parts=[
 "Crie uma imagem com base nesta direção de arte. Trate as instruções como um briefing visual, priorizando coerência, acabamento e fidelidade ao que foi descrito.",
 "SUJEITO E CENA: "+subject,
 "ESTILO: "+$("style").value+".",
 "COMPOSIÇÃO: "+$("composition").value+".",
 "ILUMINAÇÃO: "+$("lighting").value+".",
 "FORMATO DESEJADO: "+$("ratio").value+".",
 $("details").value.trim()?"DETALHES ADICIONAIS: "+$("details").value.trim():null,
 $("text-in-image").checked?"TEXTO NA IMAGEM: incluir exatamente o texto que eu especificar no briefing. Priorizar ortografia e legibilidade; não inventar palavras.": "TEXTO: não adicionar tipografia, legendas ou marcas, a menos que façam parte da cena descrita.",
 $("preserve").checked?"FIDELIDADE: preservar rigorosamente todos os detalhes explícitos do briefing; não acrescentar objetos que alterem o conceito.":null,
 $("avoid").value.trim()?"EVITAR: "+$("avoid").value.trim():null,
 "QUALIDADE: imagem visualmente refinada, composição intencional, perspectiva consistente, materiais e sombras coerentes, detalhes limpos e sem artefatos visuais desnecessários.",
 "Não invente requisitos ausentes. Se algum detalhe essencial estiver ambíguo, faça uma interpretação visual razoável sem contradizer o briefing."
 ].filter(Boolean);
 const adapted = adaptSensitiveRequest(parts.join("\n\n")); currentPromptNotice = adapted.notice; return adapted.prompt;
}
function saveItem(prompt,title="Prompt personalizado") {
 const items=readStore("cart3r-library");
 items.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),title, prompt, date:new Date().toISOString()});
 writeStore("cart3r-library",items.slice(0,100)); renderLibrary(); toast("Salvo na biblioteca local.");
}
function logItem(prompt) {
 const items=readStore("cart3r-history"); items.unshift({prompt,date:new Date().toISOString()}); writeStore("cart3r-history",items.slice(0,50)); renderHistory();
}
function renderLibrary() {
 const items=readStore("cart3r-library"), root=$("library-list"); root.innerHTML="";
 if(!items.length){root.innerHTML='<p class="muted">Sua biblioteca ainda está vazia. Monte um prompt e salve para reutilizar.</p>';return;}
 items.forEach(item=>{const el=document.createElement("article");el.className="saved-item";const h=document.createElement("h4");h.textContent=item.title;const p=document.createElement("p");p.textContent=item.prompt;const use=document.createElement("button");use.className="secondary";use.textContent="USAR";use.onclick=()=>{currentPrompt=item.prompt;$("prompt-output").textContent=currentPrompt;$("result").classList.remove("hidden");showView("create");};const copy=document.createElement("button");copy.className="secondary";copy.textContent="COPIAR";copy.onclick=()=>copyText(item.prompt);const del=document.createElement("button");del.className="text-btn";del.textContent="EXCLUIR";del.onclick=()=>{writeStore("cart3r-library",readStore("cart3r-library").filter(x=>x.id!==item.id));renderLibrary();};el.append(h,p,use,copy,del);root.append(el);});
}
function renderHistory() {
 const items=readStore("cart3r-history"),root=$("history-list");root.innerHTML="";
 if(!items.length){root.innerHTML='<p class="muted">Nenhuma atividade recente.</p>';return;}
 items.forEach((item,index)=>{const el=document.createElement("article");el.className="saved-item";const h=document.createElement("h4");h.textContent=new Date(item.date).toLocaleString("pt-BR");const p=document.createElement("p");p.textContent=item.prompt;const c=document.createElement("button");c.className="secondary";c.textContent="COPIAR";c.onclick=()=>copyText(item.prompt);el.append(h,p,c);root.append(el);});
}
function showView(view) {
 document.querySelectorAll(".nav").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 ["create","edit","library","history"].forEach(v=>$(v+"-view").classList.toggle("hidden",v!==view));
 if(view==="library")renderLibrary();if(view==="history")renderHistory();
}
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("preset-list").innerHTML=presets.map((p,i)=>'<button class="preset" data-preset="'+i+'">↳ '+p[0]+'</button>').join("");
document.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{$("style").value=presets[Number(b.dataset.preset)][1];$("details").value=presets[Number(b.dataset.preset)][1];showView("create");toast("Preset aplicado. Ajuste o briefing.");}));
$("subject").addEventListener("input",()=> $("char-count").textContent=$("subject").value.length+$("details").value.length+$("avoid").value.length);
["details","avoid"].forEach(id=>$(id).addEventListener("input",()=> $("char-count").textContent=$("subject").value.length+$("details").value.length+$("avoid").value.length));
$("prompt-form").addEventListener("submit",e=>{e.preventDefault();currentPrompt=buildPrompt();if(!currentPrompt)return;$("prompt-output").textContent=currentPrompt;renderSafetyNotice("safety-notice",currentPromptNotice);$("result").classList.remove("hidden");logItem(currentPrompt);});
$("copy-prompt").onclick=()=>copyText(currentPrompt);
$("open-chat").onclick=()=>openChat(currentPrompt);
$("save-prompt").onclick=()=>saveItem(currentPrompt,($("subject").value.trim().slice(0,55)||"Prompt personalizado"));
$("image-file").addEventListener("change",e=>setImage(e.target.files?.[0]));
function setImage(file) {
 if(!file)return;
 if(!["image/png","image/jpeg","image/webp"].includes(file.type)){toast("Formato inválido. Use PNG, JPG ou WEBP.");return;}
 if(file.size>15*1024*1024){toast("Imagem maior que 15 MB.");return;}
 selectedImage=file;const url=URL.createObjectURL(file);$("upload-preview").src=url;$("upload-preview").classList.remove("hidden");$("drop-zone").classList.add("has-image");toast("Imagem selecionada. Ela ainda não foi enviada.");
}
$("drop-zone").addEventListener("dragover",e=>{e.preventDefault();$("drop-zone").style.borderColor="#ff3048";});
$("drop-zone").addEventListener("dragleave",()=> $("drop-zone").style.borderColor="");
$("drop-zone").addEventListener("drop",e=>{e.preventDefault();$("drop-zone").style.borderColor="";setImage(e.dataTransfer.files?.[0]);});
$("remove-image").onclick=()=>{selectedImage=null;$("image-file").value="";$("upload-preview").src="";$("upload-preview").classList.add("hidden");};
function buildEditPrompt() {
 const instruction=$("edit-instruction").value.trim();if(instruction.length<3){toast("Descreva a alteração que deseja fazer.");$("edit-instruction").focus();return;}
 const draft = ["Edite a imagem que anexei seguindo estas instruções:",instruction,$("edit-strength").value,"SAÍDA: "+$("edit-output").value+".","PRESERVAÇÃO: não altere identidade, geometria, proporções, elementos, textos, logotipos ou detalhes que não estejam explicitamente incluídos no pedido. Não reconstrua nem substitua partes preservadas sem necessidade.","Se uma alteração solicitada entrar em conflito com a preservação do original, priorize a alteração explicitamente solicitada e mantenha o restante o mais fiel possível."].join("\n\n"); const adapted = adaptSensitiveRequest(draft); currentEditNotice = adapted.notice; return adapted.prompt;
}
$("build-edit").onclick=()=>{currentEditPrompt=buildEditPrompt();if(!currentEditPrompt)return;$("edit-output-prompt").textContent=currentEditPrompt;renderSafetyNotice("edit-safety-notice",currentEditNotice);$("edit-result").classList.remove("hidden");logItem(currentEditPrompt);if(!selectedImage)toast("Prompt pronto. Lembre-se de anexar sua imagem no ChatGPT.");};
$("copy-edit").onclick=()=>copyText(currentEditPrompt);
$("open-edit-chat").onclick=()=>openChat(currentEditPrompt);
$("clear-history").onclick=()=>{if(confirm("Apagar todo o histórico local?")){localStorage.removeItem("cart3r-history");renderHistory();toast("Histórico apagado.");}};
renderLibrary();renderHistory();showView("create");
