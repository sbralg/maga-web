# Tarefas Magá: widget da tela inicial do Android

Código do widget **Tarefas Magá**, feito com o Claude (widgets da tela inicial do Android, em beta).
Ele mostra as tarefas abertas da lista compartilhada da Magá (a mesma do `tarefas.html`)
e deixa concluir uma tarefa. Textos e datas são sempre em português (pt-BR).

### Saudação da Magá (só no tamanho grande)

- No tamanho **grande** (4×4), o topo mostra o "M" da Magá num disco vermelho e, ao lado,
  a mensagem do dia num balão de quadrinho, como no topo do `hoje.html`.
- A mensagem é a `saudacao` do `maga_daily_summary`. O widget mostra **sempre a última**
  que carregou, mesmo que seja de ontem, com a hora em que foi gerada no fim do balão
  ("hoje, 10:49", "ontem, 06:02" ou "22 de dez., 06:02").
- Antes da primeira carga, o balão mostra a frase padrão do app ("Bom dia! Que o dia renda
  coisas boas por aqui. 💛").
- Se o resumo falhar, a última mensagem continua e as tarefas carregam normalmente.
- O "M" vem de `assets/whatsmaga.svg`, desenhado como vetor. Widgets com conector não podem
  mostrar imagens, então a foto do avatar não aparece.
- Se o widget grande for encolhido para menos de ~340 dp de altura, a saudação some e volta
  a barra colorida com a legenda. Os tamanhos pequeno, largo e alto não mostram a saudação.
- Tocar no "M" ou no balão abre `hoje.html`.

### Links

- **Tocar numa tarefa** abre `tarefas.html?id=<id da tarefa>`, e a página abre direto no
  modal de edição daquela tarefa (o `consumeDeepLink()` do `tarefas.html`). Se a tarefa já
  foi concluída, a página avisa "Tarefa não encontrada".
- **Tocar na contagem, no status ou na barra** (e no quadro "Tudo feito" da lista vazia)
  abre `tarefas.html` no topo.
- **Tocar na saudação** (tamanho grande) abre `hoje.html`.
- Antes de abrir, o app do Claude sempre mostra o endereço e pede confirmação. Isso vale para
  todo widget com conector e não dá para desligar.
- Para o link abrir no app da Magá, e não no navegador, a Magá precisa estar **instalada pelo
  Chrome** (menu ⋮ → **Instalar app**, não "Adicionar à tela inicial"), com **Abrir links
  compatíveis** ligado em Configurações → Apps → Magá → Abrir por padrão (no Samsung:
  Definir como padrão).
- Um toque nas bordas finas do widget, fora dessas áreas, ainda abre o app do Claude.

Widgets do Claude não podem ser compartilhados diretamente, então cada pessoa gera a
própria cópia a partir desta pasta. Esta pasta é a fonte da verdade: quando o widget muda,
estes arquivos são atualizados e cada um regenera o seu a partir daqui.

## Arquivos

| Arquivo | O que é |
|---|---|
| `widget.js` | O código do widget (layout, cores, carga dos dados, saudação, ação Concluir, links) |
| `widget.json` | Nome, aparência, host permitido (`sbralg.github.io`) e o conector usado |

## O que precisa

- Um plano **Pro, Max ou Ultra** do Claude (widgets estão em beta nesses planos).
- O **app do Claude atualizado, no Android 12 ou mais novo**, com o Android System WebView 140 ou mais novo.
- O conector MCP da Magá ligado na **sua própria** conta do Claude, com estas ferramentas ativas:
  - `maga_list_tasks` (lê a lista de tarefas)
  - `maga_daily_summary` (lê o resumo do dia, de onde vem a saudação)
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

**Atualização da saudação:** esta versão passa a usar também o `maga_daily_summary`. Ligue
essa ferramenta no seu conector antes de atualizar. Como o widget ganhou uma ferramenta nova,
o celular pede **Permitir** de novo e os valores salvos no widget recomeçam (só a cópia da
lista e da saudação; nada muda na Magá).

## Alterar o widget

Faça a mudança pelo Claude (ele roda o verificador do widget e desenha todos os tamanhos antes
de salvar) e depois copie os novos `widget.js` e `widget.json` para cá. Editar à mão também
funciona, mas nada confere o layout até alguém regenerar o widget no Claude.
