# Como contribuir com o Conecta IEEE

[Read this guide in English](CONTRIBUTING.en.md)

O Conecta IEEE é um projeto de código aberto e qualquer pessoa pode contribuir. Todas as alterações são enviadas por pull request (PR) no GitHub.

## Antes de começar

- Consulte as [issues do projeto](https://github.com/diogoschwartz/conectaieee/issues) para encontrar uma tarefa ou verificar se alguém já registrou sua ideia ou o problema que você encontrou.
- Ao abrir uma issue para relatar um bug, inclua os passos para reproduzi-lo, o que aconteceu e o que você esperava que acontecesse. Se estiver propondo um recurso, descreva a necessidade que ele atende.
- Faça um fork do repositório, clone seu fork e crie uma branch a partir da `main`. Para configurar o ambiente e iniciar o app, siga a seção [Executando o Hub Principal Localmente](README.md#executando-o-hub-principal-localmente) do README.

## Abra um pull request

1. Teste o fluxo que você alterou. Para mudanças de código, confira também a compilação com `npm run build` e a tipagem com `npx tsc --noEmit`.
2. Envie sua branch ao GitHub e abra um PR para a `main` do repositório original. Na descrição, explique o recurso implementado, o bug corrigido ou a alteração feita na documentação e diga como você validou a mudança. Se o PR resolver uma issue, vincule-a com `Closes #<número>`.
3. Para todo recurso novo ou correção de bug que possa ser demonstrado, anexe uma demonstração à descrição do PR. Dê preferência a um vídeo curto. Uma captura de tela também serve se mostrar o resultado. Para uma correção, mostre o fluxo em que o problema ocorria e o resultado após a mudança.

## Revisão e merge

Um membro da equipe de desenvolvimento do Ramo Estudantil IEEE UnB deve aprovar o PR e fará o merge após a aprovação. Se a revisão pedir ajustes, envie-os na mesma branch para atualizar o PR.
