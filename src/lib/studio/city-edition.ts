/**
 * The City Edition: sixteen pages for a weekly issue about one city, set with a
 * sample edition of Bengaluru news (10–13 December 2026, with a look ahead to 20 December).
 *
 * Written here rather than drawn on the design canvas, so it is not in
 * `pages.json` (which only `scripts/studio.ts` writes). `loadStudio` adds it to
 * the shelves after the canvas's own sections, in the same lazy chunk.
 *
 * The other complete issues tell one story; a city edition carries many short
 * ones, so its pages are built for that: a front page with teasers, contents by
 * section, big figures, a then-and-now pair, briefs, a claim check with a verdict stamp on each row,
 * two readings of a story side by side, a transit route, rider questions answered, a long read with a rail of dates,
 * a glossary of the week's terms, scorecards, a week of dates, a reader's page and a sources page. Every page is sized in container units (`cqw`) against its own
 * 780px width, so it draws the same at any scale the studio shows it.
 *
 * Only the site's Instrument Serif is a webfont here; the sans and mono are
 * system stacks, like the rest of the studio. The route diagram is inline SVG,
 * which the editor leaves alone (`fill-in.tsx` skips anything inside `svg`),
 * so its station names are part of the drawing, not text to retype. This
 * edition's new layout, the terms of the week on page 12, replaced the
 * ten-day timeline: Jatre ended on 13 December and no report we could read
 * covered any of its days after the opening, so the timeline would have been
 * mostly rows saying so. The glossary instead explains the words this window's
 * reports lean on (the authority, the commission, the revision, the signalling),
 * which a reader of a city paper is expected to know. The earlier new layouts
 * (the long read, the claim check) stay. The issue is capped at sixteen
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

/* 05 Then and Now */
.then h3 { font-size: 7.4cqw; }
.then .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.then .pair { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 2cqw; align-items: stretch; }
.then .yr { border-top: 0.6cqw solid var(--c); padding-top: 1.3cqw; display: grid; gap: 0.8cqw; align-content: start; }
.then .yr .y { font-family: var(--mono); font-size: 1.55cqw; letter-spacing: 0.1em; text-transform: uppercase; color: var(--c); }
.then .yr strong { font-family: var(--display); font-weight: 400; font-size: 10.5cqw; line-height: 0.9; color: var(--c); letter-spacing: -0.02em; font-variant-numeric: lining-nums; }
.then .yr p { font-size: 2cqw; line-height: 1.4; }
.then .arrow { align-self: center; font-family: var(--display); font-size: 5.4cqw; color: var(--muted); }
.then .cmp { display: grid; border-top: 0.25cqw solid var(--ink); }
.then .cmp > div { display: grid; grid-template-columns: 13cqw minmax(0, 1fr) minmax(0, 1fr); gap: 2.2cqw; padding: 2.2cqw 0; border-bottom: 0.15cqw solid var(--rule); }
.then .cmp .k { font-family: var(--mono); font-size: 1.45cqw; text-transform: uppercase; letter-spacing: 0.06em; color: var(--blue); padding-top: 0.3cqw; }
.then .cmp span:not(.k) { font-size: 2.05cqw; line-height: 1.38; }
.then .note { margin-top: auto; border-top: 0.15cqw solid var(--rule); padding-top: 1.4cqw; font-size: 1.85cqw; line-height: 1.4; color: var(--muted); }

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

/* 11 Long Read */
.longread h3 { font-size: 7.4cqw; }
.longread .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.longread .rd { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) 25cqw; gap: 3.4cqw; border-top: 0.25cqw solid var(--ink); padding-top: 1.8cqw; }
.longread .txt { font-size: 2cqw; line-height: 1.46; display: grid; gap: 1.1cqw; align-content: start; min-height: 0; }
.longread .txt > p:first-child::first-letter { font-family: var(--display); float: left; font-size: 7.2cqw; line-height: 0.8; padding: 0.6cqw 0.8cqw 0 0; color: var(--yellow); }
.longread .txt h5 { font-family: var(--display); font-weight: 400; font-size: 3.4cqw; line-height: 1; margin: 0.8cqw 0 0; }
.longread .rail { border-left: 0.15cqw solid var(--rule); padding-left: 2.2cqw; display: grid; gap: 1.6cqw; align-content: start; min-height: 0; }
.longread .rail div { display: grid; gap: 0.3cqw; border-top: 0.5cqw solid var(--yellow); padding-top: 0.9cqw; }
.longread .rail em { font-style: normal; font-family: var(--mono); font-size: 1.5cqw; letter-spacing: 0.06em; text-transform: uppercase; color: var(--yellow); }
.longread .rail div span { font-size: 1.8cqw; line-height: 1.32; }

/* 12 Terms of the Week */
.gl h3 { font-size: 7.4cqw; }
.gl .stand { font-size: 2.2cqw; color: var(--muted); max-width: 92%; }
.gl .terms { flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: minmax(0, 1fr); column-gap: 3.2cqw; border-top: 0.25cqw solid var(--ink); }
.gl .term { display: grid; align-content: start; gap: 0.6cqw; padding: 1.5cqw 0; border-bottom: 0.15cqw solid var(--rule); min-height: 0; }
.gl .ab { font-family: var(--display); font-style: italic; font-size: 8cqw; line-height: 0.85; color: var(--c); }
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
  blurb: "An edition of one city on sixteen pages: front page, contents by section, the numbers, a festival that closed, a metro target that moved again, a claim check with a verdict on each row, two readings of how much more time the city vote needs, the Pink Line, rider questions answered, a long read, a glossary of the week's terms, the scoreboard and the week ahead",
  pages: [
    page("01-front", "City Front", `<div class="page front"><div class="pin">
<div class="mast"><h3 class="hd">Atlas <i>Bengaluru</i></h3><div class="date">Week 50<br>10–13 Dec 2026<br>Issue 10</div></div>
<div class="lines" aria-hidden="true"><i style="background:var(--purple)"></i><i style="background:var(--green)"></i><i style="background:var(--yellow)"></i><i style="background:var(--pink)"></i><i style="background:var(--blue)"></i></div>
<div class="hero"><img class="photo" src="%photo:blr-town-hall%" alt="Sir Puttanna Chetty Town Hall, Bengaluru"><span class="cap">Town Hall, a Bengaluru landmark · Harvinder Chandigarh, CC BY 4.0</span></div>
<div class="lead">
<h4 class="hd">Jatre has closed, and the city vote waits on the Court</h4>
<p>Bengaluru Jatre ran its ten days to Sunday 13 December, with a finale billed at Manekshaw Parade Ground. Bengaluru FC beat Mohun Bagan and went top. A headline says the Supreme Court may fix a final date for the five corporation polls today.</p>
</div>
<div class="teasers">
<div style="--c:var(--blue)"><b>Jatre, ten days closed</b><span>p. 04</span></div>
<div style="--c:var(--green)"><b>Eight terms, plainly put</b><span>p. 12</span></div>
<div style="--c:var(--yellow)"><b>Top of the table, 1–0 away</b><span>p. 13</span></div>
</div>
</div><div class="folio"><span>Atlas Bengaluru</span><span>01</span></div></div>`),
    page("02-index", "Section Index", `<div class="page index"><div class="pin">
<span class="lbl">In this issue</span>
<div class="route">
<div class="stop" style="--c:var(--purple)"><span class="dot">03</span><div><b>By the numbers</b><span>The edition in six figures</span></div><span class="pg">p. 03</span></div>
<div class="stop" style="--c:var(--blue)"><span class="dot">04</span><div><b>The festival</b><span>Bengaluru Jatre closes, finale billed</span></div><span class="pg">p. 04</span></div>
<div class="stop" style="--c:var(--blue)"><span class="dot">05</span><div><b>Then and now</b><span>The Blue Line, from mid-2026 to 2028</span></div><span class="pg">p. 05</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">06</span><div><b>City desk</b><span>Metro, the vote, football, a funding round</span></div><span class="pg">p. 06</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">07</span><div><b>Claim check</b><span>Five claims, and how far we could check them</span></div><span class="pg">p. 07</span></div>
<div class="stop" style="--c:var(--yellow)"><span class="dot">08</span><div><b>Two readings</b><span>The city vote: how much more time</span></div><span class="pg">p. 08</span></div>
<div class="stop" style="--c:var(--pink)"><span class="dot">09</span><div><b>On the line</b><span>Six stations open, trials under the city</span></div><span class="pg">p. 09</span></div>
<div class="stop" style="--c:var(--pink)"><span class="dot">10</span><div><b>Rider questions</b><span>Six answers, one still open</span></div><span class="pg">p. 10</span></div>
<div class="stop" style="--c:var(--yellow)"><span class="dot">11</span><div><b>The long read</b><span>Why the city's vote keeps moving</span></div><span class="pg">p. 11</span></div>
<div class="stop" style="--c:var(--blue)"><span class="dot">12</span><div><b>Terms of the week</b><span>Eight words, in plain language</span></div><span class="pg">p. 12</span></div>
<div class="stop" style="--c:var(--green)"><span class="dot">13</span><div><b>Field &amp; ground</b><span>Bengaluru FC, top after a 1–0 away</span></div><span class="pg">p. 13</span></div>
<div class="stop" style="--c:var(--purple)"><span class="dot">14</span><div><b>The week ahead</b><span>A hearing, a match, a theatre festival</span></div><span class="pg">p. 14</span></div>
<div class="stop" style="--c:var(--purple)"><span class="dot">15</span><div><b>Reader's page</b><span>Your Bengaluru, in your words</span></div><span class="pg">p. 15</span></div>
</div>
<div class="how"><span>Every item ends with its source. <span class="flag">2 readings</span> marks a name, date or figure the papers don't agree on.</span></div>
</div><div class="folio"><span>Contents</span><span>02</span></div></div>`),
    page("03-numbers", "By the Numbers", `<div class="page numbers"><div class="pin">
<span class="lbl">By the numbers</span>
<h3 class="hd" style="font-size:7.4cqw">The edition, counted</h3>
<div class="grid">
<div class="n" style="--c:var(--yellow)"><strong style="font-size:9cqw">31 Dec</strong><p>The Supreme Court's deadline for the five city corporation elections, set on 17 July. A Hans India headline says the Court may fix a final date on 14 December; we found no outcome.</p><span class="src">Deccan Herald; Free Press Journal; The Hans India</span></div>
<div class="n" style="--c:var(--purple)"><strong>3 months</strong><p>What the Election Commission says it needs once it has the revised voter list, as The Hans India reports it. A headline of the paper's reads instead January 2027.</p><span class="src">The Hans India (summaries)</span></div>
<div class="n" style="--c:var(--blue)"><strong>10 days</strong><p>Bengaluru Jatre, 4 to 13 December. Reports counted it as 200 events, 300 programmes or 400 locations, and we found no final tally.</p><span class="src">OneIndia; The South First; ThePrint</span></div>
<div class="n" style="--c:var(--green)"><strong>1–0</strong><p>Bengaluru FC's win at Mohun Bagan SG on 9 December. It put them top of the ISL, unbeaten in seven games, and ended the home side's unbeaten run.</p><span class="src">Khel Now; myKhel</span></div>
<div class="n" style="--c:var(--pink)"><strong>33,409</strong><p>Reported riders on the Pink Line's first day, Saturday 14 November. Still the only count we found, four weeks on.</p><span class="src">newskarnataka, 15 Nov</span></div>
<div class="n" style="--c:var(--blue)"><strong>5 Dec</strong><p>When a headline says trial runs began on the Pink Line's underground stretch. Swarajya, that day, reports a May 2027 opening target.</p><span class="src">Goodreturns (headline); Swarajya, 5 Dec</span></div>
</div>
</div><div class="folio"><span>By the numbers</span><span>03</span></div></div>`),
    page("04-lead", "Broadsheet Lead", `<div class="page lead-pg"><div class="pin">
<span class="lbl c" style="--c:var(--blue)">The festival</span>
<h3 class="hd">Jatre ran its ten days to Sunday</h3>
<p class="stand">Bengaluru Jatre ran from 4 to 13 December. The closing evening was billed in advance, and we found no report of how it went.</p>
<div class="body">
<div class="ph"><img class="photo" style="object-position:50% 18%" src="%photo:blr-vidhana-soudha%" alt="Vidhana Soudha lit up at night"><span class="cap">Illustration only: Vidhana Soudha at night, not a named Jatre venue · Sai23ganesh, CC BY-SA 4.0</span></div>
<div class="col c1">
<p>The state billed the finale for Manekshaw Parade Ground on 13 December, with singers Sanjith Hegde and Sunidhi Chauhan, The South First reported before the festival. A book fair planned with the Kannada and Culture Department was set for 11 to 13 December, OneIndia said.</p>
<p class="pull">Ten days, no central venue.</p>
</div>
<div class="col c2">
<p>The festival had no single site: it was spread across neighbourhoods, public spaces, schools and cultural centres, newskarnataka and The South First wrote. The government wants it to become an annual event, The Hans India reported.</p>
</div>
<div class="col c3">
<p>On size, OneIndia and Deccan Herald said 200 events before the opening, The South First over 300 programmes, and ThePrint's headline 400 locations. On cost, Asianet Newsable gave the state's figure as ₹15 to 20 crore; the JDS questions ₹200 crore, per The Hans India.</p>
<p class="src">The South First · OneIndia · ThePrint · The Hans India · Asianet · newskarnataka</p>
</div>
</div>
</div><div class="folio"><span>Feature</span><span>04</span></div></div>`),
    page("05-then-now", "Then and Now", `<div class="page then"><div class="pin">
<span class="lbl c" style="--c:var(--blue)">Then and now</span>
<h3 class="hd">The Blue Line, from mid-2026 to 2028</h3>
<p class="stand">A 2025 report aimed for the first stretch by the middle of this year. A report from August puts full airport connectivity at March 2028.</p>
<div class="pair">
<div class="yr" style="--c:var(--muted)"><span class="y">2025 · the aim</span><strong>Mid-2026</strong><p>Asianet Newsable reported that BMRCL aimed to open the first phase of the Blue Line, Central Silk Board to KR Puram, around June 2026.</p></div>
<span class="arrow" aria-hidden="true">→</span>
<div class="yr" style="--c:var(--blue)"><span class="y">Aug 2026 · latest found</span><strong>Mar 2028</strong><p>Swarajya's headline says the Blue Line will open in phases, with full airport connectivity now targeted for March 2028. We read the headline only.</p></div>
</div>
<div class="cmp">
<div><span class="k">Stretch</span><span>Central Silk Board to KR Puram, the first phase</span><span>The same first phase, then the link on to the airport</span></div>
<div><span class="k">Why</span><span>No reason given in the 2025 report we read</span><span>None in the headline; Goodreturns (undated) cites construction around some stations</span></div>
<div><span class="k">Also noted</span><span>Goodreturns, undated, says the first phase was pushed to March 2027</span><span>So 2027 for the first phase and 2028 for the airport are both in print; we found no BMRCL notice</span></div>
</div>
<p class="note">We found no new Blue Line report between 10 and 13 December. One search summary says the first phase is targeted for the end of 2026, but we could not date or name it. Check BMRCL's notices before you plan around a date. We read these as summaries.</p>
</div><div class="folio"><span>Then and now</span><span>05</span></div></div>`),
    page("06-briefs", "Desk Briefs", `<div class="page briefs-pg"><div class="pin">
<span class="lbl c" style="--c:var(--green)">City desk</span>
<h3 class="hd">Around town</h3>
<div class="grid">
<div class="brief"><span class="where">Metro</span><b>Trials under the city</b><p>A Goodreturns headline says trial runs on the Pink Line's underground stretch began on 5 December; Swarajya, the same day, reported a May 2027 opening target. Still no weekday count for the open elevated stretch. Pictured is KR Market, an existing station.</p><div class="shot"><img class="photo" src="%photo:blr-kr-market%" alt="Krishna Rajendra Market metro station entrance"><span class="cap">KR Market station · Gpkp, CC BY-SA 4.0</span></div><span class="src">Goodreturns; Swarajya, 5 Dec</span></div>
<div class="brief"><span class="where">City vote</span><b>The Court may fix a date</b><p>A Hans India headline says the Supreme Court may set a final deadline for the five corporation polls on 14 December. It reports the Court strongly questioned the Commission's request for more time. We found no order.</p><span class="src">The Hans India</span></div>
<div class="brief"><span class="where">Football</span><b>Top of the table</b><p>Bengaluru FC beat Mohun Bagan SG 1–0 away on 9 December, Khel Now and myKhel report, ending the home side's unbeaten run and going top. A listing has East Bengal next, on Thursday 17 December; confirm it.</p><span class="src">Khel Now; myKhel; FotMob listing</span></div>
<div class="brief"><span class="where">Startups</span><b>A pre-seed round</b><p>YourStory's 8 December roundup says MGS Ventures put ₹3.25 crore into CLARC AI, a Bengaluru industrial-AI startup, in a pre-seed round. That is just before this window; we found no other dated Bengaluru round for 10 to 13 December.</p><span class="src">YourStory, 8 Dec</span></div>
</div>
</div><div class="folio"><span>City desk</span><span>06</span></div></div>`),
    page("07-claim-check", "Claim Check", `<div class="page cc"><div class="pin">
<span class="lbl c" style="--c:var(--green)">Claim check</span>
<h3 class="hd">Five claims, five verdicts</h3>
<p class="stand">What was said this week, who said it, and how far our own reading got. A stamp rates our reading, not the claim.</p>
<div class="list">
<div class="row"><div><span class="k">Claim · Jatre's size</span><b>It is a 200-event festival</b><p>Before the opening, OneIndia and Deccan Herald said 200 events and The South First over 300 programmes. ThePrint's headline on the day says 400 locations. We found no final tally.</p></div><div class="stamp" style="--c:var(--pink)">Counts differ</div></div>
<div class="row"><div><span class="k">Claim · Jatre's cost</span><b>It costs ₹15 to 20 crore</b><p>Asianet Newsable gave the state's estimate. The JDS, in The Hans India's headline, questions ₹200 crore. We found no budget paper to settle it.</p></div><div class="stamp" style="--c:var(--yellow)">Unconfirmed</div></div>
<div class="row"><div><span class="k">Claim · The finale</span><b>It went ahead as billed</b><p>The South First's programme had Sanjith Hegde and Sunidhi Chauhan at Manekshaw Parade Ground on 13 December. We found no report from the evening itself.</p></div><div class="stamp" style="--c:var(--blue)">Not reported</div></div>
<div class="row"><div><span class="k">Claim · The underground Pink Line</span><b>It opens by December 2026</b><p>That was Deccan Herald's older target. Swarajya, on 5 December, reports May 2027, and a Goodreturns headline says trials began that day. We found no BMRCL notice.</p></div><div class="stamp" style="--c:var(--purple)">Dates differ</div></div>
<div class="row"><div><span class="k">Claim · The football</span><b>Bengaluru FC won 1–0 and went top</b><p>Khel Now and myKhel both report the score at Mohun Bagan SG on 9 December, and the top spot. We could not open either to read the goal.</p></div><div class="stamp" style="--c:var(--green)">Held up</div></div>
</div>
<p class="foot">Most pages could not be opened, so every verdict rests on search summaries and headlines. Sources: The South First · OneIndia · ThePrint · The Hans India · Asianet Newsable · Swarajya · Khel Now · myKhel.</p>
</div><div class="folio"><span>Claim check</span><span>07</span></div></div>`),
    page("08-two-reports", "Two Reports", `<div class="page two"><div class="pin">
<div class="band"><img class="photo" src="%photo:blr-viaduct%" alt="Traffic under the Namma Metro viaduct near Jayadeva Hospital"><span class="cap">Illustration only: traffic under the metro viaduct at Jayadeva Hospital · Gpkp, CC BY-SA 4.0</span></div>
<h3 class="hd">The city vote: how much more time?</h3>
<div class="claim">
<p class="what"><b>What is the Commission asking for?</b> The Supreme Court set 31 December 2026 on 17 July. The Commission has asked for more time, and The Hans India gives the length two ways.</p>
<div class="vs">
<div class="side"><strong>Until Jan 2027</strong><span>a headline · The Hans India</span></div>
<span class="or">or</span>
<div class="side"><strong>Three months</strong><span>from the revised voter list · The Hans India</span></div>
</div>
<p class="what">Neither is an order. A headline says the Court may fix a final date on 14 December, and a report says it questioned the request strongly. We found no report of what it did.</p>
</div>
<div class="claim">
<p class="what"><b>How many wards?</b> The figure differs between pieces, so we print both.</p>
<div class="vs">
<div class="side"><strong>369 wards</strong><span>the paper's report in November · carried in this series</span></div>
<span class="or">or</span>
<div class="side"><strong>336 wards</strong><span>a search summary of the paper's December report</span></div>
</div>
</div>
<p class="rule-note">We could not open either article, so the second figure may be a slip in the summary. Page 11 tells how the date got here; page 07 checks the week's claims.</p>
</div><div class="folio"><span>Two readings</span><span>08</span></div></div>`),
    page("09-line", "The Line", `<div class="page line-pg"><div class="pin">
<span class="lbl c" style="--c:var(--pink)">On the line</span>
<h3 class="hd">Six stations open, trials under the city</h3>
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
<p>IBTimes India puts the cost of the elevated Pink Line at about ₹3,470 crore. OneIndia's timetable has weekday trains every 8 minutes at peak and every 10 off-peak, with the Monday first train at 4:55 am from Kalena Agrahara. The underground stretch, Dairy Circle to Nagawara, is a separate job; Goodreturns says its trial runs began on 5 December.</p>
</div>
<div class="blk">
<b>Three dates, and the one still to come</b>
<div class="ahead">
<div style="--c:var(--pink)"><strong>Sat 14 Nov</strong><span>Public service begins on the elevated stretch; 33,409 riders reported</span></div>
<div style="--c:var(--blue)"><strong>Sat 5 Dec</strong><span>Trial runs on the underground stretch, per a headline</span></div>
<div style="--c:var(--purple)"><strong>May 2027</strong><span>The opening target Swarajya reported for the underground stretch; Deccan Herald's older one was December 2026</span></div>
</div>
</div>
<div class="blk">
<b>What the reports did not say</b>
<p>Swarajya puts average weekday ridership across the network at about 9.16 lakh, and expects it to pass 10 lakh once the Pink Line opens. That is a network figure, not the Pink Line's. Four weeks on, we found no Pink Line weekday count, fare or last train, so none is printed.</p>
</div>
<p class="src">Goodreturns · Deccan Herald · IBTimes India · OneIndia · newskarnataka · Swarajya</p>
</div><div class="folio"><span>On the line</span><span>09</span></div></div>`),
    page("10-questions", "Questions & Answers", `<div class="page qa"><div class="pin">
<span class="lbl c" style="--c:var(--pink)">Rider questions</span>
<h3 class="hd">Six questions, one still open</h3>
<div class="list">
<div class="item" style="--c:var(--pink)"><span class="q">1</span><div><b>Is it all open?</b><p>The six elevated stations are, since Saturday 14 November. The underground stretch is not: trial runs began on 5 December, and Swarajya reports a May 2027 target.</p><span class="who">Deccan Herald · Goodreturns · Swarajya</span></div></div>
<div class="item" style="--c:var(--purple)"><span class="q">2</span><div><b>Where does it go?</b><p>Six elevated stations over 7.5 km: Kalena Agrahara, Hulimavu, IIM-B, JP Nagar 4th Phase, Jayadeva Hospital and Tavarekere (also called Suddagunte Palya).</p><span class="who">Construction World · IBTimes India</span></div></div>
<div class="item" style="--c:var(--green)"><span class="q">3</span><div><b>How often do trains run?</b><p>Every 8 minutes at weekday peak and every 10 off-peak. The first train on Monday left Kalena Agrahara at 4:55 am.</p><span class="who">OneIndia · IBTimes India</span></div></div>
<div class="item" style="--c:var(--yellow)"><span class="q">4</span><div><b>How many people rode?</b><p>33,409 on the first day, as reported. A BMRCL official expected the pattern to steady by the end of November. Four weeks on, we found no weekday figure.</p><span class="who">newskarnataka · Inshorts</span></div></div>
<div class="item" style="--c:var(--blue)"><span class="q">5</span><div><b>What will it cost?</b><p>A Goodreturns explainer lists the fare in its headline, but we read only the headline, so no fare is printed. Check BMRCL's notices before you travel.</p><span class="who">Goodreturns, headline only</span></div></div>
<div class="item" style="--c:var(--pink)"><span class="q">6</span><div><b>Can I change to another line?</b><p>Yes, at Jayadeva Hospital, a multi-tier station where the Pink Line meets the Yellow Line towards Electronic City.</p><span class="who">OneIndia · Swarajya</span></div></div>
</div>
</div><div class="folio"><span>Rider questions</span><span>10</span></div></div>`),
    page("11-longread", "Long Read", `<div class="page longread"><div class="pin">
<span class="lbl c" style="--c:var(--yellow)">The long read</span>
<h3 class="hd">Why the city's vote keeps moving</h3>
<p class="stand">Five city corporations were meant to elect their councils by mid-2026. The date is now a Supreme Court deadline and a request to move it.</p>
<div class="rd">
<div class="txt">
<p>The Greater Bengaluru Authority replaced the BBMP in September 2025, and the city's civic body became five corporations. Councils for them have not been elected, so the Supreme Court has been setting the date.</p>
<h5>Three dates</h5>
<p>In January the Court asked for the polls by 30 June. In May it moved the date to 31 August, refusing the state's request for September and calling it the last extension. On 17 July it moved it again, to 31 December, citing the revision of Karnataka's electoral rolls. The Chief Justice warned it would hear no more excuses after that.</p>
<p class="pull">Two extensions, and a third asked for.</p>
<h5>The new request</h5>
<p>The State Election Commission has asked for more time. A Hans India headline says to January 2027; its report says the Commission needs three months from the revised voter list, and that the Court questioned this strongly. Siasat says it also wants the roll of 18 April; the reports differ on which list.</p>
<h5>What stays open</h5>
<p>The same paper's headline says the Court may fix a final date on 14 December. We found no report of the hearing, so the date on page 08 is still the order, not the plan.</p>
</div>
<div class="rail">
<span class="lbl">The dates</span>
<div><em>Jan 2026</em><span>The Court asks for polls by 30 June</span></div>
<div><em>May 2026</em><span>Moved to 31 August, called the last extension</span></div>
<div><em>17 Jul 2026</em><span>Moved to 31 December</span></div>
<div><em>3 Dec 2026</em><span>A minister says the polls will follow the Court's order</span></div>
<div><em>14 Dec 2026</em><span>A headline says the Court may fix a final date</span></div>
</div>
</div>
<p class="src">Siasat · Free Press Journal · The South First · Verdictum · Lawbeat · The Hans India (headlines and summaries) · Deccan Herald (the GBA's start) · ThePrint (3 Dec)</p>
</div><div class="folio"><span>The long read</span><span>11</span></div></div>`),
    page("12-glossary", "Terms of the Week", `<div class="page gl"><div class="pin">
<span class="lbl c" style="--c:var(--blue)">Terms of the week</span>
<h3 class="hd">Eight words, in plain language</h3>
<p class="stand">The words in this week's reports that a reader is expected to know already. Each says what it means and where it turned up.</p>
<div class="terms">
<div class="term" style="--c:var(--purple)"><span class="ab">GBA</span><b>Greater Bengaluru Authority</b><p>The body that replaced the BBMP in September 2025, split the city into five corporations, and organised Jatre.</p><span class="seen">Seen: the city vote, Jatre · Deccan Herald; The South First</span></div>
<div class="term" style="--c:var(--yellow)"><span class="ab">SEC</span><b>State Election Commission</b><p>The body that runs the civic polls. It asked the Supreme Court for more time to prepare the voter rolls.</p><span class="seen">Seen: p. 08 · The Hans India; Siasat</span></div>
<div class="term" style="--c:var(--green)"><span class="ab">SIR</span><b>Special Intensive Revision</b><p>A fresh revision of the voter list. The Court cited the one under way in Karnataka when it moved the poll date.</p><span class="seen">Seen: the long read · Scroll (headline)</span></div>
<div class="term" style="--c:var(--blue)"><span class="ab">Roll</span><b>Ward-wise voter list</b><p>The list of voters for one ward. The Commission says it must split the city's list ward by ward before a poll can be held.</p><span class="seen">Seen: p. 08 · The Hans India</span></div>
<div class="term" style="--c:var(--pink)"><span class="ab">CBTC</span><b>Communications-Based Train Control</b><p>Signalling in which trains and the control centre talk constantly, so trains can run close together, even without a driver. BMRCL has in-principle approval for it on the Pink and Blue lines.</p><span class="seen">Seen: p. 05, p. 09 · Construction World</span></div>
<div class="term" style="--c:var(--blue)"><span class="ab">2A</span><b>Phase 2A, Namma Metro</b><p>The Blue Line's first stretch, Central Silk Board to KR Puram. The part on to the airport is Phase 2B.</p><span class="seen">Seen: p. 05 · Goodreturns; Swarajya</span></div>
<div class="term" style="--c:var(--yellow)"><span class="ab">Dollu</span><b>A Karnataka folk drum</b><p>Played at the opening of Jatre by the Chief Minister, as PTI reported, before the procession on Brigade Road.</p><span class="seen">Seen: p. 04 · ThePrint (PTI)</span></div>
<div class="term" style="--c:var(--pink)"><span class="ab">Jatre</span><b>Fair or festival, in Kannada</b><p>Here, the ten-day citywide programme of 4 to 13 December, with no single venue and over 200 events by most counts.</p><span class="seen">Seen: p. 04, p. 07 · The South First; OneIndia</span></div>
</div>
</div><div class="folio"><span>Terms of the week</span><span>12</span></div></div>`),
    page("13-scoreboard", "Scoreboard", `<div class="page score"><div class="pin">
<div class="ph"><img class="photo" src="%photo:blr-chinnaswamy%" alt="M. Chinnaswamy Stadium from the stands"><span class="cap">The Chinnaswamy, home ground of RCB; Bengaluru FC play at the Kanteerava · Visdaviva, CC BY-SA 3.0</span></div>
<span class="lbl c" style="--c:var(--yellow)">Field &amp; ground</span>
<h3 class="hd">Top of the table, 1–0 away</h3>
<div class="card">
<div class="top"><span>Indian Super League</span><span>Away match</span></div>
<div class="rows">
<div class="row"><span>Result</span><span>Mohun Bagan SG 0–1 Bengaluru FC</span></div>
<div class="row"><span>Ground</span><span>Kolkata, Wed 9 Dec</span></div>
<div class="row"><span>Goal</span><span>One, for Bengaluru; we could not read who scored it</span></div>
<div class="row"><span>The table</span><span>Top after the win and unbeaten in seven games; the home side's unbeaten run ended (myKhel; Khel Now)</span></div>
</div>
</div>
<div class="card">
<div class="top"><span>Recent games</span><span>Bengaluru FC</span></div>
<div class="rows">
<div class="row"><span>6 Nov</span><span>Won 2–1 at FC Goa, in stoppage time</span></div>
<div class="row"><span>20 Nov</span><span>Won 2–0 v Mumbai City, at home</span></div>
<div class="row"><span>4 Dec</span><span>Won 2–1 at Odisha FC</span></div>
<div class="row"><span>9 Dec</span><span>Won 1–0 at Mohun Bagan SG</span></div>
<div class="row"><span>Next</span><span>East Bengal, Thu 17 Dec, per listings; the opponent's label and kick-off time differ</span></div>
</div>
</div>
<p class="src">Khel Now · myKhel · ESPN India · FotMob (listing)</p>
</div><div class="folio"><span>Field &amp; ground</span><span>13</span></div></div>`),
    page("14-week-ahead", "Week Ahead", `<div class="page week"><div class="pin">
<span class="lbl c" style="--c:var(--purple)">The week ahead</span>
<h3 class="hd">A hearing, a match, a theatre festival</h3>
<div class="days">
<div class="day"><span class="dn">Mon</span><span class="dd">14</span><span class="ev" style="--c:var(--yellow)">Court may fix a date for the city polls</span></div>
<div class="day"><span class="dn">Tue</span><span class="dd">15</span><span class="ev" style="--c:var(--green)">PAMPA textiles show ends (listing)</span></div>
<div class="day"><span class="dn">Wed</span><span class="dd">16</span><span class="ev" style="--c:var(--purple)">Reader's page deadline</span></div>
<div class="day"><span class="dn">Thu</span><span class="dd">17</span><span class="ev" style="--c:var(--yellow)">Bengaluru FC v East Bengal (listing)</span><span class="ev" style="--c:var(--purple)">Next edition</span></div>
<div class="day"><span class="dn">Fri</span><span class="dd">18</span><span class="ev" style="--c:var(--blue)">Theatre festival begins</span><span class="ev" style="--c:var(--pink)">Sunburn Arena (listing)</span></div>
<div class="day"><span class="dn">Sat</span><span class="dd">19</span><span class="ev" style="--c:var(--pink)">Ilaiyaraaja live (listing)</span><span class="ev" style="--c:var(--blue)">Theatre festival</span></div>
<div class="day"><span class="dn">Sun</span><span class="dd">20</span><span class="ev" style="--c:var(--blue)">Theatre festival ends</span></div>
</div>
<div class="later">
<div><em>Mon 14 Dec</em><span><b>The Supreme Court and the city polls</b>A Hans India headline says it may set a final deadline today; we found no outcome, and Issue 11 will pick it up</span></div>
<div><em>Thu 17 Dec</em><span><b>Bengaluru FC v East Bengal</b>Two listings put it at the Kanteerava; they differ on the opponent's label and the time, so confirm with the club</span></div>
<div><em>Fri 18 – Sun 20 Dec</em><span><b>Bengaluru Theatre Festival</b>At PCPA and Jnana Jyothi Auditorium, per an aggregator listing; confirm shows and tickets</span></div>
<div><em>Fri 18 Dec</em><span><b>Sunburn Arena with DJ Snake</b>At NICE Grounds, per a listing; confirm tickets with the seller</span></div>
<div><em>Sat 19 Dec</em><span><b>Ilaiyaraaja live</b>From 6:30 pm, venue still to be announced in the listing we read</span></div>
</div>
<p class="src">The Hans India · FotMob · allevents.in and Local Samosa listings (read through search summaries)</p>
</div><div class="folio"><span>The week ahead</span><span>14</span></div></div>`),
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
<div><b>Send yours</b><span>About 300 words and up to three photographs you took, with your name and neighbourhood. In by Wednesday 16 December for Issue 11.</span></div>
<div><b>Before it prints</b><span>The desk checks names, places, dates and figures, and shows you the page first. Your words and your photographs stay yours.</span></div>
</div>
</div><div class="folio"><span>Reader's page</span><span>15</span></div></div>`),
    page("16-credits", "Sources & Credits", `<div class="page credits"><div class="pin">
<span class="lbl">Sources &amp; credits</span>
<h3 class="hd">Where this came from</h3>
<div class="cols">
<div><b>p. 03 · By the numbers</b>Deccan Herald; Free Press Journal; The Hans India (headlines and summaries); OneIndia; The South First; ThePrint; Khel Now; myKhel; newskarnataka (Pink Line); Goodreturns (headline); Swarajya (5 Dec)</div>
<div><b>p. 04 · The festival</b>The South First (the finale, the programme); OneIndia (book fair, 200 events); newskarnataka; The Hans India (annual, ₹200 crore); ThePrint (headline, 400 locations); Deccan Herald (headline); Asianet Newsable (₹15 to 20 crore)</div>
<div><b>p. 05 · Then and now</b>Asianet Newsable (the 2025 aim for the Blue Line); Swarajya (headline, Aug 2026, March 2028); Goodreturns (March 2027; undated)</div>
<div><b>p. 06 · City desk</b>Goodreturns and Swarajya (Pink Line underground); The Hans India (the Court); Khel Now, myKhel and a FotMob listing (BFC); YourStory, 8 Dec (CLARC AI); newskarnataka (ridership)</div>
<div><b>p. 07 · Claim check</b>The South First; OneIndia; ThePrint; The Hans India; Asianet Newsable; Deccan Herald; Swarajya; Goodreturns; Khel Now; myKhel</div>
<div><b>p. 08 and 11 · The city vote</b>The Hans India (headlines and summaries); Siasat; Free Press Journal; The South First; Verdictum; Lawbeat; Scroll (headline); Deccan Herald (the GBA's start, 2025); ThePrint (3 Dec)</div>
<div><b>p. 09–10 · The line</b>Goodreturns (headlines); IBTimes India (cost, first train); OneIndia (timetable); Deccan Herald; The Week (PTI); Construction World; Inshorts; newskarnataka; Swarajya</div>
<div><b>p. 12 · Terms of the week</b>Deccan Herald; The South First; The Hans India; Siasat; Scroll (headline); Construction World; Goodreturns; Swarajya; ThePrint (PTI)</div>
<div><b>p. 13 · Field &amp; ground</b>Khel Now; myKhel; ESPN India; FotMob (listing); PTI via ThePrint and Asianet Newsable (the 4 Dec game, carried)</div>
<div><b>p. 14 · The week ahead</b>The Hans India; FotMob; allevents.in and Local Samosa (listings, read through search summaries)</div>
<div><b>Photographs</b>Wikimedia Commons. p. 01 Town Hall: Harvinder Chandigarh (CC BY 4.0). p. 04 Vidhana Soudha: Sai23ganesh (CC BY-SA 4.0). p. 06 KR Market station: Gpkp (CC BY-SA 4.0). p. 08 Jayadeva viaduct: Gpkp (CC BY-SA 4.0). p. 13 Chinnaswamy: Visdaviva (CC BY-SA 3.0). p. 15 sample, Pink Line map: Mallikarjunasj (CC BY-SA 3.0).</div>
</div>
<div class="made">
<span><b>How this was made.</b> Gathered through a news search and checked against at least one report for each item; none of the reports could be opened this week, so every item rests on search summaries and headlines. Summarised in our own words; no article text or press photographs were reused.</span>
<span>Atlas Bengaluru · a sample city edition · Week 50, 2026</span>
</div>
</div><div class="folio"><span>Colophon</span><span>16</span></div></div>`),
  ],
};
