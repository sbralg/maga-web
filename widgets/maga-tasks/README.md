# Magá Tasks — Android Home Screen widget

Source of the **Magá Tasks** widget built with Claude (Android Home Screen widgets, beta).
It shows the open tasks of the shared Magá checklist (the same list as `tarefas.html`),
lets you mark one done, and opens `tarefas.html` when you tap a task.

Claude widgets can't be shared directly, so each person builds their own copy from
this folder. This folder is the source of truth: when the widget changes, update these
files and everyone rebuilds from here.

## Files

| File | What it is |
|---|---|
| `widget.js` | The widget code (layout, colors, data loading, Done action) |
| `widget.json` | Name, look, allowed hosts (`sbralg.github.io`) and the connector it uses |

## What it needs

- A Claude **Pro, Max or Ultra** plan (widgets are in beta on those plans).
- The latest **Claude app on Android 12 or later**, with Android System WebView 140 or later.
- The **Home MCP Connector** connected to *your own* Claude account, with these tools on:
  - `maga_list_tasks` (reads the task list)
  - `maga_complete_task` (marks a task done)

  The widget calls the connector of the account it lives in, so your token must reach the
  Magá tasks. If it points at the shared checklist, a task marked Done on one phone
  disappears on the other too.

## Get your own copy

On your Android phone, open a new chat in the Claude app and send:

> Make me an Android widget from the code in sbralg/maga-web/widgets/maga-tasks

Claude reads these two files, checks and builds the widget, and asks you to allow the
Home MCP Connector. Then tap **Allow** and **Add to home screen** on the widget's card.

## Get an update

After these files change (merged to `main`), send this in a chat on your phone:

> Update my Magá Tasks widget from sbralg/maga-web/widgets/maga-tasks

If the widget shows **Allow** or **Update**, the old version stays until you tap it.

## Changing the widget

Change it through Claude (it runs the widget checker and renders every size before
publishing), then copy the new `widget.js` and `widget.json` here. Editing by hand works
too, but nothing checks the layout until someone rebuilds it in Claude.
