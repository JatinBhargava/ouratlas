/**
 * The City Edition: sixteen pages for a weekly issue about one city, set with a
 * sample edition of Bengaluru news (17–20 December 2026, with a look ahead to New Year's Eve).
 *
 * Written here rather than drawn on the design canvas, so it is not in
 * `pages.json` (which only `scripts/studio.ts` writes). `loadStudio` adds it to
 * the shelves after the canvas's own sections, in the same lazy chunk.
 *
 * The other complete issues tell one story; a city edition carries many short
 * ones, so its pages are built for that: a front page with teasers, contents by
 * section, big figures, a timeline of one story's moving dates, briefs, a claim check with a verdict stamp on each row,
 * two readings of a story side by side, a transit route, rider questions answered, a civic tracker (a table of one story's deadlines, each with its status),
 * a glossary of the week's terms, scorecards, a run of dates, a reader's page and a sources page. Every page is sized in container units (`cqw`) against its own
 * 780px width, so it draws the same at any scale the studio shows it.
 *
 * Only the site's Instrument Serif is a webfont here; the sans and mono are
 * system stacks, like the rest of the studio. The route diagram is inline SVG,
 * which the editor leaves alone (`fill-in.tsx` skips anything inside `svg`),
 * so its station names are part of the drawing, not text to retype. This
 * edition's new layout, the timeline on page 5, replaced the then-and-now
 * pair: the Blue Line has had six opening dates in print, and two columns
 * could show only the first and the last, while a spine of dates in order of
 * the date each names, with a "today" marker, shows how the target kept moving
 * and which of them have already passed. The earlier new layouts (the claim
 * check, the civic tracker, the glossary) stay. The issue is capped at sixteen
 * pages. A quiet window is printed as one: a section with nothing verifiable
 * says it found none, rather than padding.
 *
 * The photographs are openly licensed (Wikimedia Commons, carried from earlier
 * editions because Commons could not be reached this run), credited on the
 * last page, and named `blr-*` in `src/lib/studio.ts`.
 */

import type { StudioPage, StudioSection } from "@/lib/studio";

const CSS = `.page {
  --paper: #fdfdfc; --ink: #1b191e; --muted: #6b6672; --rule: #dad7de;
  --purple: #7a2c8c; --green: #23884a; --yellow: #c99a06; --pink: #cf437d; --blue: #2a63b3;
  --display: "Instrument Serif", ui-serif, Georgia, "Times New Roman", serif;
  --sans: "Helvetica Neue", Helvetica, Arial, "Liberation Sans", sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  container-type: inline-size; position: relative; width: 780px; height: 1040px; box-sizing: border-box;
  background: var(--paper); color: var(--ink); overflow: hidden;
  font-family: var(--sans); font-size: 2.3cqw; line-height: 1.45;
}
.page * { box-sizing: border-box; }
.pin { position: absolute; inset: 6.5cqw 7cqw 8.5cqw; display: flex; flex-direction: column; gap: 2.6cqw; min-height: 0; }
.folio { position: absolute; left: 7cqw; right: 7cqw; bottom: 3.4cqw; display: flex; justify-content: space-between; font-family: var(--mono); font-size: 1.55cqw; color: var(--muted); letter-spacing: 0.04em; text-transform: uppercase; }
.lbl { font-family: var(--sans); font-weight: 600; font-size: 1.55cqw; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted); }
.lbl.c { color: var(--c, var(--muted)); }
.hd { font-family: var(--display); font-weight: 400; line-height: 0.98; letter-spacing: -0.005em; margin: 0; text-wrap: balance; }
.src { font-family: var(--mono); font-size: 1.45cqw; color: var(--muted); line-height: 1.4; }
.cap { font-size: 1.6cqw; color: var(--muted); line-height: 1.35; }
.photo { display: block; width: 100%; height: 100%; object-fit: cover; }
.lines { display: flex; gap: 0.6cqw; height: 0.9cqw; }
.lines i { flex: 1; }
.flag { display: inline-block; font-family: var(--mono); font-size: 1.4cqw; color: var(--paper); background: var(--pink); padding: 0.15cqw 0.8cqw; border-radius: 0.4cqw; letter-spacing: 0.04em; vertical-align: 0.2cqw; }
.page p { margin: 0; }

/* 01 City Front */
.front .mast { display: flex; align-items: baseline; justify-content: space-between; gap: 2cqw; }
.front .mast h3 { font-size: 13.5cqw; }
.front .mast h3 i { font-style: italic; color: var(--purple); }
.front .date { font-family: var(--mono); font-size: 1.55cqw; color: var(--muted); text-align: right; text-transform: uppercase; letter-spacing: 0.05em; line-height: 1.5; }
.front .hero { flex: 1 1 auto; min-height: 0; position: relative; }
.front .hero .cap { position: absolute; left: 1.4cqw; bottom: 1.2cqw; color: #fff; text-shadow: 0 0 0.6cqw rgba(0,0,0,0.7); font-size: 1.4cqw; }
.front .lead { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); gap: 3cqw; align-items: end; }
.front .lead h4 { font-size: 6.4cqw; }
.front .lead p { font-size: 2.15cqw; color: var(--muted); }
.teasers { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2.4cqw; border-top: 0.25cqw solid var(--ink); padding-top: 1.6cqw; }
.teasers div { display: grid; gap: 0.5cqw; align-content: start; border-left: 0.6cqw solid var(--c); padding-left: 1.4cqw; }
.teasers b { font-family: var(--display); font-weight: 400; font-size: 2.9cqw; line-height: 1.02; }
.teasers span { font-family: var(--mono); font-size: 1.45cqw; color: var(--muted); }

/* 02 Section Index */
.index .route { position: relative; display: grid; gap: 0; margin-top: 1cqw; }
.index .route::before { content: ""; position: absolute; left: 2.85cqw; top: 3cqw; bottom: 3cqw; width: 0.9cqw; background: linear-gradient(var(--purple) 0 16%, var(--green) 16% 32%, var(--pink) 32% 48%, var(--blue) 48% 64%, var(--yellow) 64% 80%, var(--purple) 80% 100%); border-radius: 1cqw; }
.stop { position: relative; display: grid; grid-template-columns: 6.6cqw minmax(0, 1fr) auto; gap: 2.2cqw; align-items: center; padding: 0.1cqw 0; }
.stop .dot { width: 6.6cqw; height: 6.6cqw; border-radius: 50%; background: var(--paper); border: 0.9cqw solid var(--c); display: grid; place-items: center; font-family: var(--mono); font-size: 1.9cqw; font-weight: 500; position: relative; z-index: 1; }
.stop b { font-family: var(--display); font-weight: 400; font-size: 4.1cqw; line-height: 1; display: block; }
.stop span { font-size: 1.95cqw; color: var(--muted); }
.stop .pg { font-family: var(--mono); font-size: 1.6cqw; color: var(--muted); }
.index .how { margin-top: auto; border-top: 0.15cqw solid var(--rule); padding-top: 1.8cqw; font-size: 1.9cqw; color: var(--muted); display: grid; gap: 0.6cqw; }

/* 03 By the Numbers */
.numbers .grid { flex: 1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); border-top: 0.25cqw solid var(--ink); }
.numbers .n { padding: 2.2cqw 2.4cqw 1.6cqw 0; border-bottom: 0.15cqw solid var(--rule); display: flex; flex-direction: column; gap: 0.9cqw; }
.numbers .n:nth-child(even) { padding-left: 2.6cqw; border-left: 0.15cqw solid var(--rule); }
.numbers .n strong { font-family: var(--display); font-weight: 400; font-size: 10.5cqw; line-height: 0.9; color: var(--c); font-variant-numeric: lining-nums tabular-nums; letter-spacing: -0.02em; }
.numbers .n p { font-size: 2.05cqw; line-height: 1.35; }
.numbers .n .src { margin-top: auto; }

/* 04 Broadsheet Lead */
.lead-pg h3 { font-size: 7.4cqw; }
.lead-pg .stand { font-size: 2.35cqw; color: var(--muted); max-width: 88%; }
.lead-pg .body { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: auto minmax(0, 1fr); gap: 1.8cqw 2.6cqw; }
.lead-pg .ph { grid-column: 2 / 4; grid-row: 1; display: grid; gap: 0.8cqw; }
.lead-pg .ph img { aspect-ratio: 16 / 9; height: auto; }
.lead-pg .c1 { grid-column: 1; grid-row: 1 / 3; }
.lead-pg .c2 { grid-column: 2; grid-row: 2; }
.lead-pg .c3 { grid-column: 3; grid-row: 2; }
.lead-pg .col { font-size: 2.05cqw; line-height: 1.46; display: grid; gap: 1.1cqw; align-content: start; text-align: left; hyphens: auto; }
.lead-pg .c1 p:first-child::first-letter { font-family: var(--display); float: left; font-size: 7.2cqw; line-height: 0.8; padding: 0.6cqw 0.8cqw 0 0; color: var(--purple); }
.pull { font-family: var(--display); font-style: italic; font-size: 3.4cqw; line-height: 1.08; color: var(--purple); border-top: 0.25cqw solid var(--purple); padding-top: 1.2cqw; }

/* 05 Timeline */
.tl h3 { font-size: 7.4cqw; }
.tl .stand { font-size: 2.1cqw; color: var(--muted); max-width: 92%; }
.tl .spine { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: space-between; border-top: 0.25cqw solid var(--ink); padding-top: 1cqw; }
.tl .spine::before { content: ""; position: absolute; left: 21.4cqw; top: 2cqw; bottom: 2cqw; width: 0.7cqw; margin-left: -0.35cqw; background: var(--rule); border-radius: 1cqw; }
.tl .nd { position: relative; display: grid; grid-template-columns: 17cqw 6cqw minmax(0, 1fr); gap: 0 1.4cqw; align-items: start; }
.tl .nd em { font-style: normal; font-family: var(--mono); font-size: 1.7cqw; letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); text-align: right; padding-top: 0.4cqw; }
.tl .nd .dot { justify-self: center; width: 3.2cqw; height: 3.2cqw; margin-top: 0.3cqw; border-radius: 50%; background: var(--paper); border: 0.8cqw solid var(--c); position: relative; z-index: 1; }
.tl .nd > div { display: grid; gap: 0.3cqw; align-content: start; }
.tl .nd b { font-family: var(--display); font-weight: 400; font-size: 3.3cqw; line-height: 1; }
.tl .nd p { font-size: 1.8cqw; line-height: 1.32; }
.tl .nd .src { font-size: 1.35cqw; }
.tl .nd.today em { color: var(--green); font-weight: 600; }
.tl .nd.today b { color: var(--green); font-size: 2.6cqw; }
.tl .nd.today .dot { background: var(--green); }
.tl .note { border-top: 0.15cqw solid var(--rule); padding-top: 1.3cqw; font-size: 1.8cqw; line-height: 1.4; color: var(--muted); }

/* 06 Desk Briefs */
.briefs-pg h3 { font-size: 7.8cqw; }
.briefs-pg .grid { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 0; border-top: 0.25cqw solid var(--ink); }
.brief { padding: 2.2cqw 2.4cqw 1.8cqw 0; display: flex; flex-direction: column; gap: 1cqw; border-bottom: 0.15cqw solid var(--rule); min-height: 0; }
.brief:nth-child(even) { padding-left: 2.6cqw; padding-right: 0; border-left: 0.15cqw solid var(--rule); }
.brief .where { font-family: var(--mono); font-size: 1.5cqw; color: var(--green); text-transform: uppercase; letter-spacing: 0.06em; }
.brief b { font-family: var(--display); font-weight: 400; font-size: 4.2cqw; line-height: 1; }
.brief p { font-size: 2.3cqw; line-height: 1.42; }
.brief .shot { flex: 1 1 auto; min-height: 0; position: relative; }
.brief .shot .cap { position: absolute; left: 1cqw; bottom: 0.8cqw; color: #fff; text-shadow: 0 0 0.6cqw rgba(0,0,0,0.75); font-size: 1.3cqw; }
.brief .src { margin-top: auto; }

/* 07 Claim Check */
.cc h3 { font-size: 7.4cqw; }
.cc .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.cc .list { flex: 1; min-height: 0; display: grid; grid-auto-rows: minmax(0, 1fr); border-top: 0.25cqw solid var(--ink); }
.cc .row { display: grid; grid-template-columns: minmax(0, 1fr) 18cqw; gap: 3cqw; padding: 1.2cqw 0; border-bottom: 0.15cqw solid var(--rule); min-height: 0; align-items: start; }
.cc .row > div:first-child { display: grid; gap: 0.5cqw; align-content: start; }
.cc .k { font-family: var(--mono); font-size: 1.4cqw; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.cc .row b { font-family: var(--display); font-weight: 400; font-size: 3.4cqw; line-height: 1; }
.cc .row p { font-size: 1.85cqw; line-height: 1.38; }
.cc .stamp { margin-top: 0.6cqw; border: 0.4cqw solid var(--c); color: var(--c); border-radius: 0.8cqw; padding: 1cqw 0.8cqw; text-align: center; font-family: var(--mono); font-weight: 600; font-size: 1.55cqw; letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.25; transform: rotate(-3deg); }
.cc .foot { border-top: 0.15cqw solid var(--rule); padding-top: 1.3cqw; font-size: 1.8cqw; line-height: 1.4; color: var(--muted); }

/* 08 Two Reports */
.two .band { height: 27%; flex: none; position: relative; }
.two .band .cap { position: absolute; right: 1.2cqw; bottom: 1cqw; color: #fff; text-shadow: 0 0 0.6cqw rgba(0,0,0,0.75); font-size: 1.4cqw; }
.two h3 { font-size: 7cqw; }
.claim { display: grid; gap: 1.2cqw; border-top: 0.25cqw solid var(--ink); padding-top: 1.6cqw; }
.claim .what { font-size: 2.05cqw; line-height: 1.42; }
.vs { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 2cqw; align-items: stretch; }
.vs .side { background: color-mix(in srgb, var(--pink) 7%, var(--paper)); border: 0.15cqw solid color-mix(in srgb, var(--pink) 30%, var(--paper)); border-radius: 0.8cqw; padding: 1.6cqw 1.8cqw; display: grid; gap: 0.5cqw; }
.vs .side strong { font-family: var(--display); font-weight: 400; font-size: 5.4cqw; line-height: 0.95; }
.vs .side span { font-family: var(--mono); font-size: 1.5cqw; color: var(--muted); }
.vs .or { align-self: center; font-family: var(--display); font-style: italic; font-size: 3cqw; color: var(--pink); }
.two .rule-note { margin-top: auto; font-size: 1.85cqw; color: var(--muted); border-top: 0.15cqw solid var(--rule); padding-top: 1.4cqw; }

/* 09 The Line */
.line-pg h3 { font-size: 7.4cqw; }
.line-pg svg { display: block; width: 100%; height: auto; overflow: visible; }
.line-pg .blk { display: grid; gap: 1.2cqw; border-top: 0.25cqw solid var(--ink); padding-top: 1.6cqw; }
.line-pg .blk b { font-family: var(--display); font-weight: 400; font-size: 3.8cqw; line-height: 1; }
.line-pg .blk p { font-size: 2cqw; line-height: 1.42; }
.steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.4cqw; }
.steps div { border-top: 0.6cqw solid var(--pink); padding-top: 0.9cqw; display: grid; gap: 0.3cqw; align-content: start; }
.steps div.next { border-top-style: dotted; }
.steps em { font-style: normal; font-family: var(--mono); font-size: 1.5cqw; color: var(--muted); }
.steps span { font-size: 1.85cqw; line-height: 1.3; }
.ahead { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2cqw; }
.ahead div { display: grid; gap: 0.4cqw; align-content: start; border-left: 0.6cqw solid var(--c); padding-left: 1.3cqw; }
.line-pg .fill { flex: 1 1 auto; min-height: 0; position: relative; }
.line-pg .fill .cap { position: absolute; left: 1.2cqw; bottom: 1cqw; color: #fff; text-shadow: 0 0 0.6cqw rgba(0,0,0,0.75); font-size: 1.4cqw; }
.ahead strong { font-family: var(--display); font-weight: 400; font-size: 3.4cqw; line-height: 1; }
.ahead span { font-size: 1.8cqw; line-height: 1.3; }

/* 10 Questions & Answers */
.qa h3 { font-size: 7.4cqw; }
.qa .list { flex: 1; min-height: 0; display: grid; grid-auto-rows: minmax(0, 1fr); border-top: 0.25cqw solid var(--ink); }
.qa .item { display: grid; grid-template-columns: 8cqw minmax(0, 1fr); gap: 0 2cqw; padding: 1.3cqw 0; border-bottom: 0.15cqw solid var(--rule); min-height: 0; }
.qa .q { font-family: var(--display); font-style: italic; font-size: 7.4cqw; line-height: 0.85; color: var(--c); }
.qa .item > div { display: grid; gap: 0.5cqw; align-content: start; }
.qa .item b { font-family: var(--display); font-weight: 400; font-size: 3.5cqw; line-height: 1; }
.qa .item p { font-size: 1.9cqw; line-height: 1.38; }
.qa .who { font-family: var(--mono); font-size: 1.4cqw; color: var(--muted); }

/* 11 Civic Tracker */
.trk h3 { font-size: 7.4cqw; }
.trk .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.trk .tbl { border-top: 0.25cqw solid var(--ink); display: grid; align-content: start; }
.trk .hdr, .trk .tr { display: grid; grid-template-columns: 15cqw 17cqw 14.5cqw minmax(0, 1fr); gap: 1.8cqw; padding: 1.25cqw 0.8cqw; border-bottom: 0.15cqw solid var(--rule); align-items: center; }
.trk .hdr span { font-family: var(--mono); font-size: 1.4cqw; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
.trk .tr em { font-style: normal; font-family: var(--mono); font-size: 1.55cqw; color: var(--muted); }
.trk .tr b { font-family: var(--display); font-weight: 400; font-size: 3.6cqw; line-height: 1; }
.trk .st { justify-self: start; font-family: var(--mono); font-size: 1.4cqw; letter-spacing: 0.06em; text-transform: uppercase; color: var(--c); border: 0.25cqw solid var(--c); border-radius: 0.6cqw; padding: 0.35cqw 0.8cqw; }
.trk .nt { font-size: 1.8cqw; line-height: 1.32; }
.trk .tr.now { background: #f4f1f6; border-top: 0.25cqw solid var(--green); }
.trk .nx { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.6cqw; }
.trk .nx div { display: grid; gap: 0.6cqw; align-content: start; border-top: 0.5cqw solid var(--c); padding-top: 1cqw; }
.trk .nx b { font-family: var(--display); font-weight: 400; font-size: 3.2cqw; line-height: 1; }
.trk .nx span { font-size: 1.85cqw; line-height: 1.38; color: var(--muted); }
.trk .src { margin-top: auto; }

/* 12 Terms of the Week */
.gl h3 { font-size: 7.4cqw; }
.gl .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.gl .terms { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); column-gap: 3.2cqw; border-top: 0.25cqw solid var(--ink); }
.gl .term { display: grid; align-content: start; gap: 0.6cqw; padding: 1.1cqw 0; border-bottom: 0.15cqw solid var(--rule); min-height: 0; }
.gl .ab { font-family: var(--display); font-style: italic; font-size: 7cqw; line-height: 0.85; color: var(--c); }
.gl .term b { font-family: var(--sans); font-weight: 600; font-size: 1.5cqw; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.gl .term p { font-size: 1.9cqw; line-height: 1.38; }
.gl .seen { font-family: var(--mono); font-size: 1.4cqw; color: var(--muted); line-height: 1.35; }

/* 13 Scoreboard */
.score .ph { height: 31%; flex: none; position: relative; }
.score .ph .cap { position: absolute; left: 1.2cqw; bottom: 1cqw; color: #fff; text-shadow: 0 0 0.6cqw rgba(0,0,0,0.75); font-size: 1.4cqw; }
.score h3 { font-size: 7cqw; }
.card { border: 0.2cqw solid var(--ink); display: grid; }
.card .top { background: var(--ink); color: var(--paper); padding: 1.1cqw 1.6cqw; display: flex; justify-content: space-between; gap: 2cqw; font-family: var(--mono); font-size: 1.5cqw; letter-spacing: 0.05em; text-transform: uppercase; }
.card .rows { display: grid; }
.card .row { display: grid; grid-template-columns: 34% minmax(0, 1fr); border-top: 0.15cqw solid var(--rule); }
.card .row:first-child { border-top: 0; }
.card .row span { padding: 0.9cqw 1.6cqw; font-size: 1.95cqw; }
.card .row span:first-child { font-family: var(--mono); font-size: 1.5cqw; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; padding-top: 1.15cqw; }
.card .big { padding: 1.4cqw 1.6cqw; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 2cqw; font-family: var(--display); font-size: 3.6cqw; line-height: 1; }
.card .big .sc { font-size: 6.6cqw; color: var(--yellow); font-variant-numeric: tabular-nums; }
.card .big span:last-child { text-align: right; }

/* 14 Week Ahead */
.week h3 { font-size: 7.4cqw; }
.days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-top: 0.25cqw solid var(--ink); }
.day { border-right: 0.15cqw solid var(--rule); padding: 1cqw 0.9cqw 1.2cqw; min-height: 22cqw; display: flex; flex-direction: column; gap: 0.7cqw; }
.day:last-child { border-right: 0; }
.day .dn { font-family: var(--mono); font-size: 1.45cqw; color: var(--muted); text-transform: uppercase; }
.day .dd { font-family: var(--display); font-size: 5.2cqw; line-height: 0.9; }
.ev { font-size: 1.6cqw; line-height: 1.25; border-left: 0.5cqw solid var(--c); padding-left: 0.7cqw; }
.later { display: grid; gap: 0; border-top: 0.25cqw solid var(--ink); }
.later div { display: grid; grid-template-columns: 17cqw minmax(0, 1fr); gap: 2cqw; padding: 1.25cqw 0; border-bottom: 0.15cqw solid var(--rule); }
.later em { font-style: normal; font-family: var(--mono); font-size: 1.6cqw; color: var(--purple); padding-top: 0.3cqw; }
.later b { font-family: var(--display); font-weight: 400; font-size: 3cqw; line-height: 1; display: block; }
.later span { font-size: 1.85cqw; color: var(--muted); }

/* 15 Reader's Page */
.reader .top { height: 47%; flex: none; display: grid; grid-template-columns: 41% minmax(0, 1fr); gap: 3cqw; min-height: 0; }
.reader .shot { margin: 0; display: flex; flex-direction: column; gap: 0.8cqw; min-height: 0; }
.reader .shot img { flex: 1 1 auto; min-height: 0; }
.reader .head { display: flex; flex-direction: column; justify-content: flex-end; gap: 1.3cqw; min-width: 0; }
.reader .eg { font-family: var(--mono); font-size: 1.4cqw; color: var(--paper); background: var(--muted); padding: 0.15cqw 0.8cqw; border-radius: 0.4cqw; letter-spacing: 0.06em; text-transform: uppercase; }
.reader h3 { font-size: 6.6cqw; }
.reader .stand { font-size: 2.3cqw; line-height: 1.35; color: var(--muted); }
.reader .by { font-family: var(--mono); font-size: 1.6cqw; text-transform: uppercase; letter-spacing: 0.05em; border-top: 0.15cqw solid var(--rule); padding-top: 1.1cqw; }
.reader .credit { font-family: var(--mono); font-size: 1.45cqw; color: var(--muted); }
.reader .story { columns: 2; column-gap: 2.8cqw; font-size: 2.05cqw; line-height: 1.46; }
.reader .story p + p { margin-top: 1cqw; }
.reader .story p:first-child::first-letter { font-family: var(--display); float: left; font-size: 6.4cqw; line-height: 0.8; padding: 0.5cqw 0.8cqw 0 0; color: var(--purple); }
.reader .story .pull { break-inside: avoid; margin-block: 1.6cqw; }
.reader .send { margin-top: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2.6cqw; border-top: 0.25cqw solid var(--ink); padding-top: 1.6cqw; }
.reader .send div { display: grid; gap: 0.6cqw; align-content: start; }
.reader .send b { font-family: var(--display); font-weight: 400; font-size: 3.2cqw; line-height: 1; }
.reader .send span { font-size: 1.85cqw; line-height: 1.4; color: var(--muted); }

/* 16 Sources & Credits */
.credits h3 { font-size: 7cqw; }
.credits .cols { flex: 1; min-height: 0; columns: 2; column-gap: 3cqw; column-rule: 0.15cqw solid var(--rule); font-size: 1.62cqw; line-height: 1.38; }
.credits .cols div { break-inside: avoid; margin-bottom: 1.5cqw; }
.credits .cols b { font-family: var(--sans); font-weight: 600; font-size: 1.45cqw; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); display: block; margin-bottom: 0.3cqw; }
.credits .made { border-top: 0.25cqw solid var(--ink); padding-top: 1.6cqw; font-size: 1.9cqw; line-height: 1.4; display: grid; gap: 0.8cqw; }`;

const page = (id: string, title: string, html: string): StudioPage => ({ id: `city-${id}`, title, width: 780, height: 1040, css: CSS, html });

export const CITY_EDITION: StudioSection = {
  id: "city-edition",
  group: "issues",
  name: "City Edition · Bengaluru",
  blurb: "An edition of one city on sixteen pages: front page, contents by section, the numbers, the Election Commission's two timetables for the city vote, a timeline of the Blue Line's moving target, a claim check with a verdict on each row, two readings of the same dates, the Pink Line's underground trials, rider questions answered, a civic tracker of the vote's deadlines, a glossary of the week's terms, the scoreboard and the days to New Year's Eve",
  pages: [
    page("01-front", "City Front", `<div class="page front"><div class="pin">
<div class="mast"><h3 class="hd">Atlas <i>Bengaluru</i></h3><div class="date">Week 52<br>17–20 Dec 2026<br>Issue 12</div></div>
<div class="lines" aria-hidden="true"><i style="background:var(--purple)"></i><i style="background:var(--green)"></i><i style="background:var(--yellow)"></i><i style="background:var(--pink)"></i><i style="background:var(--blue)"></i></div>
<div class="hero"><img class="photo" src="%photo:blr-town-hall%" alt="Sir Puttanna Chetty Town Hall, Bengaluru"><span class="cap">Town Hall, a Bengaluru landmark · Harvinder Chandigarh, CC BY 4.0</span></div>
<div class="lead">
<h4 class="hd">The Commission says March; the Court said 15 February</h4>
<p>On Thursday 17 December the State Election Commission gave the Supreme Court two timetables for the city polls, the later ending on 16 March, reports say. Bengaluru FC drew 3–3 at home with East Bengal.</p>
</div>
<div class="teasers">
<div style="--c:var(--yellow)"><b>The vote, deadline by deadline</b><span>p. 11</span></div>
<div style="--c:var(--blue)"><b>Two timetables, two sets of dates</b><span>p. 08</span></div>
<div style="--c:var(--purple)"><b>A match, a concert, New Year's Eve</b><span>p. 14</span></div>
</div>
</div><div class="folio"><span>Atlas Bengaluru</span><span>01</span></div></div>`),
    page("02-index", "Section Index", `<div class="page index"><div class="pin">
<span class="lbl">In this issue</span>
<div class="route">
<div class="stop" style="--c:var(--purple)"><span class="dot">03</span><div><b>By the numbers</b><span>The edition in six figures</span></div><span class="pg">p. 03</span></div>
<div class="stop" style="--c:var(--yellow)"><span class="dot">04</span><div><b>The vote</b><span>The Commission asks for until March</span></div><span class="pg">p. 04</span></div>
<div class="stop" style="--c:var(--blue)"><span class="dot">05</span><div><b>Timeline</b><span>The Blue Line, a target at a time</span></div><span class="pg">p. 05</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">06</span><div><b>City desk</b><span>The vote, a fare review, a draw, two raises</span></div><span class="pg">p. 06</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">07</span><div><b>Claim check</b><span>Five claims, and how far we could check them</span></div><span class="pg">p. 07</span></div>
<div class="stop" style="--c:var(--yellow)"><span class="dot">08</span><div><b>Two readings</b><span>Polling day or finish line</span></div><span class="pg">p. 08</span></div>
<div class="stop" style="--c:var(--pink)"><span class="dot">09</span><div><b>On the line</b><span>Underground trials reach Dairy Circle</span></div><span class="pg">p. 09</span></div>
<div class="stop" style="--c:var(--pink)"><span class="dot">10</span><div><b>Rider questions</b><span>Six answers, one still open</span></div><span class="pg">p. 10</span></div>
<div class="stop" style="--c:var(--yellow)"><span class="dot">11</span><div><b>Civic tracker</b><span>The city vote, deadline by deadline</span></div><span class="pg">p. 11</span></div>
<div class="stop" style="--c:var(--blue)"><span class="dot">12</span><div><b>Terms of the week</b><span>Eight words, in plain language</span></div><span class="pg">p. 12</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">13</span><div><b>Field &amp; ground</b><span>Bengaluru FC, 3–3 from two down</span></div><span class="pg">p. 13</span></div>
<div class="stop" style="--c:var(--purple)"><span class="dot">14</span><div><b>The days ahead</b><span>A match, Christmas, New Year's Eve</span></div><span class="pg">p. 14</span></div>
<div class="stop" style="--c:var(--purple)"><span class="dot">15</span><div><b>Reader's page</b><span>Your Bengaluru, in your words</span></div><span class="pg">p. 15</span></div>
</div>
<div class="how"><span>Every item ends with its source. <span class="flag">2 readings</span> marks a name, date or figure the papers don't agree on.</span></div>
</div><div class="folio"><span>Contents</span><span>02</span></div></div>`),
    page("03-numbers", "By the Numbers", `<div class="page numbers"><div class="pin">
<span class="lbl">By the numbers</span>
<h3 class="hd" style="font-size:7.4cqw">The edition, counted</h3>
<div class="grid">
<div class="n" style="--c:var(--yellow)"><strong style="font-size:9cqw">16 Mar</strong><p>The latest finish date the State Election Commission gave the Supreme Court on 17 December for the five corporation polls, reports say.</p><span class="src">Deccan Herald; The Reader (summaries)</span></div>
<div class="n" style="--c:var(--purple)"><strong>15 Feb</strong><p>The Court's own target, which the Commission told it could not be met because of the voter-roll work.</p><span class="src">Deccan Herald; The News Minute (headlines)</span></div>
<div class="n" style="--c:var(--blue)"><strong>68 days</strong><p>How long the Commission says the whole job takes from a start date: at least 42 for the rolls and 25 or 26 for the election.</p><span class="src">Deccan Herald; Particle (summaries)</span></div>
<div class="n" style="--c:var(--green)"><strong>3–3</strong><p>Bengaluru FC against East Bengal at the Kanteerava on 17 December, after being two goals down.</p><span class="src">Khel Now; ESPN India</span></div>
<div class="n" style="--c:var(--pink)"><strong>230 min</strong><p>The longest a rider may stay inside the metro network, BMRCL clarified; the limit inside one station is 60 minutes.</p><span class="src">Deccan Herald (headline, undated)</span></div>
<div class="n" style="--c:var(--blue)"><strong>$3.71M</strong><p>The seed round Bengaluru's Kello closed, led by Peak XV. It ran on 16 December, a day before our window, and is the latest raise we could confirm.</p><span class="src">YourStory, 16 Dec</span></div>
</div>
</div><div class="folio"><span>By the numbers</span><span>03</span></div></div>`),
    page("04-lead", "Broadsheet Lead", `<div class="page lead-pg"><div class="pin">
<span class="lbl c" style="--c:var(--yellow)">The vote</span>
<h3 class="hd">The Commission asks for until March</h3>
<p class="stand">On Thursday 17 December the State Election Commission told the Supreme Court it can finish the five corporation elections only by 16 March 2027. Summaries of several outlets say so; we opened none.</p>
<div class="body">
<div class="ph"><img class="photo" style="object-position:50% 18%" src="%photo:blr-vidhana-soudha%" alt="Vidhana Soudha lit up at night"><span class="cap">Illustration only: Vidhana Soudha at night; the hearing was in the Supreme Court · Sai23ganesh, CC BY-SA 4.0</span></div>
<div class="col c1">
<p>The Court had asked for a firm schedule by 16 December and a promise to finish by 15 February. Reports say the Commission's papers reached it a day later and say it received and checked the final voter-roll data from the Election Commission of India only on 16 December, after a fault with a hard disk.</p>
<p class="pull">Two timetables, and a choice for the Court.</p>
</div>
<div class="col c2">
<p>The first has polling on 22 February and the whole process done by 28 February. The second has polling on 12 March and the process done by 16 March. The Commission says the rolls need at least 42 days and the election 25 or 26.</p>
</div>
<div class="col c3">
<p>The Court has called the Commission's earlier explanations delaying tactics, a News Minute headline says. When we searched, no order on the two options had been reported, so 15 February may still stand (pages 08 and 11).</p>
<p class="src">Deccan Herald · The Reader · Indian Opinion · The News Minute · Particle</p>
</div>
</div>
</div><div class="folio"><span>Feature</span><span>04</span></div></div>`),
    page("05-timeline", "Timeline", `<div class="page tl"><div class="pin">
<span class="lbl c" style="--c:var(--blue)">Timeline</span>
<h3 class="hd">The Blue Line, a target at a time</h3>
<p class="stand">The first stretch, Central Silk Board to KR Puram, has had a new opening date in print again and again. Each stop is a date a report gave, set in order of the date it names.</p>
<div class="spine">
<div class="nd"><em>Jun 2026</em><i class="dot" style="--c:var(--muted)"></i><div><b>The aim in 2025</b><p>A BMRCL official was reported to say the first phase was on track for a June 2026 launch.</p><span class="src">Asianet Newsable (2025)</span></div></div>
<div class="nd"><em>End 2026</em><i class="dot" style="--c:var(--muted)"></i><div><b>First phase by year's end</b><p>A Daily Jagran headline said the first phase would run by the end of 2026. We found no date on it.</p><span class="src">The Daily Jagran (headline)</span></div></div>
<div class="nd today"><em>Today</em><i class="dot" style="--c:var(--green)"></i><div><b>Monday 21 December 2026</b></div></div>
<div class="nd"><em>Mar 2027</em><i class="dot" style="--c:var(--blue)"></i><div><b>Pushed to March 2027</b><p>Goodreturns, undated, said the first phase had moved to March 2027.</p><span class="src">Goodreturns</span></div></div>
<div class="nd"><em>Mid-2027</em><i class="dot" style="--c:var(--blue)"></i><div><b>Trials begin, service by mid-2027</b><p>One summary says trial runs began on 24 November, with passengers expected by mid-2027, subject to safety clearances. We found no BMRCL notice.</p><span class="src">Search summary of a trial-run report</span></div></div>
<div class="nd"><em>Dec 2027</em><i class="dot" style="--c:var(--pink)"></i><div><b>Quietly pushed again</b><p>Deccan Herald reported the KR Puram to Silk Board date moving from September to December 2027. We read the headline only.</p><span class="src">Deccan Herald (headline)</span></div></div>
<div class="nd"><em>Mar 2028</em><i class="dot" style="--c:var(--pink)"></i><div><b>The airport link</b><p>Swarajya's August headline puts full airport connectivity at March 2028, a different stretch.</p><span class="src">Swarajya (Aug 2026, headline)</span></div></div>
</div>
<p class="note">These dates disagree, and the 2027 ones are measured against different things. Check BMRCL's notices before you plan around any of them. We read these as summaries.</p>
</div><div class="folio"><span>Timeline</span><span>05</span></div></div>`),
    page("06-briefs", "Desk Briefs", `<div class="page briefs-pg"><div class="pin">
<span class="lbl c" style="--c:var(--green)">City desk</span>
<h3 class="hd">Around town</h3>
<div class="grid">
<div class="brief"><span class="where">Metro</span><b>A fare review, a time limit</b><p>A Deccan Herald report dated 19 December says MP Tejasvi Surya asked BMRCL for a fresh fare committee. Separately BMRCL said riders may stay 230 minutes in the network.</p><div class="shot"><img class="photo" src="%photo:blr-kr-market%" alt="Krishna Rajendra Market metro station entrance"><span class="cap">KR Market station · Gpkp, CC BY-SA 4.0</span></div><span class="src">Deccan Herald</span></div>
<div class="brief"><span class="where">City vote</span><b>March, not February</b><p>The State Election Commission offered the Supreme Court two timetables, with polling on 22 February or 12 March, The Reader and Indian Opinion report. The Court's own target was 15 February.</p><span class="src">The Reader; Indian Opinion; Deccan Herald</span></div>
<div class="brief"><span class="where">Football</span><b>Three-all at the Kanteerava</b><p>Bengaluru FC came back from two goals down to draw 3–3 with East Bengal on 17 December, Khel Now reports. Next is Punjab FC on 22 December; the summary gave no venue.</p><span class="src">Khel Now; ESPN India</span></div>
<div class="brief"><span class="where">Startups</span><b>Two raises, a day early</b><p>YourStory's 16 December roundup has Kello closing a $3.71 million seed led by Peak XV, and Dynolt a $5 million pre-Series A led by Transition VC. We found no roundup for 17 to 20 December.</p><span class="src">YourStory, 16 Dec</span></div>
</div>
</div><div class="folio"><span>City desk</span><span>06</span></div></div>`),
    page("07-claim-check", "Claim Check", `<div class="page cc"><div class="pin">
<span class="lbl c" style="--c:var(--green)">Claim check</span>
<h3 class="hd">Five claims, five verdicts</h3>
<p class="stand">What was said this week, who said it, and how far our own reading got. A stamp rates our reading, not the claim.</p>
<div class="list">
<div class="row"><div><span class="k">Claim · The date</span><b>The polls will be done by 15 February</b><p>The Court's target. On 17 December, reports say, the Commission told it the work can finish only by 16 March.</p></div><div class="stamp" style="--c:var(--pink)">Contested</div></div>
<div class="row"><div><span class="k">Claim · The schedule</span><b>The Commission filed by 16 December</b><p>The Court had asked for it by then. One summary says the papers came on 17 December, and the rolls were verified only on the 16th.</p></div><div class="stamp" style="--c:var(--yellow)">Late, per one report</div></div>
<div class="row"><div><span class="k">Claim · The underground Pink Line</span><b>Trials have reached Dairy Circle</b><p>A Deccan Herald headline says the southbound trial runs went on from Pottery Town. Reports put the start of trials on 5 December, between SG Palya and Shivajinagar.</p></div><div class="stamp" style="--c:var(--blue)">Headline only</div></div>
<div class="row"><div><span class="k">Claim · The football</span><b>Bengaluru FC are still top of the ISL</b><p>One summary said so after the 3–3 draw on 17 December. We read no table, so a rival may have drawn level.</p></div><div class="stamp" style="--c:var(--green)">Held up, one source</div></div>
<div class="row"><div><span class="k">Claim · The metro rule</span><b>A rider may stay 230 minutes in the network</b><p>Deccan Herald reports BMRCL said so after a rider complained of a fine; the limit in one station is 60 minutes.</p></div><div class="stamp" style="--c:var(--purple)">Held up</div></div>
</div>
<p class="foot">No page could be opened, so every verdict rests on search summaries and headlines. Sources: Deccan Herald · The Reader · Indian Opinion · Particle · Khel Now · ESPN India · The South First.</p>
</div><div class="folio"><span>Claim check</span><span>07</span></div></div>`),
    page("08-two-reports", "Two Reports", `<div class="page two"><div class="pin">
<div class="band"><img class="photo" src="%photo:blr-viaduct%" alt="Traffic under the Namma Metro viaduct near Jayadeva Hospital"><span class="cap">Illustration only: traffic under the metro viaduct at Jayadeva Hospital · Gpkp, CC BY-SA 4.0</span></div>
<h3 class="hd">The city vote: polling day or finish line?</h3>
<div class="claim">
<p class="what"><b>When would the Commission hold the polls?</b> The reports about the 17 December papers quote two pairs of dates for the same two timetables. We found no outlet that says they conflict.</p>
<div class="vs">
<div class="side"><strong>22 Feb or 12 Mar</strong><span>polling day · The Reader, Indian Opinion</span></div>
<span class="or">or</span>
<div class="side"><strong>28 Feb or 16 Mar</strong><span>the process complete · Deccan Herald</span></div>
</div>
<p class="what">Both can be true: the first date is polling day, the second the day the whole process ends. Indian Opinion also gives 15 March for counting on the later plan.</p>
</div>
<div class="claim">
<p class="what"><b>How much time does it need?</b> The Commission's request has changed in size between hearings.</p>
<div class="vs">
<div class="side"><strong>3 months</strong><span>the extra time it asked for · The Hans India, 12 Dec</span></div>
<span class="or">then</span>
<div class="side"><strong>68 days</strong><span>from a start date · Deccan Herald, Particle</span></div>
</div>
</div>
<p class="rule-note">Different measures, not necessarily a change of mind. Page 11 tracks the deadlines; page 07 checks the week's claims. We read these as summaries and found no filing.</p>
</div><div class="folio"><span>Two readings</span><span>08</span></div></div>`),
    page("09-line", "The Line", `<div class="page line-pg"><div class="pin">
<span class="lbl c" style="--c:var(--pink)">On the line</span>
<h3 class="hd">Underground trials reach Dairy Circle</h3>
<svg viewBox="0 0 400 96" role="img" aria-label="The elevated Pink Line, not to scale: Kalena Agrahara, Hulimavu, IIM-B, JP Nagar 4th Phase, Jayadeva Hospital and Tavarekere">
<line x1="14" y1="44" x2="386" y2="44" stroke="#cf437d" stroke-width="7" stroke-linecap="round"/>
<g fill="#fdfdfc" stroke="#cf437d" stroke-width="3.5">
<circle cx="14" cy="44" r="8"/><circle cx="88.4" cy="44" r="6"/><circle cx="162.8" cy="44" r="6"/><circle cx="237.2" cy="44" r="6"/><circle cx="311.6" cy="44" r="6"/><circle cx="386" cy="44" r="8"/>
</g>
<g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#1b191e">
<text x="6" y="70">Kalena Agrahara</text>
<text x="88.4" y="26" text-anchor="middle">Hulimavu</text>
<text x="162.8" y="70" text-anchor="middle">IIM-B</text>
<text x="237.2" y="26" text-anchor="middle">JP Nagar 4th Phase</text>
<text x="311.6" y="70" text-anchor="middle">Jayadeva Hospital</text>
<text x="394" y="26" text-anchor="end">Tavarekere</text>
</g>
<text x="200" y="92" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="8.5" fill="#6b6672">7.5 KM · 6 STATIONS · SPACING NOT TO SCALE</text>
</svg>
<div class="blk">
<b>What is running</b>
<p>IBTimes India puts the cost of the elevated Pink Line at about ₹3,470 crore. OneIndia's timetable has weekday trains every 8 minutes at peak and every 10 off-peak. The underground stretch, Dairy Circle to Nagawara, is a separate job of 13.76 km and 12 stations, per a search summary, with the third rail laid as far as Pottery Town.</p>
</div>
<div class="blk">
<b>Three dates, and the one still to come</b>
<div class="ahead">
<div style="--c:var(--pink)"><strong>Sat 14 Nov</strong><span>Public service begins on the elevated stretch; 33,409 riders reported</span></div>
<div style="--c:var(--blue)"><strong>Sat 5 Dec</strong><span>Trial runs begin underground, SG Palya to Shivajinagar, per reports; a headline now has them going south to Dairy Circle</span></div>
<div style="--c:var(--purple)"><strong>May 2027</strong><span>The opening target reported for the underground stretch; Business Today's August one was March 2027</span></div>
</div>
</div>
<div class="blk">
<b>What the reports did not say</b>
<p>Swarajya puts average weekday ridership across the network at about 9.16 lakh, and expects it to pass 10 lakh once the Pink Line opens. That is a network figure, not the Pink Line's. Six weeks on, we found no Pink Line weekday count, fare or last train, so none is printed.</p>
</div>
<p class="src">Deccan Herald · Goodreturns · The South First · Business Today · IBTimes India · OneIndia · newskarnataka · Swarajya</p>
</div><div class="folio"><span>On the line</span><span>09</span></div></div>`),
    page("10-questions", "Questions & Answers", `<div class="page qa"><div class="pin">
<span class="lbl c" style="--c:var(--pink)">Rider questions</span>
<h3 class="hd">Six questions, one still open</h3>
<div class="list">
<div class="item" style="--c:var(--pink)"><span class="q">1</span><div><b>Is it all open?</b><p>The six elevated stations are, since Saturday 14 November. The underground stretch is not: trials began on 5 December and a headline has them at Dairy Circle. The target is May 2027, per Swarajya.</p><span class="who">Deccan Herald · The South First · Swarajya</span></div></div>
<div class="item" style="--c:var(--purple)"><span class="q">2</span><div><b>How long can I stay inside?</b><p>Up to 230 minutes in the network and 60 minutes inside a single station, BMRCL clarified after a rider complained of a fine.</p><span class="who">Deccan Herald (headline)</span></div></div>
<div class="item" style="--c:var(--green)"><span class="q">3</span><div><b>How often do trains run?</b><p>On the Pink Line, every 8 minutes at weekday peak and every 10 off-peak, in OneIndia's timetable from the opening week.</p><span class="who">OneIndia · IBTimes India</span></div></div>
<div class="item" style="--c:var(--yellow)"><span class="q">4</span><div><b>How many people rode?</b><p>33,409 on the first day, as reported. Six weeks on, we found no weekday figure for the Pink Line.</p><span class="who">newskarnataka · Inshorts</span></div></div>
<div class="item" style="--c:var(--blue)"><span class="q">5</span><div><b>Will fares change?</b><p>MP Tejasvi Surya has asked for a fresh fare committee, citing errors in the earlier sums. We found no change announced. A report puts the cap on the 2025 rise at 71.42%.</p><span class="who">Deccan Herald (19 Dec) · a fare-panel report in a search summary</span></div></div>
<div class="item" style="--c:var(--pink)"><span class="q">6</span><div><b>Can I change to another line?</b><p>Yes, at Jayadeva Hospital, a multi-tier station where the Pink Line meets the Yellow Line towards Electronic City.</p><span class="who">OneIndia · Swarajya</span></div></div>
</div>
</div><div class="folio"><span>Rider questions</span><span>10</span></div></div>`),
    page("11-tracker", "Civic Tracker", `<div class="page trk"><div class="pin">
<span class="lbl c" style="--c:var(--yellow)">Civic tracker</span>
<h3 class="hd">The city vote, deadline by deadline</h3>
<p class="stand">Five corporations still wait for elected councils. Each row is a date the Court or the Commission set, and what became of it.</p>
<div class="tbl">
<div class="hdr"><span>Set</span><span>Deadline</span><span>Status</span><span>What happened</span></div>
<div class="tr"><em>Jan 2026</em><b>30 June</b><span class="st" style="--c:var(--pink)">Missed</span><span class="nt">The Court's first date for the polls.</span></div>
<div class="tr"><em>May 2026</em><b>31 Aug</b><span class="st" style="--c:var(--pink)">Missed</span><span class="nt">September refused; called the last extension.</span></div>
<div class="tr"><em>17 Jul 2026</em><b>31 Dec</b><span class="st" style="--c:var(--yellow)">Overtaken</span><span class="nt">Moved for the revision of the rolls; the Chief Justice warned of no more excuses.</span></div>
<div class="tr"><em>14 Dec 2026</em><b>15 Feb 2027</b><span class="st" style="--c:var(--pink)">Contested</span><span class="nt">The Court's last date; on 17 December the Commission said it cannot meet it.</span></div>
<div class="tr"><em>16 Dec 2026</em><b>Schedule</b><span class="st" style="--c:var(--yellow)">Late</span><span class="nt">Due from the Commission; reports say it came on the 17th.</span></div>
<div class="tr now"><em>17 Dec 2026</em><b>22 Feb or 12 Mar</b><span class="st" style="--c:var(--blue)">Proposed</span><span class="nt">Polling dates in the two timetables; finishing 28 February or 16 March.</span></div>
</div>
<div class="nx">
<div style="--c:var(--green)"><b>Next to watch</b><span>Whether the Court takes one of the two timetables or holds the Commission to 15 February. No order was reported when we searched.</span></div>
<div style="--c:var(--yellow)"><b>Still open</b><span>The revised voter list: the Commission says it checked the final data only on 16 December, after a disk fault, per the reports.</span></div>
</div>
<p class="src">Deccan Herald · The Reader · Indian Opinion · Particle · The News Minute · The Hans India (headlines and summaries)</p>
</div><div class="folio"><span>Civic tracker</span><span>11</span></div></div>`),
    page("12-glossary", "Terms of the Week", `<div class="page gl"><div class="pin">
<span class="lbl c" style="--c:var(--blue)">Terms of the week</span>
<h3 class="hd">Eight words, in plain language</h3>
<p class="stand">The words in this week's reports that a reader is expected to know already. Each says what it means and where it turned up.</p>
<div class="terms">
<div class="term" style="--c:var(--purple)"><span class="ab">GBA</span><b>Greater Bengaluru Authority</b><p>The body that replaced the BBMP and split the city into five corporations. The polls are for the councils of those five.</p><span class="seen">Seen: p. 04, p. 11 · Deccan Herald; The Hans India</span></div>
<div class="term" style="--c:var(--yellow)"><span class="ab">SEC</span><b>State Election Commission</b><p>The body that runs the civic polls. It asked the Supreme Court for more time to prepare the voter rolls.</p><span class="seen">Seen: p. 04, p. 08 · The Reader; The Hans India</span></div>
<div class="term" style="--c:var(--green)"><span class="ab">Affidavit</span><b>A sworn written statement</b><p>What the Commission filed in court on 17 December, setting out its two timetables and the days each step takes.</p><span class="seen">Seen: p. 04, p. 08 · Deccan Herald</span></div>
<div class="term" style="--c:var(--blue)"><span class="ab">Roll</span><b>Ward-wise voter list</b><p>The list of voters for one ward. The Commission says it must split the city's list ward by ward before a poll can be held.</p><span class="seen">Seen: p. 04, p. 11 · The Hans India</span></div>
<div class="term" style="--c:var(--pink)"><span class="ab">CBTC</span><b>Communications-Based Train Control</b><p>Signalling in which trains and the control centre talk constantly, so trains can run close together, even driverless. BMRCL has in-principle approval for it.</p><span class="seen">Seen: p. 05, p. 09 · Construction World</span></div>
<div class="term" style="--c:var(--blue)"><span class="ab">2A</span><b>Phase 2A, Namma Metro</b><p>The Blue Line's first stretch, Central Silk Board to KR Puram. The part on to the airport is Phase 2B.</p><span class="seen">Seen: p. 05 · Goodreturns; Swarajya</span></div>
<div class="term" style="--c:var(--yellow)"><span class="ab">3rd rail</span><b>The power rail beside the track</b><p>The rail that feeds the train its power in a tunnel, in place of overhead wires. It is laid as far as Pottery Town, a summary says.</p><span class="seen">Seen: p. 09 · a trial-run summary</span></div>
<div class="term" style="--c:var(--pink)"><span class="ab">Trial</span><b>A trial run</b><p>A train running the line with no passengers, to test track, signals and power before the safety body clears it. It comes before the opening, not as the opening.</p><span class="seen">Seen: p. 05, p. 09 · Goodreturns; The South First</span></div>
</div>
</div><div class="folio"><span>Terms of the week</span><span>12</span></div></div>`),
    page("13-scoreboard", "Scoreboard", `<div class="page score"><div class="pin">
<div class="ph"><img class="photo" src="%photo:blr-chinnaswamy%" alt="M. Chinnaswamy Stadium from the stands"><span class="cap">The Chinnaswamy, home ground of RCB; Bengaluru FC play at the Kanteerava · Visdaviva, CC BY-SA 3.0</span></div>
<span class="lbl c" style="--c:var(--yellow)">Field &amp; ground</span>
<h3 class="hd">Three-all, from two down</h3>
<div class="card">
<div class="top"><span>Indian Super League</span><span>Home match</span></div>
<div class="rows">
<div class="row"><span>Result</span><span>Bengaluru FC 3–3 East Bengal</span></div>
<div class="row"><span>Ground</span><span>Kanteerava, Bengaluru, Thu 17 Dec</span></div>
<div class="row"><span>Goals</span><span>Three for Bengaluru after trailing by two; the summaries name the scorers inconsistently, so we print none</span></div>
<div class="row"><span>The table</span><span>Still top, per one summary; we read no table (Khel Now)</span></div>
</div>
</div>
<div class="card">
<div class="top"><span>Recent games</span><span>Bengaluru FC</span></div>
<div class="rows">
<div class="row"><span>20 Nov</span><span>Won 2–0 v Mumbai City, at home</span></div>
<div class="row"><span>4 Dec</span><span>Won 2–1 at Odisha FC</span></div>
<div class="row"><span>9 Dec</span><span>Won 1–0 at Mohun Bagan SG, from an own goal, per one summary</span></div>
<div class="row"><span>17 Dec</span><span>Drew 3–3 with East Bengal, at home</span></div>
<div class="row"><span>Next</span><span>Punjab FC on Tue 22 Dec, per one match summary; it names no venue or kick-off time</span></div>
</div>
</div>
<p class="src">Khel Now · myKhel · ESPN India</p>
</div><div class="folio"><span>Field &amp; ground</span><span>13</span></div></div>`),
    page("14-week-ahead", "Week Ahead", `<div class="page week"><div class="pin">
<span class="lbl c" style="--c:var(--purple)">The days ahead</span>
<h3 class="hd">A match, Christmas, New Year's Eve</h3>
<div class="days">
<div class="day"><span class="dn">Mon</span><span class="dd">21</span></div>
<div class="day"><span class="dn">Tue</span><span class="dd">22</span><span class="ev" style="--c:var(--green)">Bengaluru FC v Punjab FC (one report)</span></div>
<div class="day"><span class="dn">Wed</span><span class="dd">23</span><span class="ev" style="--c:var(--purple)">Reader's page deadline</span></div>
<div class="day"><span class="dn">Thu</span><span class="dd">24</span><span class="ev" style="--c:var(--purple)">Next edition</span><span class="ev" style="--c:var(--pink)">Christmas Eve at CUR8</span></div>
<div class="day"><span class="dn">Fri</span><span class="dd">25</span><span class="ev" style="--c:var(--pink)">Darshan Raval tour (listing)</span></div>
<div class="day"><span class="dn">Sat</span><span class="dd">26</span><span class="ev" style="--c:var(--pink)">Candlelight, UB City (listing)</span></div>
<div class="day"><span class="dn">Sun</span><span class="dd">27</span></div>
</div>
<div class="later">
<div><em>Tue 22 Dec</em><span><b>Bengaluru FC v Punjab FC</b>Per one match summary; it names no venue or kick-off time, so confirm with the club</span></div>
<div><em>Thu 24 Dec</em><span><b>Christmas Eve at CUR8</b>Live music and a Christmas feast, on the Four Seasons Bengaluru's own page, carried from last issue; book with the hotel</span></div>
<div><em>Fri 25–Sun 27 Dec</em><span><b>Darshan Raval's Love Letters tour</b>At the Bhartiya Mall of Bengaluru, several slots, tickets from ₹1,499, per a listing; confirm with the seller</span></div>
<div><em>Sat 26 Dec</em><span><b>Candlelight Open Air: Christmas Classics</b>At UB City from 6:30 pm, tickets from ₹1,499, per a listing</span></div>
<div><em>Thu 31 Dec</em><span><b>New Year's Eve</b>Parties listed include Godavari Heritage from 8 pm, Sensation 2027 at Grand Mercure Gopalan Mall and Skyfest NYE 2027; confirm each with its seller</span></div>
</div>
<p class="src">Four Seasons Bengaluru · Khel Now · concerts50.com, District and allevents.in listings (read through search summaries). We found no confirmed dates for park or exhibition events this time, so none are printed.</p>
</div><div class="folio"><span>The days ahead</span><span>14</span></div></div>`),
    page("15-reader", "Reader's Page", `<div class="page reader"><div class="pin">
<div class="top">
<figure class="shot"><img class="photo" src="%photo:blr-pink-line%" alt="Pink Line route map above the doors inside a metro coach"><figcaption class="cap">Your photograph goes here. Sample: the Pink Line map in a coach · Mallikarjunasj, CC BY-SA 3.0</figcaption></figure>
<div class="head">
<span class="lbl c" style="--c:var(--purple)">Reader's page</span>
<span><span class="eg">Example</span></span>
<h3 class="hd">My first ride on the Pink Line</h3>
<p class="stand">One line on what happened, and why it stayed with you.</p>
<span class="by">By your name · Your neighbourhood</span>
<span class="credit">Photographs by the writer</span>
</div>
</div>
<div class="story">
<p>Start with the moment, not the background: where you were, what you could hear, who was with you. Tap any line on this page and type your own words over it.</p>
<p>Then tell it the way you would to a friend over chai. Names of places, times and prices help other readers see it, and they are what the desk checks before the page prints.</p>
<p class="pull">A line from your story that you want people to remember goes here.</p>
<p>Keep it to about 300 words, which is what this page holds, and keep the photographs to ones you took yourself.</p>
<p>End where it ended for you. It doesn't need a moral.</p>
</div>
<div class="send">
<div><b>Send yours</b><span>About 300 words and up to three photographs you took, with your name and neighbourhood. In by Wednesday 23 December for Issue 13.</span></div>
<div><b>Before it prints</b><span>The desk checks names, places, dates and figures, and shows you the page first. Your words and your photographs stay yours.</span></div>
</div>
</div><div class="folio"><span>Reader's page</span><span>15</span></div></div>`),
    page("16-credits", "Sources & Credits", `<div class="page credits"><div class="pin">
<span class="lbl">Sources &amp; credits</span>
<h3 class="hd">Where this came from</h3>
<div class="cols">
<div><b>p. 03 · By the numbers</b>Deccan Herald; The Reader; Particle; The News Minute (headline); Khel Now; ESPN India; YourStory, 16 Dec (Kello)</div>
<div><b>p. 04 · The vote</b>Deccan Herald (the Commission's papers; two schedules; 68 days); The Reader; Indian Opinion; Particle; The News Minute (headline); News Dive, 17 Dec</div>
<div><b>p. 05 · Timeline</b>Asianet Newsable (the 2025 aim); The Daily Jagran (headline); Goodreturns (March 2027, undated); a trial-run report seen only in a search summary; Deccan Herald (headline, December 2027); Swarajya (headline, Aug 2026)</div>
<div><b>p. 06 · City desk</b>Deccan Herald (fare review, 19 Dec; 230-minute rule); The Reader and Indian Opinion (the vote); Khel Now and ESPN India (BFC); YourStory, 16 Dec (Kello, Dynolt)</div>
<div><b>p. 07 · Claim check</b>Deccan Herald; The Reader; Indian Opinion; Particle; Khel Now; ESPN India; The South First</div>
<div><b>p. 08 and 11 · The city vote</b>The Reader; Indian Opinion; Deccan Herald; Particle; The Hans India (12 Dec); The News Minute; Free Press Journal; Siasat</div>
<div><b>p. 09–10 · The line</b>Deccan Herald (headlines); The South First and Goodreturns (trial start); Business Today (Aug 2026); IBTimes India (cost); OneIndia (timetable); a fare-panel report seen in a search summary (2025 fare cap); Construction World; Inshorts; newskarnataka; Swarajya</div>
<div><b>p. 12 · Terms of the week</b>Deccan Herald; The Reader; The Hans India; Construction World; Goodreturns; Swarajya; The South First; Wikipedia</div>
<div><b>p. 13 · Field &amp; ground</b>Khel Now; myKhel; ESPN India</div>
<div><b>p. 14 · The days ahead</b>Four Seasons Bengaluru (its own event page); Khel Now; concerts50.com, District and allevents.in (listings, read through search summaries)</div>
<div><b>Photographs</b>Wikimedia Commons, carried from earlier issues because Commons could not be reached this run. p. 01 Town Hall: Harvinder Chandigarh (CC BY 4.0). p. 04 Vidhana Soudha: Sai23ganesh (CC BY-SA 4.0). p. 06 KR Market station: Gpkp (CC BY-SA 4.0). p. 08 Jayadeva viaduct: Gpkp (CC BY-SA 4.0). p. 13 Chinnaswamy: Visdaviva (CC BY-SA 3.0). p. 15 sample, Pink Line map: Mallikarjunasj (CC BY-SA 3.0).</div>
</div>
<div class="made">
<span><b>How this was made.</b> Gathered through a news search and checked against at least one report for each item; none of the reports could be opened this week, so every item rests on search summaries and headlines. Summarised in our own words; no article text or press photographs were reused.</span>
<span>Atlas Bengaluru · a sample city edition · Week 52, 2026</span>
</div>
</div><div class="folio"><span>Colophon</span><span>16</span></div></div>`),
  ],
};
