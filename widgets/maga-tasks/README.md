# Tarefas Magá: widget da tela inicial do Android

Código do widget **Tarefas Magá**, feito com o Claude (widgets da tela inicial do Android, em beta).
Ele mostra as tarefas abertas da lista compartilhada da Magá (a mesma do `tarefas.html`),
deixa concluir uma tarefa e abre o `tarefas.html` quando você toca numa tarefa.
Textos e datas são sempre em português (pt-BR).

Widgets do Claude não podem ser compartilhados diretamente, então cada pessoa gera a
própria cópia a partir desta pasta. Esta pasta é a fonte da verdade: quando o widget muda,
estes arquivos são atualizados e cada um regenera o seu a partir daqui.

## Arquivos

| Arquivo | O que é |
|---|---|
| `widget.js` | O código do widget (layout, cores, carga dos dados, ação Concluir) |
| `widget.json` | Nome, aparência, host permitido (`sbralg.github.io`) e o conector usado |

## O que precisa

- Um plano **Pro, Max ou Ultra** do Claude (widgets estão em beta nesses planos).
- O **app do Claude atualizado, no Android 12 ou mais novo**, com o Android System WebView 140 ou mais novo.
- O conector MCP da Magá ligado na **sua própria** conta do Claude, com estas ferramentas ativas:
  - `maga_list_tasks` (lê a lista de tarefas)
  - `maga_complete_task` (marca uma tarefa como concluída)

  O widget usa o conector da conta onde ele está, então o seu token precisa chegar às tarefas da Magá.
  Se ele apontar para a lista compartilhada, uma tarefa concluída num celular some no outro também.

### O nome do conector muda por conta

O `widget.json` traz `"connector": {"name": "Home MCP Connector", ...}`, que é o nome na conta do
Alexandre. O celular procura o conector **por esse nome** na lista da sua conta. Se na sua conta
ele tem outro nome (por exemplo, "Magá MCP"), o Claude troca o nome ao gerar a sua cópia. Basta
dizer qual é, ou ele confere na sua lista de conectores.

## Gerar a sua cópia

No celular Android, abra uma conversa nova no app do Claude e envie:

> Crie um widget Android a partir do código em sbralg/maga-web/widgets/maga-tasks. Na minha conta o conector se chama "<nome do seu conector>".

O Claude lê os dois arquivos, verifica e gera o widget, e pede para você permitir o conector.
Depois toque em **Permitir** e em **Adicionar à tela inicial** no cartão do widget.

## Receber uma atualização

Depois que estes arquivos mudarem (merge na `main`), envie numa conversa no celular:

> Atualize meu widget Tarefas Magá a partir de sbralg/maga-web/widgets/maga-tasks, mantendo o nome do meu conector.

Se o widget mostrar **Permitir** ou **Atualizar**, a versão antiga continua até você tocar.

## Alterar o widget

Faça a mudança pelo Claude (ele roda o verificador do widget e desenha todos os tamanhos antes
de salvar) e depois copie os novos `widget.js` e `widget.json` para cá. Editar à mão também
funciona, mas nada confere o layout até alguém regenerar o widget no Claude.
