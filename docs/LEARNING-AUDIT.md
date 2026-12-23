# Learning audit — vs chess.com / Lichess (2026-12-22)

Scores are honest: 10 = best-in-class platform, 0 = absent. This app is a
free, offline, single-file trainer; the platforms have millions of puzzles,
video lessons, and human games. The goal is not parity — it is the highest
rating gain per minute of daily use.

| Area | Before | After this pass | Gap / notes |
|---|---|---|---|
| Daily structure (plan, streak, goals) | 1 | 7 | Today tab: plan by goal minutes, streak, coach. No notifications/reminders (offline PWA limit). |
| Weakness detection | 2 | 6 | Phase/theme/opening-family error tracking + dashboard + coach tip. Needs games played to populate; no time-trouble data (no clock). |
| Game review explanations | 4 | 6 | Accuracy/ranks/key moments existed; now concept explanations ("why") + coach next step. No natural-language deep analysis. |
| Openings depth | 6 | 7 | 433 lines, learn/quiz/repertoire/SRS; now family plans/breaks. No explorer stats, no move-by-move annotations, repertoire is name-list not a tree. |
| Tactics volume/themes | 3 | 4 | 24 puzzles only — biggest content gap. Theme filter + weakness targeting added. Roadmap: import CC0 Lichess puzzle subset (thousands). |
| Endgames | 0 | 6 | 10 basic positions vs engine with lessons (mates, opposition, Lucena/Philidor, rook-pawn, breakthrough). No tablebase, no advanced rook endings. |
| Strategy / middlegame | 1 | 3 | Curriculum by rating band + opening plans + review concepts. No structured lessons/videos. |
| Calculation training | 2 | 3 | Puzzles + retry drills; no visualization/blindfold or candidate-move exercises. |
| Blunder prevention | 3 | 5 | Mistake notebook/SRS + blunder-rate warning + explanations. No live blunder guard (would slow every move; candidate roadmap). |
| Coach suggestions | 0 | 6 | Rule-based coach: next drill from your actual errors. Not an LLM coach; specific and actionable beats generic. |
| Rating progression | 4 | 6 | Est. rating + recommended opponent level (play slightly above). No calibrated Elo, no rating graph history. |
| Import own games | 4 | 4 | PGN/FEN paste works. No chess.com/lichess username import (needs network + CORS/API; roadmap). |
| Lessons curriculum | 0 | 4 | Rating-band topic list in Today. Topics link to in-app drills, not full lessons. |
| Clock / time management | 0 | 0 | No clock modes. Roadmap: 10+0 / 5+3 vs engine with time-trouble tracking. |
| Human games / community | 0 | 0 | Out of scope offline; engine + drills only. |

## What actually moves a rating (priority order)

1. **Tactics volume** — import Lichess CC0 puzzles (themes + rating bands). Biggest single gap.
2. **Daily loop adherence** — plan + streak + coach (done this pass); notifications would help.
3. **Review → retry → SRS** — already the core loop; explanations/coach added.
4. **Endgame basics** — done this pass (10 positions).
5. **Clock games + time-trouble weakness** — next feature.
6. **Username import** (lichess/chess.com public APIs) — review your real games.
7. **Repertoire tree** with transpositions + explorer win-rates.
8. **Blunder guard mode** — optional pre-move check at training speed.
