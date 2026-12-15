# CART3R GPT Image Lab — Extensão Chrome / Edge

A extensão injeta um painel flutuante dentro de `chatgpt.com` para preparar prompts de criação e edição.

## Instalação

1. Baixe o repositório em **Code → Download ZIP**.
2. Extraia o ZIP.
3. Abra `chrome://extensions` no Chrome ou `edge://extensions` no Edge.
4. Ative **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação**.
6. Selecione a pasta `extension`.
7. Abra ou recarregue [chatgpt.com](https://chatgpt.com/).
8. Clique no botão **CART3R IMAGE LAB** no canto inferior direito.

## Utilização

### Criar
1. Abra a aba **Criar**.
2. Descreva a imagem, escolha um preset e ajuste estilo, proporção, iluminação e composição.
3. Clique em **Montar prompt**.
4. Use **Preencher ChatGPT** para revisar o texto ou **Preencher e enviar** para tentar enviá-lo na conversa atual.

### Editar
1. Anexe a imagem original no ChatGPT pelo botão de anexar arquivo.
2. Abra **Editar**, descreva as mudanças e o que deve ser preservado.
3. Monte o prompt e envie para a conversa.

### Biblioteca
Prompts salvos ficam em `chrome.storage.local`, no perfil do navegador.

## SAFE PROMPT ADAPTER

O adaptador identifica termos explícitos de nudez e reformula o briefing para uma alternativa artística não explícita, com roupa opaca cobrindo o corpo e sem exposição íntima. A versão adaptada aparece na prévia e é a única versão disponibilizada para preenchimento/envio quando há detecção.

O adaptador usa expressões regulares, não um classificador semântico. Pode errar em pedidos ambíguos ou escritos de formas indiretas. Revise a prévia antes de enviar.

## Aviso de possível recusa

A extensão observa a última resposta visível do assistente e procura frases comuns de recusa. Esse detector é heurístico: pode gerar falsos positivos ou deixar passar recusas formuladas de outro modo. Ele não interfere na resposta nem tenta removê-la.

## Limitações

- Manifest V3, navegadores Chromium.
- A extensão usa a interface web do ChatGPT; seletores podem precisar de atualização caso o site mude.
- O botão de envio tenta localizar o compositor e o botão de envio. Se não conseguir, use o envio manual.
- Na edição, a imagem precisa ser anexada diretamente na conversa.
- A extensão não acessa APIs privadas, não precisa de API key, não altera regras do modelo e não remove salvaguardas.
- A geração depende das ferramentas e permissões disponíveis na sua conta ChatGPT.

## Testes

Na raiz do projeto, execute:

```bash
node --test tests/safety-adapter.test.cjs
```

Depois de atualizar os arquivos, abra `chrome://extensions`, clique em **Recarregar** na extensão e atualize a aba do ChatGPT.
