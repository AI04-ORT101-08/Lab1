# Lab 01 notes

Built by an AI agent (Antigravity) in this repo. Parts needing a live browser/human check are marked TODO.

## Part A - vague prompt (team-board-vague/)
- Prompt: make me a team task board app
- Tech: plain HTML + JS, localStorage (not requested; chosen by agent)
- Files: 2 (index.html, app.js)
- Works: add task, cycle To do -> Doing -> Done, persists on reload
- Doesn't: no delete, no assignee/date, no title validation (whitespace-only accepted), titles inserted via innerHTML (XSS risk)
- Unexpected commands: none
- Run: open team-board-vague/index.html

## Part B - structured prompt (team-board-structured/)
- Stack: React 18.3.1 + Vite + TypeScript, plain CSS, localStorage
- Source files: 5 (main.tsx, App.tsx, storage.ts, styles.css, index.html is outside src)
- Run: `cd team-board-structured; npm install; npm run dev`
- Build check: `npm run build` passes
- Edge cases handled: empty/whitespace title rejected; >80 chars rejected; corrupt/blocked localStorage falls back to empty; reload persists
- TODO: manually try empty title, 81-char title, reload in browser

## Part C - comparison
| Question | Vague | Structured |
|---|---|---|
| Stack chosen | HTML/JS | React+Vite+TS |
| Files created | 2 | 5 source + config |
| Requirements met (of 5) | 2 (3 columns, localStorage) | 5 |
| Bugs found | whitespace titles, innerHTML XSS | TODO |
| Fixes asked for | n/a | n/a |

### Hallucination check
TODO: ask the agent 'Which version of React did you use, and which React APIs are deprecated?' and verify against package.json (18.3.1) and react.dev. Record any confident but wrong claim here.

## Exit ticket
TODO (answer on LMS)

