const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically;
// The Magá web app's palette (shared-base.css): cream / warm dark, crimson accent, gold star.
const K = { ground: ColorProvider("#FAF8F4", "#17120F"), ink: ColorProvider("#1A1A1A", "#F3EDE3"), soft: ColorProvider("#5F6670", "#A99F92"), box: ColorProvider("#E8E2D6", "#372C24"), line: ColorProvider("#A89D8B", "#6A5848"),
  accent: ColorProvider("#9B1C1C", "#C0392F"), onAccent: ColorProvider("#FDF3E7", "#FDF3E7"), red: ColorProvider("#9B1C1C", "#F08A80"), gold: ColorProvider("#B07306", "#EAB308"), goldText: ColorProvider("#8F5D05", "#EAB308") };
const TASKS = "https://sbralg.github.io/maga-web/tarefas.html";
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const well = (m, ...kids) => Column(m.background(K.box, RoundedCornerShape(16)).padding({ horizontal: 14, vertical: 12 }), ...kids);
const disc = (icon, says, onClick, fill, ink, size = 32) => FilledIconButton(M.size(size), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
// The count on crimson tiles, one digit a tile.
const digits = (text, size) => CompositionLocalProvider(LocalLayoutDirection.provides(LayoutDirection.Ltr), Row(M.semantics({ contentDescription: String(text) }), { horizontalArrangement: Arrangement.spacedBy(3), verticalAlignment: middle },
  [...String(text)].map(c => Box(M.sizeIn({ minWidth: size * 0.9, minHeight: size * 1.4 }).background(K.accent, RoundedCornerShape(8)), { contentAlignment: Alignment.Center }, say(c, size, Bold, K.onAccent)))));
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));
const str = v => (typeof v === "string" ? v : "");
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

const EVERY = 30, LATE = (EVERY - 1) * 60000, LIST = "maga_list_tasks";
const SRC = { chat: "WhatsApp", mail: "E-mail", work: "Work", own: "Manual" };
const srcOf = (id, tag) => { const p = id.split(":")[0]; return p === "whatsapp" || tag === "whatsapp" ? "chat" : p === "email" || tag === "email" ? "mail" : tag === "work" ? "work" : "own"; };
// The tool answers in prose: "N pending task(s):" then "- [id] ⭐ title [vence YYYY-MM-DD] (source)". Another shape is a failure.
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
      else if ((y = body.match(/\s*\((whatsapp|email|work)\)$/))) { tag = y[1]; body = body.slice(0, y.index); }
    }
    rows.push({ id: x[1], title: body.trim() || "Untitled", due, src: srcOf(x[1], tag), star });
  }
  return { total: Math.max(+head[1], rows.length), rows };
};
const take = (s, r, now) => {
  const { total, rows } = parse(r);
  if (s.twoTaps === LIST && !s.armed) s.byTap = s.twoTaps = false;
  s.tasks = rows.slice(0, 90); s.total = total; s.at = now; s.armed = null;
};

widget = {
  initialState: { tasks: [], total: 0, at: 0, armed: null, byTap: false, twoTaps: false }, refreshMinutes: EVERY,
  leftOut: { small: ["done"] },
  async load(ctx) {
    const s = ctx.state; if (s.byTap) return;
    let r;
    try { r = await connector.call(LIST, {}); } catch (e) { if (/changes things/.test(e?.message ?? "")) { s.byTap = true; return; } throw e; }
    take(s, r, ctx.now);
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
    const small = ctx.size === "small", flat = H < 160, side = ctx.size === "wide" && !flat;
    const colW = flat ? 80 : 84, starIcon = W >= 250 && !flat, rowW = flat || side ? W - 2 * E - colW - 16 : W - 2 * E;
    const tight = !flat && rowW < 200;   // the title takes the whole width; a check disc stands beside the date
    const failed = !!ctx.loadError && now - s.at > LATE;
    const dueIn = t => (t.due ? daysUntil(t.due, now, zone) : null);
    // Over 2 weeks late goes below the rest.
    const list = [...s.tasks.filter(t => !(dueIn(t) < -14)), ...s.tasks.filter(t => dueIn(t) < -14)];
    const loaded = !!(s.at && !failed || list.length);
    const armedOn = id => !!s.armed && s.armed.id === id && s.armed.until > now;
    // Each task in 1 group: due now (late or today), due within a week, starred, the rest.
    const grp = t => { const d = dueIn(t); return d != null && d <= 0 ? 0 : d != null && d <= 7 ? 1 : t.star ? 2 : 3; };
    const cnt = [0, 1, 2, 3].map(g => list.filter(t => grp(t) === g).length), late = list.filter(t => dueIn(t) < 0).length;
    const COL = [K.accent, K.line, K.gold, K.box];
    const words = [cnt[0] && (late === cnt[0] ? cnt[0] + " overdue" : late ? cnt[0] + " due now" : cnt[0] + " due today"), cnt[1] && cnt[1] + " due soon", cnt[2] && cnt[2] + " starred", cnt[3] && cnt[3] + " other"];
    const parts = [0, 1, 2].filter(g => cnt[g]).map(g => [words[g], g === 0 ? K.red : K.soft]);
    const status = !loaded ? [] : parts.length ? parts : [[list.length ? "Nothing urgent" : "Nothing open", K.soft]];
    const again = s.byTap ? Button(M.height(32), { onClick: action("refresh"), shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }), contentPadding: PaddingValues({ horizontal: 12 }) }, say(armedOn("load") ? "Tap again" : "Load", 13, SemiBold))
      : small && list.length && !failed ? null : disc("arrowClockwise", "Refresh", action("refresh"), K.box, K.ink);
    const hero = loaded ? Column({ verticalArrangement: Arrangement.spacedBy(4) }, digits(s.total, flat ? 20 : 28), say(s.total === 1 ? "task" : "tasks", 15, Normal, K.soft))
      : say(failed ? "Not loaded" : "Tasks", flat ? 15 : 17, SemiBold, K.ink, M, { maxLines: 2 });
    // Large: shares of the whole as 1 bar, with its key.
    const bar = ctx.size === "large" && H >= 300 && list.length ? Column({ verticalArrangement: Arrangement.spacedBy(8) },
      Row(M.fillMaxWidth().height(12), { horizontalArrangement: Arrangement.spacedBy(4) }, [0, 1, 2, 3].filter(g => cnt[g]).map(g => Box(M.weight(cnt[g]).fillMaxHeight().background(COL[g], CircleShape)))),
      W >= 330 ? Row({ horizontalArrangement: Arrangement.spacedBy(12), verticalAlignment: middle }, [0, 1, 2, 3].filter(g => cnt[g]).map(g =>
        Row({ horizontalArrangement: Arrangement.spacedBy(6), verticalAlignment: middle }, Box(M.size(10).background(COL[g], CircleShape)), say(words[g], 13, Medium, g === 0 ? K.red : K.ink))))
        : say(status.slice(0, 2).map(p => p[0]).join(" · "), 13, Medium, status[0][1])) : null;
    const nStatus = flat || bar || !status.length ? 0 : side ? (H >= 190 ? 2 : 0) : small ? (H >= 190 ? 1 : 0) : 2;
    const statusText = !nStatus ? null : side ? Column({ verticalArrangement: Arrangement.spacedBy(2) }, status.slice(0, nStatus).map(([w, c]) => say(w, 13, Medium, c, M, { maxLines: 2 })))
      : say(status.slice(0, nStatus).map(p => p[0]).join(" · "), 13, Medium, status[0][1], M, { maxLines: 2 });
    const metaOf = t => {
      const d = dueIn(t), src = SRC[t.src];
      // Narrow: no star icon, so a starred task says so in gold words.
      if (d == null) return t.star && !starIcon ? ["Starred", K.goldText] : [tight && rowW < 110 ? null : src, K.soft];
      const on = sayDay(dayOf(t.due, zone), ctx.locale, { month: "short", day: "numeric" });
      const due = tight ? (d < 0 ? "Overdue" : d === 0 ? "Today" : d === 1 ? "Tomorrow" : on) : d < 0 ? "Overdue " + on : d === 0 ? "Due today" : d === 1 ? "Due tomorrow" : "Due " + on;
      return [rowW >= 300 ? due + " · " + src : due, d <= 0 ? K.red : K.soft];
    };
    let body;
    if (!list.length) {
      const [big, note] = failed ? ["No tasks shown", "Try again"] : !s.at ? (s.byTap ? ["Not loaded", "From Magá"] : ["Reading tasks", "From Magá"]) : ["All done", "Nothing open"];
      body = well(flat || side ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), { verticalArrangement: Arrangement.spacedBy(4, middle), horizontalAlignment: Alignment.CenterHorizontally },
        H >= 280 ? Icon(s.at && !failed ? "checkCircleFilled" : "checklist", M.size(28), { tint: K.accent }) : null,
        say(big, 17, SemiBold, K.ink, M, { maxLines: 2, textAlign: TextAlign.Center }), small || flat ? null : say(note, 15, Normal, K.soft, M, { maxLines: 2, textAlign: TextAlign.Center }));
    } else {
      const lines = small && H < 190 ? 1 : 2;
      const top = flat ? 24 : side ? 2 * E : 2 * E + 61 + 12 + (bar ? 50 : nStatus ? 30 : 0);
      const k = Math.min(list.length, fits(H - top, flat ? 48 : small ? (lines === 1 ? 44 : 62) : tight && side ? 96 : tight ? 76 : 62, ctx));
      const row = (i, t) => {
        const armed = armedOn(t.id), says = (armed ? "Tap again, done: " : "Done: ") + t.title, [meta, tone] = metaOf(t);
        const ctl = small ? null : (tight && !side) || flat ? disc("check", says, action("done", { id: t.id }), armed ? K.accent : K.box, armed ? K.onAccent : K.ink)
          : (armed ? Button : OutlinedButton)(M.width(84).height(32).semantics({ contentDescription: says }), { onClick: action("done", { id: t.id }), shape: CircleShape, contentPadding: PaddingValues({ horizontal: 8 }),
              ...(armed ? { colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }) } : { border: BorderStroke(1, K.line), colors: ButtonDefaults.outlinedButtonColors({ contentColor: K.ink }) }) }, say(armed ? "Tap again" : "Done", 13, Medium));
        const title = Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(4) },
          t.star && starIcon ? Icon("starFilled", M.size(20), { tint: K.gold, contentDescription: "Starred" }) : null, say(t.title, 13, SemiBold, K.ink, M.weight(1).padding({ end: 4 }), { maxLines: lines }));
        const open = M.fillMaxWidth().fillParentMaxHeight(1 / k).clickable(openUrl(TASKS));
        // Small: no Done (no room). Wide but narrow: the date on its own line, Done in words under it.
        if (small) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title, meta ? say(meta, 13, Normal, tone, M, { maxLines: 2 }) : null);
        if (tight && side) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title, meta ? say(meta, 13, Normal, tone) : null, Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.End }, ctl));
        if (tight) return Column(open, { verticalArrangement: Arrangement.spacedBy(4, middle) }, title,
          Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: middle }, meta ? say(meta, 13, Normal, tone, M.weight(1)) : Spacer(M.weight(1)), ctl));
        return Row(open, { horizontalArrangement: Arrangement.spacedBy(12), verticalAlignment: middle },
          Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, title, flat || !meta ? null : say(meta, 13, Normal, tone)), ctl);
      };
      body = LazyColumn(flat || side ? M.weight(1).fillMaxHeight() : M.fillMaxWidth().weight(1), itemsIndexed(list, { key: (i, t) => t.id }, row));
    }
    // Wide: the count stands beside the rows. Small, tall and large: over them.
    const root = flat ? Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { horizontalArrangement: Arrangement.spacedBy(16) },
        loaded ? Row(M.width(colW), { horizontalArrangement: Arrangement.spacedBy(8) }, Column(M.weight(1), hero), again) : Column(M.width(colW), { verticalArrangement: Arrangement.spacedBy(6) }, hero, again), body)
      : side ? Row(M.fillMaxSize().padding(E), { horizontalArrangement: Arrangement.spacedBy(16) },
        Column(M.width(colW).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(6) }, hero, statusText, Spacer(M.weight(1)), again), body)
      : Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(12) },
        Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(8), verticalAlignment: Alignment.Top }, Column(M.weight(1), hero), again), bar, statusText, body);
    return Surface({ color: K.ground, contentColor: K.ink }, root);
  },
};
