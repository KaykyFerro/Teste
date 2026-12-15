# CART3R // GPT IMAGE LAB

Painel de direção de arte para trabalhar com o **gerador de imagens dentro do ChatGPT**.

## Instalação recomendada: extensão Chrome / Edge

A extensão injeta o CART3R como um painel flutuante dentro de `chatgpt.com`. Assim você não precisa alternar entre o site de prompts e o ChatGPT.

1. Baixe o repositório em **Code → Download ZIP**.
2. Extraia o ZIP em uma pasta permanente.
3. Abra `chrome://extensions` no Chrome ou `edge://extensions` no Edge.
4. Ative **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação**.
6. Selecione a pasta `extension` dentro do projeto extraído.
7. Abra ou recarregue [https://chatgpt.com/](https://chatgpt.com/).
8. Clique no botão **CART3R IMAGE LAB** no canto inferior direito.

O guia completo está em [extension/README.md](extension/README.md).

## Como usar no ChatGPT

### Criar imagem
1. Abra **Criar** no painel CART3R.
2. Escreva o que deseja gerar e escolha estilo, proporção, iluminação e composição.
3. Clique em **Montar prompt**.
4. Clique em **Preencher ChatGPT** para revisar a solicitação, ou em **Preencher e enviar** para enviar na conversa atual.

### Editar imagem
1. Anexe a imagem original na conversa do ChatGPT usando o botão de anexar arquivo.
2. Abra **Editar** no painel CART3R.
3. Descreva as alterações e os elementos que precisam ser preservados.
4. Clique em **Montar prompt** e escolha preencher ou enviar.

### Biblioteca
Salve instruções que deseja reutilizar. A biblioteca é armazenada localmente pelo navegador e não é enviada para um servidor deste projeto.

## Versão web alternativa

O projeto também inclui um construtor web independente em `index.html`. Ele funciona localmente e pode ser hospedado no GitHub Pages, mas não se injeta na conversa do ChatGPT. Para integração dentro da interface, use a extensão.

## Arquivos principais

- `extension/manifest.json`: Manifest V3 e permissões da extensão.
- `extension/content.js`: painel flutuante, presets, editor, biblioteca e integração com o compositor do ChatGPT.
- `extension/README.md`: instalação e solução de problemas da extensão.
- `index.html`, `styles.css`, `app.js`: versão web independente.

## Compatibilidade, privacidade e limites

- Extensão Manifest V3 para Chrome e Edge baseados em Chromium.
- A extensão atua na interface web do ChatGPT e depende dos elementos do compositor. Se a interface do ChatGPT mudar, os seletores podem precisar de atualização.
- **Preencher e enviar** tenta localizar o botão de envio da interface atual. Se não conseguir, o texto permanece no compositor para envio manual.
- Na edição, o arquivo deve ser anexado diretamente na conversa. O painel não envia imagens por conta própria.
- O gerador de imagens é o do ChatGPT e depende dos recursos disponíveis na conta/sessão.
- Não há API key, backend ou servidor externo neste projeto.
- A extensão não altera o modelo, não remove salvaguardas, não contorna recusas e não garante que todo pedido será aceito ou produzido exatamente como descrito.
- Prompts e biblioteca são armazenados no navegador. A solicitação só é enviada ao ChatGPT quando você aciona o envio.

## Verificação

O Manifest JSON e a sintaxe JavaScript foram verificados. A interação final precisa ser testada no Chrome/Edge com uma sessão real do ChatGPT, pois o compositor pode mudar e não pode ser simulado integralmente neste repositório.

## Licença

MIT. Consulte [LICENSE](LICENSE).
