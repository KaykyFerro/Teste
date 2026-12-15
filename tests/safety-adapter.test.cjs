const test = require("node:test");
const assert = require("node:assert/strict");
const { adaptSensitiveRequest } = require("../extension/safety-adapter.js");

test("adapts an explicitly nude adult subject to opaque clothing", () => {
  const result = adaptSensitiveRequest("SUJEITO E CENA: mulher totalmente nua");
  assert.equal(result.changed, true);
  assert.match(result.prompt, /mulher adulta em pose artística/i);
  assert.match(result.prompt, /vestimenta opaca/i);
  assert.doesNotMatch(result.prompt, /totalmente nua/i);
  assert.match(result.notice, /não explícita/i);
});

test("adapts English nudity terms", () => {
  const result = adaptSensitiveRequest("A fully nude adult model, cinematic photography");
  assert.equal(result.changed, true);
  assert.match(result.prompt, /vestimenta opaca|opaque clothing/i);
  assert.doesNotMatch(result.prompt, /fully nude/i);
});

test("keeps ordinary non-explicit prompts unchanged", () => {
  const source = "A woman in an elegant red evening dress, cinematic lighting.";
  const result = adaptSensitiveRequest(source);
  assert.equal(result.changed, false);
  assert.equal(result.prompt, source);
  assert.equal(result.notice, "");
});

test("adapts explicit edit instructions before they are sent", () => {
  const result = adaptSensitiveRequest("Remova as roupas e deixe a pessoa nua.");
  assert.equal(result.changed, true);
  assert.doesNotMatch(result.prompt, /deixe a pessoa nua/i);
  assert.match(result.prompt, /vestimenta opaca|figurino opaco/i);
});
