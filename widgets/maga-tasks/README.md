# Magá Tarefas: widget da tela inicial do Android

Código do widget **Magá Tarefas**, feito com o Claude (widgets da tela inicial do Android, em beta).
Ele mostra as tarefas abertas da lista compartilhada da Magá (a mesma do `tarefas.html`)
e deixa concluir uma tarefa. Textos e datas são sempre em português (pt-BR).

A saudação da Magá agora tem um widget próprio, em [`../maga-saudacao/`](../maga-saudacao/).
Dá para pôr os dois lado a lado na tela. A versão com tarefas e saudação juntas (PR #16)
continua no histórico do git, caso alguém prefira um widget só.

### Links

- **Tocar numa tarefa** abre `tarefas.html?id=<id da tarefa>`, e a página abre direto no
  modal de edição daquela tarefa (o `consumeDeepLink()` do `tarefas.html`). Se a tarefa já
  foi concluída, a página avisa "Tarefa não encontrada".
- **Tocar na contagem, no status ou na barra** (e no quadro "Tudo feito" da lista vazia)
  abre `tarefas.html` no topo.
- Antes de abrir, o app do Claude sempre mostra o endereço e pede confirmação. Isso vale para
  todo widget com conector e não dá para desligar.
- Para o link abrir no app da Magá, e não no navegador, a Magá precisa estar **instalada pelo
  Chrome** (menu ⋮ → **Instalar app**, não "Adicionar à tela inicial"), com **Abrir links
  compatíveis** ligado em Configurações → Apps → Magá → Abrir por padrão (no Samsung:
  Definir como padrão).
- **Tocar em qualquer espaço vazio** (vãos, bordas) também abre `tarefas.html`: uma camada
  invisível atrás de tudo recebe esses toques. Só Atualizar e Concluir fazem outra coisa.

### Tablet

Numa célula bem maior que a de um celular (um tablet), tudo cresce junto: letras, contagem,
botões Concluir, linhas e espaços, até 1,3×. A conta usa o tamanho de célula típico de cada
formato (pequeno 179×204, largo 374×204, alto 179×419, grande 374×419 dp): até cerca de
1,15× esse tamanho nada muda, então no celular o widget fica igual.

Widgets do Claude não podem ser compartilhados diretamente, então cada pessoa gera a
própria cópia a partir desta pasta. Esta pasta é a fonte da verdade: quando o widget muda,
estes arquivos são atualizados e cada um regenera o seu a partir daqui.

## Arquivos

| Arquivo | O que é |
|---|---|
| `widget.js` | O código do widget (layout, cores, carga dos dados, ação Concluir, links) |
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

**Esta versão (só tarefas):** a saudação saiu deste widget, e com ela a ferramenta
`maga_daily_summary`. Quem já tinha a versão com saudação perde o balão no tamanho grande, que
volta a mostrar a barra colorida com a legenda. Os valores salvos no widget recomeçam (só a cópia
da lista; nada muda na Magá). Para a saudação, gere também o widget de `../maga-saudacao/`.

## Alterar o widget

Faça a mudança pelo Claude (ele roda o verificador do widget e desenha todos os tamanhos antes
de salvar) e depois copie os novos `widget.js` e `widget.json` para cá. Editar à mão também
funciona, mas nada confere o layout até alguém regenerar o widget no Claude.
