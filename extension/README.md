# CART3R GPT Image Lab — extensão para ChatGPT

A extensão injeta um painel flutuante **dentro da página do ChatGPT**. Ela monta instruções de criação/edição e pode preencher o compositor atual ou solicitar o envio da mensagem.

## Instalação no Chrome ou Edge

1. Baixe este repositório: **Code → Download ZIP**.
2. Extraia o ZIP para uma pasta permanente.
3. Abra:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
4. Ative **Modo do desenvolvedor**.
5. Clique em **Carregar sem compactação**.
6. Selecione a pasta `extension` que está dentro do projeto extraído.
7. Abra ou recarregue [chatgpt.com](https://chatgpt.com/).
8. O botão vermelho **CART3R** aparece no canto inferior direito. Clique para abrir o painel.

## Como usar

### Criar imagem
1. Abra a aba **Criar**.
2. Descreva a imagem, escolha estilo, proporção e iluminação.
3. Clique em **Montar prompt** para revisar a instrução.
4. Escolha:
   - **Preencher ChatGPT**: coloca o texto no compositor para você revisar e enviar.
   - **Preencher e enviar**: coloca o texto e aciona o botão de envio da conversa atual.

### Editar imagem
1. Abra a aba **Editar**.
2. Anexe a imagem original diretamente no ChatGPT usando o botão de anexar arquivo.
3. Escreva a alteração desejada no painel CART3R.
4. Monte o prompt e use **Preencher ChatGPT** ou **Preencher e enviar**.

A extensão não faz upload de arquivos por conta própria. Na edição, anexe a imagem diretamente na conversa para que o ChatGPT a receba como referência.

### Biblioteca
Os prompts salvos são guardados em `chrome.storage.local` no navegador e não são enviados para um servidor deste projeto.

## Compatibilidade e limites técnicos

- Manifest V3; Chrome e Edge baseados em Chromium.
- A extensão atua sobre a interface web do ChatGPT e depende da estrutura do compositor da página. Se a OpenAI mudar a interface, os seletores podem precisar de atualização.
- O botão **Preencher e enviar** tenta localizar o botão de envio conhecido da interface. Se não localizar, o texto permanece no compositor e você pode enviá-lo manualmente.
- A geração da imagem é feita pelo ChatGPT na conversa atual e depende dos recursos disponíveis na conta/sessão.
- A extensão não acessa APIs privadas, não usa chave de API, não altera políticas do modelo e não remove salvaguardas. Uma recusa do ChatGPT não pode ser anulada pelo painel.
- O painel não promete que todo prompt será aceito ou que toda imagem será gerada exatamente como descrita.

## Privacidade

O código não envia prompts para servidores externos. O armazenamento da biblioteca usa o armazenamento local da extensão. A solicitação só chega ao ChatGPT quando você escolhe preencher e enviar ou quando envia manualmente.

## Desenvolvimento

Arquivos:
- `manifest.json`: configuração da extensão.
- `content.js`: painel, construtor de prompts, biblioteca e integração com o compositor.

Depois de modificar o código, abra `chrome://extensions`, clique em **Recarregar** na extensão e atualize a aba do ChatGPT.

## Licença

MIT. Consulte o arquivo `../LICENSE`.
