# How openings are best learned — research notes

Compiled 2026-12-23 from public sources (below). This doc records what
other sites do, what the learning-science evidence says, and which
methods this app implements as a result. It is a summary in our own
words; follow the links for the originals.

## How other sites teach openings

### Chessable / Chess.com MoveTrainer — spaced repetition per move
MoveTrainer shows a position from a course line and asks you to play
the move. Correct answers return at longer intervals, mistakes return
soon — spaced repetition built on the forgetting curve. Chess.com's
support page gives the ladder: 4 hours, 1 day, 3 days, 1 week,
2 weeks, 1 month, 3 months, 6 months, and notes **each move in a
variation has its own timer**, so one stubborn move gets drilled more
than the rest of the line. Reviewers consistently praise retention and
criticise the same gap: it teaches *which* move, not the thought
process or plan behind it, and it cannot help once the opponent
leaves the course.
- https://support.chess.com/en/articles/10319322-how-does-the-spaced-repetition-scheduling-work
- https://chesslogic.io/chessable-review/
- https://www.chessreps.com/compare/best-chess-opening-trainer

### Chess.com Practice — play the opening against a bot
Train → Practice → Openings: pick an opening and colour, then play any
line against a bot/engine at a chosen level (Beginner 250 to Maximum
3200). Game Review also has "Course Check", which shows where a real
game left the lines of a course you own. The weakness noted by
players: bots do not choose replies the way humans at your rating do,
so you may never meet the sidelines real opponents actually play.
- https://www.chess.com/forum/view/chess-openings/how-can-you-practice-a-particular-opening-with-the-bots
- https://www.chessreps.com/compare/chessreps-vs-chesscom
- https://www.chess.com/forum/view/chess-openings/a-better-way-to-practice-repertoires

### Lichess — interactive lessons, explorer practice, studies
Lichess has no opening spaced repetition. Study chapters can be
"interactive lessons" (find the move to proceed, with hints/feedback)
or "practice with computer" (play the position vs the engine), and
the opening explorer can play database moves against you so replies
resemble real human choices at a rating band.
- https://lichess.org/@/lichess/blog/interactive-lessons/WtDErSQA
- https://lichess.org/@/Richard_Mampilly/blog/hidden-lichess-tools-you-are-using-0-of-the-time/nx2fzdoS

### ChessTempo — repertoire trainer + deviation feedback
Create/import repertoires, train them with a spaced-repetition
algorithm (branch/depth limits, "most resistant moves" mode,
breadth-vs-depth preference), and — key feature — after online games
it reports where the game deviated from your repertoire, including
opponent moves your repertoire does not cover.
- https://chesstempo.com/forum/topic/opening-training-tool-now-available-on-beta-site/8649/
- https://chesstempo.com/mobile

### Aimchess — drills built from your own games
Analyses recent games across six areas (including opening
performance) and builds personalised drills from your actual mistakes:
"Opening Improver" replays positions where you repeatedly played an
inaccurate opening move, alongside Retry Mistakes and a daily plan.
Lesson: your own deviations are the highest-value study material.
- https://aimchess.com/
- https://chesslogic.io/aimchess-review/

### Repertoire-trainer pattern (ChessAtlas, Chessstack, Chessby, lecahier)
A newer family of tools converges on one loop: record a repertoire,
**train against a bot that only plays lines in your repertoire** (so
you must follow it), **scan your real games for the first deviation**
("deviated on move 8: you played Bc4, repertoire says Bb5"), warn
about opponent lines you do not cover, and schedule the missed moves
with spaced repetition (often FSRS). Bot replies weighted by how
often humans at your rating play them are the differentiator.
- https://lichess.org/@/ChessAtlasApp/blog/i-built-a-tool-to-stop-forgetting-my-openings/slsMF6za
- https://lichess.org/forum/general-chess-discussion/i-made-this-cool-opening-trainer-app-felt-like-sharing-it
- https://Chessstack.app/
- https://chessby.app/

## What the evidence says

- **Active recall beats rereading.** Roediger & Karpicke (2006):
  after a week, repeated-testing students recalled 61% vs 40% for
  rereaders, even though rereading felt better. Dunlosky et al.
  (2013) rate practice testing and distributed practice "high
  utility"; interleaved practice and self-explanation "moderate".
  Chess translation: guess the move before revealing it; never just
  step through a line passively.
  - https://studyplanner.tech/guides/evidence-based-study-techniques/
  - https://howtolearn.app/learning/retrieval-practice/
- **Spacing beats cramming.** Cepeda et al. (2006), hundreds of
  experiments: spaced study consistently beats massed study for later
  recall, and the best gap grows with how long you must remember.
  Chess translation: expanding review intervals (hours → days →
  weeks → months), reset/shorten on a miss.
- **Interleaving feels harder, transfers better.** Rohrer & Taylor
  (2007): shuffled problem types scored much higher on a delayed test
  than blocked practice, because you must identify *which* method
  applies. Chess translation: mix due reviews from different
  openings/families in one session instead of drilling one line
  repeatedly; bot sidelines force the same discrimination.
- **Plans, not just moves.** Coaching sources converge: learn the
  idea/pawn structure/breaks first, attach a reason to every move,
  learn the 3–4 common deviations and their punishments, keep the
  repertoire narrow (one White opening, one answer to 1.e4, one to
  1.d4), play it in every game, and review the first deviation after
  each game — adding lines only when your games show you need them.
  Memorised moves without plans collapse when the opponent deviates
  early, which at club level is most games.
  - https://thechessagency.com/learn-chess-openings/
  - https://chessmind.ai/guide/improvement/how-to-learn-chess-openings
  - https://chesslab.academy/improve/best-way-to-learn-openings/
  - https://openinglab.app/guide/how-to-learn-chess-openings
  - https://chessopens.app/blog/how-to-practice-chess-openings/

## The loop this app implements

1. **Learn the plan** — course unit ideas/breaks/mistakes + lesson
   checkpoints. Learn mode now asks you to *guess* your side's next
   move before revealing it (active recall), with a plan prompt.
2. **Quiz from memory** — existing quiz gate (≤2 wrong to unlock).
3. **Play it vs the bot** — "Play vs bot: stay in book" starts from
   move 1 of a course lesson; the bot plays book replies and
   sidelines/traps from the same course unit (and occasionally leaves
   book entirely, like a real opponent). The moment *you* deviate,
   the app stops and tells you the move number, the book move, and
   why — then you retry from the deviation or continue the game.
   Adherence % is scored and recorded.
4. **Review real games for first deviation** — game review compares
   the game with your adopted course/repertoire and reports the
   first move where you (or the opponent) left your lines, the book
   alternative, and a one-tap drill of that position.
5. **Spaced, interleaved review** — lesson reviews follow an
   expanding ladder (4h, 1d, 3d, 7d, 14d, 30d, 90d, in the spirit of
   MoveTrainer); the due-drills list interleaves openings/families
   instead of blocking one line at a time.
6. **Narrow repertoire, grown from games** — rating-band courses
   (one White system + answers to 1.e4/1.d4), adopt-as-repertoire,
   deviation drills feed back into the daily plan.

Known limits: bot sidelines come from course lines and the opening
dataset, not human-frequency statistics (no online database in an
offline app); deviation matching is by move sequence, so
transpositions into the same position by a different move order are
reported as deviations; explanations are the course checkpoint/idea
text, not engine-generated prose.
