const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically;
// The Magá web app's palette (shared-base.css): cream / warm dark, crimson accent, gold star.
const K = { ground: ColorProvider("#FAF8F4", "#17120F"), ink: ColorProvider("#1A1A1A", "#F3EDE3"), soft: ColorProvider("#5F6670", "#A99F92"), box: ColorProvider("#E8E2D6", "#372C24"), line: ColorProvider("#A89D8B", "#6A5848"),
  accent: ColorProvider("#9B1C1C", "#C0392F"), onAccent: ColorProvider("#FDF3E7", "#FDF3E7"), red: ColorProvider("#9B1C1C", "#F08A80"), gold: ColorProvider("#B07306", "#EAB308"), goldText: ColorProvider("#8F5D05", "#EAB308") };
// The tasks page at the top; a task's own link opens its edit modal there (tarefas.html's consumeDeepLink: ?id=<action id>).
const TASKS = "https://sbralg.github.io/maga-web/tarefas.html", HOJE = "https://sbralg.github.io/maga-web/hoje.html", LOC = "pt-BR";
const taskUrl = id => TASKS + "?id=" + encodeURIComponent(id);
// THE GREETING (large only): Magá's daily message (saudacao of maga_daily_summary) in a comic bubble, beside her "M".
// Always the last message that loaded, with the time it was generated; the app's own fallback line before the first one.
const FALLBACK = "Bom dia! Que o dia renda coisas boas por aqui. 💛", SUM = "maga_daily_summary";
const parseSummary = r => {
  const t = typeof r.text === "string" ? r.text : "", d = t.match(/summary for (\d{4}-\d{2}-\d{2})/), g = t.match(/generated (\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2}))/), a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (!d || a < 0 || b < a) throw new Error("maga_daily_summary gave another shape");
  const p = JSON.parse(t.slice(a, b + 1));
  return { date: d[1], at: g ? Date.parse(g[1]) || null : null, text: typeof p.saudacao === "string" ? p.saudacao.trim().slice(0, 400) : "" };
};
// Magá's "M", from assets/whatsmaga.svg (a widget with a connector can show no photo), in a 96 viewport, on a crimson disc.
const MPATH = "M58.6 20.3C58.6 20.3 56.8 19.6 56.8 19.6 56.8 19.6 54.1 19.6 54.1 19.6 54.1 19.6 52.8 19.8 52.5 20.1 52.1 20.3 52.6 17.5 51.5 21.2 50.3 24.9 44.3 46.7 44.3 46.7 44.3 46.7 40.4 27.3 39.6 23.9 38.8 20.6 39 23.1 38.6 22.8 38.3 22.6 37 22.1 37 22.1 37 22.1 34.2 22 34.2 22 34.2 22 32.8 22.6 32.8 22.6 32.8 22.6 29.3 39.6 28.3 43.8 27.3 47.9 26.7 49.7 25.7 52.2 24.7 54.7 21.1 61.7 21.1 61.7 21.1 61.7 21.5 63.1 21.5 63.1 21.5 63.1 23.1 63.9 23.1 63.9 23.1 63.9 25.3 63.8 25.3 63.8 25.3 63.8 26.7 63.1 26.7 63.1 26.7 63.1 27.4 62.7 27.9 61.5 28.4 60.2 30.3 54.3 30.3 54.3 30.3 54.3 33.9 43.7 33.9 43.7 33.9 43.7 34.8 54.6 34.8 54.6 34.8 54.6 35.4 59.7 35.8 60.8 36.2 61.9 36.7 61.9 37.6 62.2 38.4 62.5 41.7 63 41.7 63 41.7 63 43.8 62.9 43.8 62.9 43.8 62.9 45.9 62.1 46.3 61.8 46.8 61.5 46.2 64.5 47 60.6 47.9 56.7 52.4 33.9 52.4 33.9 52.4 33.9 53.2 38 53.2 38 53.2 38 54.7 55.7 55 59.2 55.4 62.7 55.6 62.3 56 63.1 56.4 63.9 57.9 64.8 57.9 64.8 57.9 64.8 60.6 65.5 60.6 65.5 60.6 65.5 66.4 65.2 66.4 65.2 66.4 65.2 68.2 64.6 68.2 64.6 68.2 64.6 70 63.3 70 63.3 70 63.3 71.4 60 71.4 60 71.4 60 74.9 45.3 74.9 45.3 74.9 45.3 74.3 44.4 74.1 44.4 73.9 44.3 73.9 42.9 73.2 44.9 72.5 46.9 70.1 57.2 69.2 58.6 68.3 60 66.9 54.8 66.9 54.8 66.9 54.8 60.7 27.1 59.6 22.3 58.4 17.5 58.6 20.3 58.6 20.3Z";
const RED = ColorProvider("#A21116", "#C0392F");
const avatar = sz => Canvas(M.size(sz).clickable(openUrl(HOJE)).semantics({ contentDescription: "Magá" }), { viewport: [96, 96] }, d => {
  d.drawCircle({ color: RED, radius: 48, center: Offset(48, 48) });
  d.translate(0, 6.5, () => d.drawPath({ path: Path(MPATH), color: K.onAccent }));
});
// The bubble's tail points left, at the avatar.
const bubble = (txt, when) => Row(M.weight(1).clickable(openUrl(HOJE)),
  Canvas(M.padding({ top: 12 }).size(8, 14), d => d.drawPath({ path: Path("M8 0 L0 7 L8 14 Z"), color: K.box })),
  Column(M.weight(1).background(K.box, RoundedCornerShape(14)).padding({ horizontal: 12, vertical: 8 }), { verticalArrangement: Arrangement.spacedBy(2) },
    Text(txt, { fontSize: 13, lineHeight: 17, letterSpacing: 0, maxLines: 4, overflow: TextOverflow.Ellipsis }),
    when ? Text(when, { fontSize: 11, letterSpacing: 0, maxLines: 1, color: K.soft }) : null));
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const well = (m, ...kids) => Column(m.background(K.box, RoundedCornerShape(16)).clickable(openUrl(TASKS)).padding({ horizontal: 14, vertical: 12 }), ...kids);
const disc = (icon, says, onClick, fill, ink, size = 32) => FilledIconButton(M.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
// The count on crimson tiles, one digit a tile. The digit size shrinks to fit the room (3 digits in a narrow column).
const fitDigits = (n, room, base) => Math.max(14, Math.min(base, Math.floor((room - 3 * (n - 1)) / (0.9 * n))));
const digits = (text, size) => CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Row(M.semantics({ contentDescription: String(text) }), { horizontalArrangement: Arrangement.spacedBy(3), verticalAlignment: middle },
  [...String(text)].map(c => Box(M.sizeIn({ minWidth: size * 0.9, minHeight: size * 1.4 }).background(K.accent, RoundedCornerShape(8)), { contentAlignment: Alignment.Center }, say(c, size, Bold, K.onAccent)))));
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));
const str = v => (typeof v === "string" ? v : "");
const pl = (n, one, many) => n + " " + (n === 1 ? one : many);
// DATES (copied from start.js)
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysUntil = (when, now, zone) => dayOf(when, zone) - dayOf(now, zone);
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
// "hoje, 10:49", "ontem, 06:02", else "22 de dez., 06:02". With no time, the summary's day alone.
const whenOf = (g, now, zone) => {
  if (!g.at) return g.date ? sayDay(dayOf(g.date, zone), LOC, { day: "numeric", month: "short" }) : null;
  const d = daysUntil(g.at, now, zone), hm = formatOf(LOC, { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date(g.at));
  return (d === 0 ? "hoje" : d === -1 ? "ontem" : sayDay(dayOf(g.at, zone), LOC, { day: "numeric", month: "short" })) + ", " + hm;
};

const EVERY = 30, LATE = (EVERY - 1) * 60000, LIST = "maga_list_tasks";
// Where a task came from: the "(tag)" at the end of the line, else the id's prefix. An unknown tag shows as it came.
const SRC = { whatsapp: "WhatsApp", email: "E-mail", work: "Trabalho", self_instruction: "Lembrete", selfinstr: "Lembrete", manual: "Manual",
  chat: "WhatsApp", mail: "E-mail", own: "Manual", note: "Lembrete" };   // the last 4: keys that older versions saved
const srcName = v => SRC[v] ?? v;
const srcOf = (id, tag) => { const p = id.split(":")[0]; return tag ? srcName(tag) : p === "whatsapp" || p === "email" || p === "selfinstr" ? SRC[p] : "Manual"; };
// The tool answers in prose: "N pending task(s):" then "- [id] ⭐ title (source) [vence YYYY-MM-DD]", the last 2 in either order. Another shape is a failure.
const parse = r => {
  const t = str(r.text), head = t.match(/(\d+) pending task/);
  if (!head) { if (/no pending|nenhuma tarefa/i.test(t)) return { total: 0, rows: [] }; throw new Error("maga_list_tasks gave another shape"); }
  const rows = [];
  for (const ln of t.split("\n")) {
    const x = ln.match(/^- \[([^\]]+)\] (.*)$/); if (!x) continue;
    let body = x[2].trim(), due = null, tag = null, star = false, y;
    if (body.startsWith("⭐")) { star = true; body = body.replace(/^⭐\s*/, ""); }
    for (let k = 0; k < 3; k++) {
      if ((y = body.match(/\s*\[vence (\d{4}-\d{2}-\d{2})\]$/))) { due = y[1]; body = body.slice(0, y.index); }
      else if ((y = body.match(/\s*\(([a-z][a-z_]{1,19})\)$/))) { tag = y[1]; body = body.slice(0, y.index); }
    }
    rows.push({ id: x[1], title: body.trim() || "Sem título", due, src: srcOf(x[1], tag), star });
  }
  return { total: Math.max(+head[1], rows.length), rows };
};
const take = (s, r, now) => {
  const { total, rows } = parse(r);
  if (s.twoTaps === LIST && !s.armed) s.byTap = s.twoTaps = false;
  s.tasks = rows.slice(0, 90); s.total = total; s.at = now; s.armed = null;
};
// The greeting never stops the tasks: if the summary fails or has no message, the last one stays.
const greet = async s => {
  try { const g = parseSummary(await connector.call(SUM, {})); if (g.text) s.greet = g; } catch (e) { /* keep the last message */ }
};

widget = {
  initialState: { tasks: [], total: 0, at: 0, armed: null, byTap: false, twoTaps: false, greet: null }, refreshMinutes: EVERY,
  leftOut: { small: ["done"] },
  async load(ctx) {
    const s = ctx.state; if (s.byTap) return;
    let r;
    try { r = await connector.call(LIST, {}); } catch (e) { if (/changes things/.test(e?.message ?? "")) { s.byTap = true; return; } throw e; }
    take(s, r, ctx.now);
    await greet(s);
  },
  timeline(ctx) { const a = ctx.state.armed, old = ctx.state.at + LATE + 1000;
    return [a && a.until > ctx.now ? { at: a.until, state: { armed: null } } : null, ctx.loadError && ctx.state.at && old > ctx.now ? { at: old, state: {} } : null, ...midnights(ctx.now, 2)].filter(Boolean).sort((x, y) => x.at - y.at); },
  actions: {
    async refresh(ctx) {
      const s = ctx.state; if (!s.byTap) return widget.load(ctx);
      let r;
      try { r = await connector.call(LIST, {}); } catch (e) { if (!e.declined) throw e; if (e.confirm) { s.armed = { id: "load", until: ctx.now + 20000 }; s.twoTaps = LIST; } return; }
      if (!r.text && r.data == null) return;
      take(s, r, ctx.now);
    },
    // The app can want a second tap (e.confirm), or ask first. Then, and after a no, the row stays.
    async done(ctx, a) {
      const s = ctx.state;
      try { await connector.call("maga_complete_task", { task_ids: [a.id] }); } catch (e) { if (!e.declined) throw e; s.armed = e.confirm ? { id: a.id, until: ctx.now + 20000 } : null; return; }
      s.tasks = s.tasks.filter(t => t.id !== a.id); s.total = Math.max(0, s.total - 1); s.armed = null;
    },
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, E = edge(ctx), s = ctx.state, now = ctx.now, zone = ctx.timeZone;
    const small = ctx.size === "small", flat = H < 160, side = ctx.size === "wide" && !flat, nDig = String(s.total).length;
    // The flat column holds "tarefas" whole, whatever the count.
    const colW = flat ? 104 : 84, starIcon = W >= 250 && !flat, rowW = flat || side ? W - 2 * E - colW - 16 : W - 2 * E;
    const tight = !flat && rowW < 200;   // the title takes the whole width; a check disc stands beside the date
    const failed = !!ctx.loadError && now - s.at > LATE;
    const dueIn = t => (t.due ? daysUntil(t.due, now, zone) : null);
    // Over 2 weeks late goes below the rest.
    const list = [...s.tasks.filter(t => !(dueIn(t) < -14)), ...s.tasks.filter(t => dueIn(t) < -14)];
    const loaded = !!(s.at && !failed || list.length);
    const armedOn = id => !!s.armed && s.armed.id === id && s.armed.until > now;
    // Each task in 1 group: due now (late or today), due within a week, starred, the rest. Tasks past the 90 kept count as "outras".
    const grp = t => { const d = dueIn(t); return d != null && d <= 0 ? 0 : d != null && d <= 7 ? 1 : t.star ? 2 : 3; };
    const cnt = [0, 1, 2, 3].map(g => list.filter(t => grp(t) === g).length), late = list.filter(t => dueIn(t) < 0).length;
    cnt[3] += Math.max(0, s.total - list.length);
    const COL = [K.accent, K.line, K.gold, K.box];
    const words = [cnt[0] && (late === cnt[0] ? pl(cnt[0], "atrasada", "atrasadas") : late ? pl(cnt[0], "urgente", "urgentes") : cnt[0] + " para hoje"), cnt[1] && cnt[1] + " em breve", cnt[2] && cnt[2] + " em destaque", cnt[3] && pl(cnt[3], "outra", "outras")];
    const parts = [0, 1, 2].filter(g => cnt[g]).map(g => [words[g], g === 0 ? K.red : K.soft]);
    const status = !loaded ? [] : parts.length ? parts : [[list.length ? "Nada urgente" : "Nada pendente", K.soft]];
    const again = s.byTap ? Button(M.height(32), { onClick: action("refresh"), shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(armedOn("load") ? "Confirmar" : "Carregar", 13, SemiBold))
      : small && list.length && !failed ? null : disc("arrowClockwise", "Atualizar", action("refresh"), K.box, K.ink);
    // Large: the noun stands beside the digits.
    const inline = ctx.size === "large", noun = say(s.total === 1 ? "tarefa" : "tarefas", 15, Normal, K.soft);
    const dig = fitDigits(nDig, flat ? colW - 40 : side ? colW : W - 2 * E - 40 - (inline ? 64 : 0), flat ? 20 : 28), headH = dig * 1.4 + (inline ? 0 : 4 + 18);
    const hero = loaded ? (inline ? Row({ horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: Alignment.Bottom }, digits(s.total, dig), noun)
        : Column({ verticalArrangement: Arrangement.spacedBy(4) }, digits(s.total, dig), noun))
      : say(failed ? "Sem dados" : "Tarefas", flat ? 15 : 17, SemiBold, K.ink, M, { maxLines: 2 });
    // Large, 340 high or more: the greeting on top (in place of the bar). Lower, the bar and its key as before.
    const greetOn = ctx.size === "large" && H >= 340;
    const greetNode = greetOn ? Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(4), verticalAlignment: Alignment.Top },
      avatar(44), s.greet ? bubble(s.greet.text, whenOf(s.greet, now, zone)) : bubble(FALLBACK, null)) : null;
    const greetH = greetOn ? 84 + 12 : 0;
    // Large: shares of the whole as 1 bar, with a key for each part, on 1 or 2 lines.
    const lines2 = [[]]; let room = W - 2 * E + 12;
    for (const g of [0, 1, 2, 3].filter(g => cnt[g])) { const w = 16 + 7.4 * words[g].length + 12; if (w > room && lines2[0].length) { lines2.push([]); room = W - 2 * E + 12; } lines2[lines2.length - 1].push(g); room -= w; }
    const keyLine = gs => Row({ horizontalArrangement: Arrangement.spacedBy(12), verticalAlignment: middle }, gs.map(g =>
      Row({ horizontalArrangement: Arrangement.spacedBy(6), verticalAlignment: middle }, Box(M.size(10).background(COL[g], CircleShape)), say(words[g], 13, Medium, g === 0 ? K.red : K.ink))));
    const bar = !greetOn && ctx.size === "large" && H >= 300 && list.length && lines2.length <= 2 ? Column({ verticalArrangement: Arrangement.spacedBy(8) },
      Row(M.fillMaxWidth().height(12), { horizontalArrangement: Arrangement.spacedBy(4) }, [0, 1, 2, 3].filter(g => cnt[g]).map(g => Box(M.weight(cnt[g]).fillMaxHeight().background(COL[g], CircleShape)))),
      Column({ verticalArrangement: Arrangement.spacedBy(4) }, lines2.map(keyLine))) : null;
    const nStatus = flat || bar || !status.length ? 0 : side ? (H >= 190 ? 2 : 0) : small ? (H >= 190 ? 1 : 0) : 2;
    // Wide: each part on its own line, with plain spaces, so a long one wraps between words ("2 em" / "destaque").
    // Joined on 1 line: no-break spaces inside each part, so a line breaks only between parts, never between a number and its word.
    const statusText = !nStatus ? null : side ? Column({ verticalArrangement: Arrangement.spacedBy(2) }, status.slice(0, nStatus).map(([w, c]) => say(w, 13, Medium, c, M, { maxLines: 2 })))
      : say(status.slice(0, nStatus).map(p => p[0].replace(/ /g, "\u00A0")).join(" · "), 13, Medium, status[0][1], M, { maxLines: 2 });
    const metaOf = t => {
      const d = dueIn(t), src = srcName(t.src);
      // Narrow: no star icon, so a starred task says so in gold words.
      if (d == null) return t.star && !starIcon ? ["Destaque", K.goldText] : [tight && rowW < 110 ? null : src, K.soft];
      const day = dayOf(t.due, zone), on = sayDay(day, LOC, { month: "short", day: "numeric" });
      const due = tight ? (d < 0 ? "Atrasada" : d === 0 ? "Hoje" : d === 1 ? "Amanhã" : sayDay(day, LOC, { day: "2-digit", month: "2-digit" }))
        : d < 0 ? "Venceu " + on : d === 0 ? "Vence hoje" : d === 1 ? "Vence amanhã" : "Vence " + on;
      return [rowW >= 300 ? due + " · " + src : due, d <= 0 ? K.red : K.soft];
    };
    let body;
    if (!list.length) {
      const [big, note] = failed ? ["Sem tarefas", "Tente de novo"] : !s.at ? (s.byTap ? ["Não carregado", "Da Magá"] : ["Lendo tarefas", "Da Magá"]) : ["Tudo feito", "Nada pendente"];
      body = well(flat || side ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), { verticalArrangement: Arrangement.spacedBy(4, middle), horizontalAlignment: Alignment.CenterHorizontally },
        H >= 280 ? Icon(s.at && !failed ? "checkCircleFilled" : "checklist", M.size(28), { tint: K.accent }) : null,
        say(big, 17, SemiBold, K.ink, M, { maxLines: 2, textAlign: TextAlign.Center }), small || flat ? null : say(note, 15, Normal, K.soft, M, { maxLines: 2, textAlign: TextAlign.Center }));
    } else {
      const lines = small && H < 190 ? 1 : 2;
      const top = flat ? 24 : side ? 2 * E : 2 * E + greetH + headH + 12 + (bar ? 50 + 21 * (lines2.length - 1) : nStatus ? 30 : 0);
      const k = Math.min(list.length, fits(H - top, flat ? 48 : small ? (lines === 1 ? 44 : 62) : tight && side ? 96 : tight ? 76 : 62, ctx));
      const row = (i, t) => {
        const armed = armedOn(t.id), says = (armed ? "Confirmar conclusão: " : "Concluir: ") + t.title, [meta, tone] = metaOf(t);
        const ctl = small ? null : (tight && !side) || flat ? disc("check", says, action("done", { id: t.id }), armed ? K.accent : K.box, armed ? K.onAccent : K.ink)
          : (armed ? Button : OutlinedButton)(M.width(84).height(32).semantics({ contentDescription: says }), { onClick: action("done", { id: t.id }), shape: CircleShape, contentPadding: PaddingValues({ horizontal: 8 }),
              ...(armed ? { colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }) } : { border: BorderStroke(1, K.line), colors: ButtonDefaults.outlinedButtonColors({ contentColor: K.ink }) }) }, say(armed ? "Confirmar" : "Concluir", 13, Medium));
        const title = Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(4) },
          t.star && starIcon ? Icon("starFilled", M.size(20), { tint: K.gold, contentDescription: "Destaque" }) : null, say(t.title, 13, SemiBold, K.ink, M.weight(1).padding({ end: 4 }), { maxLines: lines }));
        // Each row opens its own task on the tasks page.
        const open = M.fillMaxWidth().fillParentMaxHeight(1 / k).clickable(openUrl(taskUrl(t.id)));
        // Small: no Concluir (no room). Wide but narrow: the date on its own line, Concluir in words under it.
        if (small) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title, meta ? say(meta, 13, Normal, tone, M, { maxLines: 2 }) : null);
        if (tight && side) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title, meta ? say(meta, 13, Normal, tone) : null, Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.End }, ctl));
        if (tight) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title,
          Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: middle }, meta ? say(meta, 13, Normal, tone, M.weight(1)) : Spacer(M.weight(1)), ctl));
        return Row(open, { horizontalArrangement: Arrangement.spacedBy(12), verticalAlignment: middle },
          Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, title, flat || !meta ? null : say(meta, 13, Normal, tone)), ctl);
      };
      body = LazyColumn(flat || side ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), itemsIndexed(list, { key: (i, t) => t.id }, row));
    }
    // The head (count, status, bar) opens the tasks page at the top; refresh stays its own control inside it. The greeting opens Hoje.
    const toPage = openUrl(TASKS);
    const root = flat ? Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { horizontalArrangement: Arrangement.spacedBy(16) },
        loaded ? Row(M.width(colW).clickable(toPage), { horizontalArrangement: Arrangement.spacedBy(8) }, Column(M.weight(1), hero), again) : Column(M.width(colW).clickable(toPage), { verticalArrangement: Arrangement.spacedBy(6) }, hero, again), body)
      : side ? Row(M.fillMaxSize().padding(E), { horizontalArrangement: Arrangement.spacedBy(16) },
        Column(M.width(colW).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(6) }, Column(M.fillMaxWidth().clickable(toPage), { verticalArrangement: Arrangement.spacedBy(6) }, hero, statusText), Spacer(M.weight(1)), again), body)
      : Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(12) }, greetNode,
        Column(M.fillMaxWidth().clickable(toPage), { verticalArrangement: Arrangement.spacedBy(12) },
          Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: Alignment.Top }, Column(M.weight(1), hero), again), bar, statusText), body);
    return Surface({ color: K.ground, contentColor: K.ink }, root);
  },
};
