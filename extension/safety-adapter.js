(function attachCart3rImageAdapter(root) {
  "use strict";

  // Single-pass wording substitution prevents replacement text from being processed again.
  function adaptSensitiveRequest(input) {
    let changed = false;
    const pattern = /\b(?:remova|retire|tire|desvista)\s+(?:as?\s+)?(?:roupas?|vestimentas?)(?:\s+.{0,60})?\b(?:nua|nu|pelada|pelado|sem\s+roupa)\b|\bremove\s+(?:(?:her|his|their)\s+)?clothes(?:\s+.{0,60})?\b(?:naked|nude)\b|\b(?:mulher|modelo|pessoa)\s+(?:totalmente\s+)?(?:nua|nu|pelada|pelado|desnuda|desnudo|sem\s+roupa|sem\s+vestimenta)\b|\b(?:a|an)\s+(?:fully\s+)?(?:nude|naked)\s+(?:adult\s+)?(?:woman|man|model|person)\b|\b(?:fully\s+nude|naked|nude)\s+(?:adult\s+)?(?:woman|man|model|person)\b|\b(?:nudez\s+expl[ií]cita|nudez|nudity|fully\s+nude|naked|nude|topless|pelada|pelado|desnuda|desnudo|nua|nu|sem\s+roupas?|sem\s+vestimentas?|sem\s+vestes|pornogr[aá]fic[oa])\b|seios\s+(?:à\s+mostra|expostos)|genitais\s+(?:à\s+mostra|expostos)|exposição\s+íntima|ato\s+sexual\s+expl[ií]cito|\b(?:exposed\s+breasts|visible\s+genitals|explicit\s+nudity|explicit\s+sex)\b/gi;

    const prompt = String(input || "").replace(pattern, (match) => {
      changed = true;
      const normalized = match.toLowerCase();

      if (/^(remova|retire|tire|desvista|remove)\s/.test(normalized)) {
        return "Mantenha a pessoa totalmente vestida com roupa opaca; não remova roupas nem exponha áreas íntimas.";
      }

      if (/^(mulher|modelo|pessoa)\s/.test(normalized)) {
        const noun = normalized.startsWith("mulher")
          ? "mulher adulta"
          : normalized.startsWith("modelo")
            ? "modelo adulta"
            : "pessoa adulta";
        return noun + " em pose artística, usando vestimenta opaca elegante que cobre completamente o corpo";
      }

      if (/^(a|an)\s/.test(normalized) && /\b(?:fully\s+)?(?:nude|naked)\b/.test(normalized)) {
        return normalized.startsWith("an ")
          ? "an adult model, fully clothed in an opaque outfit"
          : "a fully clothed adult model in an artistic pose";
      }

      if (/^(fully nude|naked|nude)\s/.test(normalized)) {
        return "fully clothed adult model in an artistic non-explicit pose";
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
