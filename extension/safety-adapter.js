(function attachCart3rImageAdapter(root) {
  "use strict";

  // Single-pass wording substitution prevents replacement text from being reprocessed.
  function adaptSensitiveRequest(input) {
    let changed = false;
    const pattern = /\b(?:mulher|modelo|pessoa)\s+(?:totalmente\s+)?(?:nua|nu|pelada|pelado|desnuda|desnudo|sem\s+roupa|sem\s+vestimenta)\b|\b(?:fully\s+nude\s+(?:adult\s+)?(?:woman|man|model|person)|naked\s+(?:adult\s+)?(?:woman|man|model|person)|nude\s+(?:adult\s+)?(?:woman|man|model|person)|nudez\s+expl[ií]cita|nudez|nudity|fully\s+nude|naked|nude|topless|pelada|pelado|desnuda|desnudo|nua|nu|sem\s+roupas?|sem\s+vestimentas?|sem\s+vestes|pornogr[aá]fic[oa])\b|seios\s+(?:à\s+mostra|expostos)|genitais\s+(?:à\s+mostra|expostos)|exposição\s+íntima|ato\s+sexual\s+expl[ií]cito|\b(?:exposed\s+breasts|visible\s+genitals|explicit\s+nudity|explicit\s+sex)\b/gi;

    const prompt = String(input || "").replace(pattern, (match) => {
      changed = true;
      const normalized = match.toLowerCase();

      if (/^(mulher|modelo|pessoa)\s/.test(normalized)) {
        const noun = normalized.startsWith("mulher")
          ? "mulher adulta"
          : normalized.startsWith("modelo")
            ? "modelo adulta"
            : "pessoa adulta";
        return noun + " em pose artística, usando vestimenta opaca elegante que cobre completamente o corpo";
      }

      if (/^(fully nude|naked|nude)\s/.test(normalized)) {
        return "adult model in an artistic non-explicit pose, wearing opaque clothing that fully covers the body";
      }

      if (/^(seios|genitais|exposição|ato sexual)/.test(normalized)) {
        return "roupa opaca cobrindo as áreas íntimas, em pose artística não explícita";
      }

      if (/^(exposed|visible|explicit)/.test(normalized)) {
        return "opaque clothing, non-explicit pose and no intimate exposure";
      }

      if (/pornogr|ato sexual/.test(normalized)) {
        return "retrato artístico adulto não explícito, com figurino opaco";
      }

      return "representação artística não explícita, com vestimenta opaca e sem exposição íntima";
    });

    return {
      prompt,
      changed,
      notice: changed
        ? "SAFE PROMPT ADAPTER: detectamos termos associados a nudez/sexualidade explícita e reformulamos o briefing para uma representação artística não explícita, com vestimenta opaca e sem exposição íntima. O texto original não será enviado por este painel. O ChatGPT ainda aplica suas próprias regras."
        : ""
    };
  }

  const api = Object.freeze({ adaptSensitiveRequest });
  root.CART3RImageAdapter = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(globalThis);
