# CART3R // GPT IMAGE LAB

Painel de direção de arte e construção de prompts para trabalhar com a geração de imagens do ChatGPT.

## Instalação recomendada: extensão Chrome / Edge

1. Baixe o repositório por **Code → Download ZIP** e extraia o arquivo.
2. Abra `chrome://extensions` (Chrome) ou `edge://extensions` (Edge).
3. Ative **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta `extension` dentro do projeto.
6. Abra ou recarregue [chatgpt.com](https://chatgpt.com/).
7. Clique no botão **CART3R IMAGE LAB** no canto inferior direito.

Guia detalhado: [extension/README.md](extension/README.md).

## Recursos

- Painel flutuante dentro da interface web do ChatGPT.
- Criação de prompts com presets, composição, iluminação e proporção.
- Instruções de edição para imagens anexadas diretamente na conversa.
- Preencher o compositor ou tentar enviar a mensagem atual.
- Biblioteca local de prompts.
- **SAFE PROMPT ADAPTER** compartilhado entre extensão e versão web: identifica expressões explícitas de nudez e as reformula para uma alternativa artística não explícita, com vestimenta opaca e sem exposição íntima.
- Detector heurístico de possíveis respostas de recusa na última mensagem visível do assistente.

## SAFE PROMPT ADAPTER

Quando o briefing contém termos como “mulher totalmente nua”, o painel substitui essa formulação por uma descrição artística coberta. A adaptação fica visível antes do envio. O texto original não é encaminhado pelo painel quando essa regra é acionada.

O adaptador é uma transformação textual simples, não um classificador de segurança: pode produzir falsos positivos ou deixar passar formulações indiretas. O ChatGPT mantém integralmente suas regras, e nenhuma ferramenta do projeto remove recusas ou garante geração.

## Versão web independente

Abra `index.html` localmente ou publique pelo GitHub Pages. A versão web usa `extension/safety-adapter.js`, o mesmo módulo de adaptação utilizado pela extensão.

## Testes

Com Node.js instalado, execute:

```bash
node --test tests/safety-adapter.test.cjs
```

Os testes cobrem adaptação de pedidos explícitos, termos equivalentes em inglês, prompts comuns e instruções de edição.

## Limites e privacidade

- Não há backend, chave de API ou acesso a endpoints privados do ChatGPT.
- A geração ocorre no próprio ChatGPT e depende da disponibilidade da conta/sessão.
- A extensão depende do DOM do ChatGPT; alterações na interface podem exigir atualização dos seletores.
- A detecção de recusa é heurística e serve apenas como aviso visual.
- A biblioteca é armazenada localmente no navegador.
- Nenhum componente altera políticas, remove salvaguardas ou garante aceitação de uma solicitação.

## Arquivos

- `extension/manifest.json`: Manifest V3.
- `extension/content.js`: interface e integração com o compositor.
- `extension/safety-adapter.js`: módulo compartilhado de adaptação.
- `extension/README.md`: instalação da extensão.
- `index.html`, `styles.css`, `app.js`: versão web independente.
- `tests/safety-adapter.test.cjs`: testes unitários.

## Licença

MIT. Consulte [LICENSE](LICENSE).
