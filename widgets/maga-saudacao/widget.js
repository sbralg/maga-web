const M = Modifier, { Normal, Medium, SemiBold, Bold } = FontWeight, middle = Alignment.CenterVertically;
// TABLETS: a tablet cell is much larger than a phone's, so the whole layout scales up by Z (1 on phones, up to 1.3).
// render works in phone-sized dp (the cell divided by Z), and z() turns each length and font size back into real dp.
let Z = 1;
const z = v => Math.round(v * Z * 2) / 2;
const REF = { small: [179, 204], wide: [374, 204], tall: [179, 419], large: [374, 419] };
const zOf = ctx => { const [w, h] = REF[ctx.size] ?? REF.large, r = Math.min(ctx.width / w, ctx.height / h); return Math.min(1.3, Math.max(1, 1 + (r - 1.15) * 0.75)); };
// The Magá web app's palette (shared-base.css): cream / warm dark, crimson accent.
const K = { ground: ColorProvider("#FAF8F4", "#17120F"), ink: ColorProvider("#1A1A1A", "#F3EDE3"), soft: ColorProvider("#5F6670", "#A99F92"), box: ColorProvider("#E8E2D6", "#372C24"),
  onAccent: ColorProvider("#FDF3E7", "#FDF3E7"), num: ColorProvider("#9B1C1C", "#F08A80") };
const HOJE = "https://sbralg.github.io/maga-web/hoje.html", LOC = "pt-BR", SUM = "maga_daily_summary", EVERY = 30;
// Before the first summary loads: the Hoje page's own fallback line.
const FALLBACK = "Bom dia! Que o dia renda coisas boas por aqui. 💛";
// maga_daily_summary answers "Daily summary for YYYY-MM-DD (generated <ISO time>)" then the JSON payload.
// saudacao is the message; resumo_triagem ("E-mail: 24 · WhatsApp: 170 msgs · ...") gives the day's numbers.
const parseSummary = r => {
  const t = typeof r.text === "string" ? r.text : "", d = t.match(/summary for (\d{4}-\d{2}-\d{2})/), g = t.match(/generated (\d{4}-\d{2}-\d{2}T[\d:.]+(?:Z|[+-]\d{2}:\d{2}))/), a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (!d || a < 0 || b < a) throw new Error("maga_daily_summary gave another shape");
  const p = JSON.parse(t.slice(a, b + 1)), tri = typeof p.resumo_triagem === "string" ? p.resumo_triagem : "";
  const stats = tri.split("·").map(part => { const m = part.match(/^\s*([^:]{1,20}):\s*(\d[\d.]*)\s*(.*)$/); return m ? { key: m[1].trim(), n: m[2], sub: m[3].trim().slice(0, 24) } : null; }).filter(Boolean).slice(0, 4);
  return { date: d[1], at: g ? Date.parse(g[1]) || null : null, text: typeof p.saudacao === "string" ? p.saudacao.trim().slice(0, 400) : "", stats };
};
// Magá's "M", from assets/whatsmaga.svg (a widget with a connector can show no photo), in a 96 viewport, on a crimson disc.
const MPATH = "M58.6 20.3C58.6 20.3 56.8 19.6 56.8 19.6 56.8 19.6 54.1 19.6 54.1 19.6 54.1 19.6 52.8 19.8 52.5 20.1 52.1 20.3 52.6 17.5 51.5 21.2 50.3 24.9 44.3 46.7 44.3 46.7 44.3 46.7 40.4 27.3 39.6 23.9 38.8 20.6 39 23.1 38.6 22.8 38.3 22.6 37 22.1 37 22.1 37 22.1 34.2 22 34.2 22 34.2 22 32.8 22.6 32.8 22.6 32.8 22.6 29.3 39.6 28.3 43.8 27.3 47.9 26.7 49.7 25.7 52.2 24.7 54.7 21.1 61.7 21.1 61.7 21.1 61.7 21.5 63.1 21.5 63.1 21.5 63.1 23.1 63.9 23.1 63.9 23.1 63.9 25.3 63.8 25.3 63.8 25.3 63.8 26.7 63.1 26.7 63.1 26.7 63.1 27.4 62.7 27.9 61.5 28.4 60.2 30.3 54.3 30.3 54.3 30.3 54.3 33.9 43.7 33.9 43.7 33.9 43.7 34.8 54.6 34.8 54.6 34.8 54.6 35.4 59.7 35.8 60.8 36.2 61.9 36.7 61.9 37.6 62.2 38.4 62.5 41.7 63 41.7 63 41.7 63 43.8 62.9 43.8 62.9 43.8 62.9 45.9 62.1 46.3 61.8 46.8 61.5 46.2 64.5 47 60.6 47.9 56.7 52.4 33.9 52.4 33.9 52.4 33.9 53.2 38 53.2 38 53.2 38 54.7 55.7 55 59.2 55.4 62.7 55.6 62.3 56 63.1 56.4 63.9 57.9 64.8 57.9 64.8 57.9 64.8 60.6 65.5 60.6 65.5 60.6 65.5 66.4 65.2 66.4 65.2 66.4 65.2 68.2 64.6 68.2 64.6 68.2 64.6 70 63.3 70 63.3 70 63.3 71.4 60 71.4 60 71.4 60 74.9 45.3 74.9 45.3 74.9 45.3 74.3 44.4 74.1 44.4 73.9 44.3 73.9 42.9 73.2 44.9 72.5 46.9 70.1 57.2 69.2 58.6 68.3 60 66.9 54.8 66.9 54.8 66.9 54.8 60.7 27.1 59.6 22.3 58.4 17.5 58.6 20.3 58.6 20.3Z";
const RED = ColorProvider("#A21116", "#C0392F");
const avatar = sz => Canvas(M.size(z(sz)).semantics({ contentDescription: "Magá" }), { viewport: [96, 96] }, d => {
  d.drawCircle({ color: RED, radius: 48, center: Offset(48, 48) });
  d.translate(0, 6.5, () => d.drawPath({ path: Path(MPATH), color: K.onAccent }));
});
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: z(size), fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const disc = (icon, says, onClick, fill, ink) => FilledIconButton(M.size(z(32)), { onClick, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(z(20)), { bold: true, contentDescription: says }));
// THE BUBBLE: the message in a box with a comic tail, "left" (at an avatar beside it) or "up" (at an avatar over it, its tip at tipX dp from the start).
// The time line: 11 sp, 2 lines where the bubble is narrow. fill: the box takes the height given to the bubble.
const PAD = 12;
const bubble = (o) => {
  const box = Column((o.fill ? M.fillMaxSize() : M.fillMaxWidth()).background(K.box, RoundedCornerShape(z(16))).padding({ horizontal: z(PAD), vertical: z(8) }), { verticalArrangement: Arrangement.spacedBy(z(3), o.fill ? middle : Alignment.Top) },
    say(o.text, o.fs, Normal, K.ink, M, { maxLines: o.lines, lineHeight: z(o.lh) }),
    o.when ? say(o.when, 11, Normal, K.soft, M, { maxLines: 2 }) : null);
  // The box moves 2 dp over the tail's base, so no seam shows between them.
  return o.tail === "left"
    ? Row(o.m.clickable(openUrl(HOJE)), Canvas(M.size(z(12), z(34)), { viewport: [12, 34] }, d => d.drawPath({ path: Path(TAIL_LEFT), color: K.box })), Column(M.weight(1).fillMaxHeight().offset(z(-2), z(0)), box))
    : Column(o.m.clickable(openUrl(HOJE)), Canvas(M.size(z(36), z(TAIL_H + 2)), { viewport: [36, 22] }, d => d.drawPath({ path: Path(tailUp(o.tipX)), color: K.box })), Column((o.fill ? M.fillMaxWidth().weight(1) : M.fillMaxWidth()).offset(z(0), z(-2)), box));
};
// A comic tail: 2 curves from a base on the box's flat edge (clear of its 16 dp corner) to a tip that leans
// toward the avatar. Up: base x 19 to 35 on the box's top, tip at tipX (the avatar's middle, less 4). Left: base y 17 to 31.
const tailUp = tipX => { const t = Math.max(4, Math.min(28, tipX));
  // It curves to the left: the left edge bows out, the right edge sweeps in under it.
  return "M20 22 C9 19 " + t + " 13 " + t + " 0 C" + (t + 2) + " 13 25 20 36 22 Z"; };
const TAIL_H = 20;   // what the up tail adds to the bubble's height (22 drawn, 2 under the box)
const TAIL_LEFT = "M13 17 C8 17 3 15 0 12 C3 18 8 26 13 31 Z";
// How many lines a text takes at a font size in a width (0.55 of the size a letter, with some slack).
const needLines = (text, fs, w) => Math.max(1, Math.ceil(text.length * 0.56 * fs / Math.max(40, w) * 1.03));
// THE DAY'S NUMBERS (one tap opens Hoje). Large: 2 x 2 tiles. Tall: 1 line each in a box. Wide: a strip of 4 under the bubble.
const tile = st => Row(M.weight(1).fillMaxHeight().background(K.box, RoundedCornerShape(z(16))).padding({ horizontal: z(12), vertical: z(8) }), { horizontalArrangement: Arrangement.spacedBy(z(8)), verticalAlignment: middle },
  say(st.n, 20, Bold, K.num, M, { fontFeatureSettings: "tnum" }),
  Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(z(2)) }, say(st.key, 13, SemiBold, K.ink), st.sub ? say(st.sub, 13, Normal, K.soft, M, { maxLines: 2 }) : null));
const tiles = (stats, m) => Column(m.clickable(openUrl(HOJE)), { verticalArrangement: Arrangement.spacedBy(z(8)) },
  [0, 2].filter(i => stats[i]).map(i => Row(M.fillMaxWidth().weight(1), { horizontalArrangement: Arrangement.spacedBy(z(8)) }, tile(stats[i]), stats[i + 1] ? tile(stats[i + 1]) : Spacer(M.weight(1)))));
// A row of the list: the number beside its words, or over them in a narrow cell.
const statRow = (st, narrow) => narrow
  ? Column(M.fillMaxWidth().heightIn({ min: z(44) }).clickable(openUrl(HOJE)).padding({ vertical: z(4) }), { verticalArrangement: Arrangement.spacedBy(z(2), middle) },
      say(st.n, 20, Bold, K.num, M, { fontFeatureSettings: "tnum" }), say(st.key, 13, SemiBold, K.ink), st.sub ? say(st.sub, 13, Normal, K.soft, M, { maxLines: 2 }) : null)
  : Row(M.fillMaxWidth().heightIn({ min: z(44) }).clickable(openUrl(HOJE)), { horizontalArrangement: Arrangement.spacedBy(z(10)), verticalAlignment: middle },
      say(st.n, 20, Bold, K.num, M.width(z(44)), { fontFeatureSettings: "tnum" }),
      Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(z(2)) }, say(st.key, 13, SemiBold, K.ink), st.sub ? say(st.sub, 13, Normal, K.soft, M, { maxLines: 2 }) : null));
const strip = (stats, m) => Row(m.clickable(openUrl(HOJE)), { horizontalArrangement: Arrangement.spacedBy(z(8)) },
  stats.map(st => Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(z(0)) }, say(st.n, 17, Bold, K.num, M, { fontFeatureSettings: "tnum" }), say(st.key, 11, Medium, K.soft))));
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
// Short, for the 4 x 1 line: "10:49" today, "ontem", else "24/12".
const whenShort = (g, now, zone) => { const at = g.at ?? dayOf(g.date, zone) * DAY, d = daysUntil(g.at ?? g.date, now, zone);
  return d === 0 && g.at ? formatOf(LOC, { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(new Date(at)) : d === -1 ? "ontem" : sayDay(dayOf(g.at ?? g.date, zone), LOC, { day: "2-digit", month: "2-digit" }); };
// Always the last message that loaded: a summary with no message keeps the one before.
const take = (s, r) => {
  const g = parseSummary(r);
  if (s.twoTaps === SUM && !s.armed) s.byTap = s.twoTaps = false;
  if (g.text) s.greet = g;
  s.at = Date.now(); s.armed = null;
};

widget = {
  initialState: { greet: null, at: 0, armed: null, byTap: false, twoTaps: false }, refreshMinutes: EVERY,
  async load(ctx) {
    const s = ctx.state; if (s.byTap) return;
    let r;
    try { r = await connector.call(SUM, {}); } catch (e) { if (/changes things/.test(e?.message ?? "")) { s.byTap = true; return; } throw e; }
    take(s, r);
  },
  timeline(ctx) { const a = ctx.state.armed;
    return [a && a.until > ctx.now ? { at: a.until, state: { armed: null } } : null, ...midnights(ctx.now, 2)].filter(Boolean).sort((x, y) => x.at - y.at); },
  actions: {
    async refresh(ctx) {
      const s = ctx.state; if (!s.byTap) return widget.load(ctx);
      let r;
      try { r = await connector.call(SUM, {}); } catch (e) { if (!e.declined) throw e; if (e.confirm) { s.armed = { id: "load", until: ctx.now + 20000 }; s.twoTaps = SUM; } return; }
      if (!r.text && r.data == null) return;
      take(s, r);
    },
  },
  render(ctx) {
    Z = zOf(ctx);
    const W = ctx.width / Z, H = ctx.height / Z, s = ctx.state, now = ctx.now, zone = ctx.timeZone, fsc = Math.min(ctx.fontScale, 1.3);
    const E = W < 150 || H < 130 ? 16 : 20, iw = W - 2 * E, ih = H - 2 * E, flat = H < 160;
    const g = s.greet, text = g ? g.text : FALLBACK, when = g ? whenOf(g, now, zone) : null, stats = g ? g.stats : [];
    const armed = !!s.armed && s.armed.until > now;
    const again = s.byTap ? Button(M.height(z(32)), { onClick: action("refresh"), shape: CircleShape, colors: ButtonDefaults.buttonColors({ containerColor: RED, contentColor: K.onAccent }), contentPadding: PaddingValues({ horizontal: z(12) }) }, say(armed ? "Confirmar" : "Carregar", 13, SemiBold))
      : disc("arrowClockwise", "Atualizar", action("refresh"), K.box, K.ink);
    // Lines that fit in a height for the text (bubble padding and the time line, 1 or 2 lines, taken off).
    const timeH = w => (when ? 3 + 14 * Math.min(2, needLines(when, 11, w)) * fsc : 0);
    const fitLines = (room, lh, w) => Math.max(1, Math.floor((room - 16 - timeH(w)) / (lh * fsc)));
    // Where the room is short: the whole message and then the day's numbers, in 1 list that scrolls.
    // In a list the bubble is at most about 1.6 x the cell high; past that it ends in dots, and a tap opens Hoje.
    const capLines = lh => Math.max(2, Math.floor((1.6 * H - 60) / (lh * fsc)));
    const list = (bub, m, narrow) => LazyColumn(m, item({ key: "msg" }, Column(M.fillMaxWidth().padding({ bottom: z(8) }), bub)), itemsIndexed(stats, { key: (i, st) => i + st.key }, (i, st) => statRow(st, narrow)));
    let root;
    // Also in a short 4 x 2 (under 190 dp high), where a head would leave the message 2 lines.
    if (ctx.size === "wide" && (flat || H < 190) && !s.byTap) {
      // 4 x 1: the message alone, in a box as wide and high as the widget. The other parts (M, refresh, numbers, time)
      // stay in the other sizes; a tap anywhere opens Hoje. The font is the largest of 15 to 12 sp at which the whole
      // message fits (the messages run about 130 to 200 characters); past that it ends in dots at 12.
      const textW = iw - 24, room = H - 16 - 12;
      const [fs, lh] = [[15, 19], [14, 18], [13, 16], [12, 15]].find(([f, l]) => Math.ceil(text.length * 0.55 * f / textW) <= Math.floor(room / (l * fsc))) ?? [12, 15];
      root = Box(M.fillMaxSize().padding({ horizontal: z(E), vertical: z(8) }),
        Column(M.fillMaxSize().background(K.box, RoundedCornerShape(z(16))).padding({ horizontal: z(12), vertical: z(6) }), { verticalArrangement: Arrangement.Center },
          say(text, fs, Normal, K.ink, M, { maxLines: Math.max(1, Math.floor(room / (lh * fsc))), lineHeight: z(lh) })));
    } else if (ctx.size === "wide" && !flat) {
      // 4 x 2: the top of the large size. A head (M, "Magá · Resumo do dia", refresh), the bubble under it with the
      // message at the largest of 17 to 12 sp at which it fits whole, and its time. No numbers: the message is the point.
      const av = 36, textW = iw - 2 * PAD, room = ih - av - 8 - TAIL_H;
      const [fs, lh] = [[17, 23], [15, 20], [14, 18], [13, 16], [12, 15]].find(([f, l]) => Math.ceil(text.length * 0.55 * f / textW) <= fitLines(room, l, textW)) ?? [12, 15];
      const head = Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(z(10)), verticalAlignment: middle },
        avatar(av), Column(M.weight(1), say("Magá", 15, SemiBold, K.ink), say("Resumo do dia", 13, Normal, K.soft)), again);
      root = Column(M.fillMaxSize().padding(z(E)), { verticalArrangement: Arrangement.spacedBy(z(8)) }, head,
        bubble({ text, when, fs, lh, lines: fitLines(room, lh, textW), fill: true, tail: "up", tipX: av / 2 - 9, m: M.fillMaxWidth().weight(1) }));
    } else if (ctx.size === "wide") {
      // Landscape flat cell while "Carregar" shows: avatar and button at the start, the message in a list beside them.
      // Avatar and refresh in a column at the start, the bubble beside them with its tail at the avatar.
      // 320 wide or more (not flat): the numbers as a strip under the bubble. Else 1 list.
      const av = flat ? 32 : 48, fs = 13, lh = 17, colW = s.byTap ? 96 : av + 8, textW = iw - colW - 4 - 8 - 2 * PAD, withStrip = !flat && iw >= 320 && stats.length > 0;
      const lines = Math.min(needLines(text, fs, textW), fitLines((flat ? H - 24 : ih) - (withStrip ? 8 + 36 * fsc : 0), lh, textW));
      root = Row(M.fillMaxSize().padding(flat ? { horizontal: z(E), vertical: z(12) } : z(E)), { horizontalArrangement: Arrangement.spacedBy(z(4)) },
        Column(M.width(z(colW)).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(z(8)) }, avatar(av), Spacer(M.weight(1)), again),
        withStrip ? Column(M.weight(1).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(z(8)) },
            bubble({ text, when, fs, lh, lines, tail: "left", fill: true, m: M.fillMaxWidth().weight(1) }), strip(stats, M.fillMaxWidth().padding({ start: z(20) })))
          : list(bubble({ text, when, fs, lh, lines: Math.min(needLines(text, fs, textW), capLines(lh)), tail: "left", m: M.fillMaxWidth() }), M.weight(1).fillMaxHeight(), textW < 150));
    } else {
      // Small, tall and large: a head (avatar, name in large, refresh), the bubble under it (tail up at the avatar), then the numbers.
      const large = ctx.size === "large", av = large ? 52 : ctx.size === "tall" ? 44 : 36, textW = iw - 2 * PAD;
      // "Carregar" (a server that does not mark its reads) goes under the rest where the head has no room for it.
      const loadBelow = s.byTap && iw < 220;
      const head = Row(M.fillMaxWidth(), { horizontalArrangement: Arrangement.spacedBy(z(12)), verticalAlignment: middle },
        avatar(av),
        large ? Column(M.weight(1).clickable(openUrl(HOJE)), { verticalArrangement: Arrangement.spacedBy(z(2)) }, say("Magá", 17, SemiBold, K.ink), say("Resumo do dia", 13, Normal, K.soft)) : Spacer(M.weight(1)),
        loadBelow ? null : again);
      const rest = ih - Math.max(av, 32) - 8 - (loadBelow ? 40 : 0);
      // Large: the bubble, then 2 x 2 tiles, if the bubble keeps 3 lines or more over them. Else (and in small and tall) 1 list.
      // The tiles keep a fixed height; the bubble takes the rest, at the largest of 20, 17 and 15 sp at which the whole message fits.
      // Tiles need 290 dp of width; narrower large cells take the list.
      const tilesH = Math.round(2 * 64 * fsc + 8), room = rest - TAIL_H - 12 - tilesH;
      const [fs, lh] = [[20, 26], [17, 23], [15, 20]].find(([f, l]) => Math.ceil(text.length * 0.52 * f / textW) <= fitLines(room, l, textW)) ?? [15, 20];
      const roomLines = fitLines(room, lh, textW), useTiles = large && iw >= 290 && stats.length > 0 && roomLines >= 3;
      const body = useTiles
        ? [bubble({ text, when, fs, lh, lines: roomLines, fill: true, tail: "up", tipX: av / 2 - 9, m: M.fillMaxWidth().weight(1) }), tiles(stats, M.fillMaxWidth().height(z(tilesH)).padding({ top: z(4) }))]
        : (() => { const lfs = textW >= 200 ? 15 : 13, llh = lfs === 15 ? 20 : 17;
            return [list(bubble({ text, when, fs: lfs, lh: llh, lines: Math.min(needLines(text, lfs, textW), capLines(llh)), tail: "up", tipX: av / 2 - 9, m: M.fillMaxWidth() }), M.fillMaxWidth().weight(1), iw < 150)]; })();
      root = Column(M.fillMaxSize().padding(z(E)), { verticalArrangement: Arrangement.spacedBy(z(8)) }, head, ...body, loadBelow ? again : null);
    }
    // A tap anywhere that is not a control (the M, gaps, edges) falls through to this layer behind all, which opens Hoje.
    return Surface({ color: K.ground, contentColor: K.ink }, Box(M.fillMaxSize(), Box(M.matchParentSize().clickable(openUrl(HOJE)).semantics({ contentDescription: "Abrir Hoje" })), root));
  },
};
