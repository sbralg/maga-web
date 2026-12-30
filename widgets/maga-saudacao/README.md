# Magá Saudação: widget da tela inicial do Android

Código do widget **Magá Saudação**, feito com o Claude (widgets da tela inicial do Android, em beta).
Ele mostra a mensagem do dia da Magá (a `saudacao` do resumo diário, a mesma do topo do
`hoje.html`) num balão de quadrinho, saindo do "M" da Magá. Textos e datas são sempre em
português (pt-BR). As tarefas ficam no widget de [`../maga-tasks/`](../maga-tasks/).

### O que mostra

- **Sempre a última mensagem** que carregou, mesmo que seja de ontem, com a hora em que foi
  gerada no fim do balão ("hoje, 10:49", "ontem, 06:02" ou "22 de dez., 06:02").
- Antes da primeira carga, o balão mostra a frase padrão do app ("Bom dia! Que o dia renda
  coisas boas por aqui. 💛").
- Só o "M" e a mensagem, sem os números do dia. Por tamanho:
  - **Pequeno (2×2):** "M" e Atualizar no topo, o balão embaixo. Mensagem longa: role o widget.
  - **Largo (4×2):** como o topo do grande: "M", "Magá · Resumo do dia" e Atualizar em cima, e
    o balão embaixo com a mensagem na maior letra (17 a 12) em que ela cabe, e a hora. Num 4×2
    baixo (menos de ~190 dp), só a mensagem numa caixa.
  - **Alto (2×4):** "M" e Atualizar no topo, o balão ocupando o resto, na maior letra (17 a 13)
    em que a mensagem cabe inteira. Se não couber, o balão rola.
  - **Faixa (4×1):** só a mensagem, numa caixa do tamanho do widget, com a maior letra
    (15 a 12) em que ela cabe inteira. Sem "M", Atualizar ou hora: a mensagem é o
    principal. As mensagens têm cerca de 130 a 200 caracteres; numa faixa estreita a mais
    longa pode terminar em "…", e um toque abre o `hoje.html`.
  - **Grande (4×4):** "M" com "Magá · Resumo do dia" e Atualizar, e o balão ocupando o resto,
    na maior letra (28 a 13) em que a mensagem cabe inteira.
- **Tablet:** em células bem maiores que as de um celular, tudo (letras, "M", botões e
  espaços) cresce junto, até 1,3×. No celular nada muda.
- O "M" vem de `assets/whatsmaga.svg`, desenhado como vetor. Widgets com conector não podem
  mostrar imagens, então a foto do avatar não aparece.
- **Tocar em qualquer parte do widget** (o "M", o balão, os espaços vazios e as
  bordas) abre `hoje.html`. Só o botão Atualizar faz outra coisa. Os espaços vazios caem numa
  camada invisível atrás de tudo. O app do Claude pede confirmação do link; veja a seção Links
  do README de `maga-tasks` para abrir no app da Magá.

## Arquivos

| Arquivo | O que é |
|---|---|
| `widget.js` | O código do widget (layout, cores, avatar, leitura do resumo, links) |
| `widget.json` | Nome, aparência, host permitido (`sbralg.github.io`) e o conector usado |

## O que precisa

- Um plano **Pro, Max ou Ultra** do Claude (widgets estão em beta nesses planos).
- O **app do Claude atualizado, no Android 12 ou mais novo**.
- O conector MCP da Magá ligado na **sua própria** conta do Claude, com esta ferramenta ativa:
  - `maga_daily_summary` (lê o resumo do dia; o widget só lê, nunca escreve)

O `widget.json` traz `"connector": {"name": "Home MCP Connector", ...}`, o nome na conta do
Alexandre. Se na sua conta ele tem outro nome, diga qual é ao Claude ao gerar a sua cópia.

## Gerar a sua cópia

No celular Android, abra uma conversa nova no app do Claude e envie:

> Crie um widget Android a partir do código em sbralg/maga-web/widgets/maga-saudacao. Na minha conta o conector se chama "<nome do seu conector>".

Depois toque em **Permitir** e em **Adicionar à tela inicial** no cartão do widget.

## Receber uma atualização

Depois que estes arquivos mudarem (merge na `main`), envie numa conversa no celular:

> Atualize meu widget Magá Saudação a partir de sbralg/maga-web/widgets/maga-saudacao, mantendo o nome do meu conector.

Se o widget mostrar **Permitir** ou **Atualizar**, a versão antiga continua até você tocar.

## Alterar o widget

Faça a mudança pelo Claude (ele roda o verificador do widget e desenha todos os tamanhos antes
de salvar) e depois copie os novos `widget.js` e `widget.json` para cá.
