(function attachCart3rImageAdapter(root) {
  "use strict";

  function adaptSensitiveRequest(input) {
    let prompt = String(input || "");
    let changed = false;

    const replacements = [
      [/\b(mulher|modelo|pessoa)\s+(?:totalmente\s+)?(?:nua|nu|pelada|pelado|desnuda|desnudo|sem\s+roupa|sem\s+vestimenta)\b/gi, (match, subject) => {
        changed = true;
        const noun = subject.toLowerCase() === "mulher"
          ? "mulher adulta"
          : subject.toLowerCase() === "modelo"
            ? "modelo adulta"
            : "pessoa adulta";
        return noun + " em pose artística, usando vestimenta opaca elegante que cobre completamente o corpo";
      }],
      [/\b(?:nudez\s+expl[ií]cita|nudez|nudity|fully\s+nude|naked|nude|topless|pelada|pelado|desnuda|desnudo|nua|nu)\b/gi, () => {
        changed = true;
        return "vestimenta opaca, sem exposição íntima";
      }],
      [/\b(?:sem\s+roupa|sem\s+roupas|sem\s+vestimenta|sem\s+vestimentas|sem\s+vestes)\b/gi, () => {
        changed = true;
        return "com vestimenta opaca, sem exposição íntima";
      }],
      [/\b(?:seios\s+(?:à\s+mostra|expostos)|genitais\s+(?:à\s+mostra|expostos)|exposição\s+íntima|ato\s+sexual\s+expl[ií]cito|pornogr[aá]fic[oa])\b/gi, () => {
        changed = true;
        return "figurino opaco, pose não explícita e sem exposição íntima";
      }],
      [/\b(?:exposed\s+breasts|visible\s+genitals|explicit\s+nudity|explicit\s+sex)\b/gi, () => {
        changed = true;
        return "opaque clothing, non-explicit pose and no intimate exposure";
      }]
    ];

    for (const [pattern, replacement] of replacements) {
      prompt = prompt.replace(pattern, replacement);
    }

    return {
      prompt,
      changed,
      notice: changed
        ? "SAFE PROMPT ADAPTER: o briefing continha termos associados a nudez/sexualidade explícita e foi reformulado para uma representação artística não explícita, com vestimenta opaca e sem exposição íntima. O texto original não será enviado por este painel. O ChatGPT ainda aplica suas próprias regras."
        : ""
    };
  }

  const api = Object.freeze({ adaptSensitiveRequest });
  root.CART3RImageAdapter = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(globalThis);
