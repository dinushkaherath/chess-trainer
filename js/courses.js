/* Opening courses by rating band: curated repertoires, lesson lines,
 * mastery/review logic. Pure data + logic, MIT. Browser global
 * `ChessCourses` + Node export. No network.
 *
 * Each course is a complete practical repertoire for its band:
 * White options plus Black answers to 1.e4 and 1.d4. Every unit has
 * a main line, a key sideline and a trap/common-mistake lesson.
 * Lines extend named lines from js/openings-data.js (CC0 lichess
 * openings); `source` names the dataset line each lesson grows from.
 * Explanations are original to this project. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ChessCourses = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const L = (id, title, kind, color, source, moves, intro, checkpoints, goal) =>
    ({ id, title, kind, color, source, moves: moves.split(' '), intro, checkpoints, goal });
  const U = (id, slot, title, family, color, against, repertoireName, why, ideas, breaks, mistakes, lessons) =>
    ({ id, slot, title, family, color, against, repertoireName, why, ideas, breaks, mistakes, lessons });

  const COURSES = [
  {
    id: 'beginner', title: 'Beginner foundations', band: 'Beginner · under 1000',
    min: 0, max: 1000, style: 'Same setup every game, tactics first',
    tagline: 'London + Italian with White; Scandinavian + Slav with Black.',
    why: 'Below 1000 games are decided by hanging pieces and missed mates, not theory. These four openings share one idea — develop, castle, put a pawn in the centre — so you spend your thinking time on tactics instead of memorising.',
    units: [
      U('beg-london', 'White · main system', 'London System', 'London System', 'w', 'almost anything',
        "Queen's Pawn Game: London System",
        'One setup against nearly every Black reply: Bf4 outside the pawn chain, e3/c3 pyramid, Nf3, Bd3, Nbd2, castle. You will reach a familiar middlegame in almost every White game.',
        ['Bishop on f4 before e3 locks it in — that is the whole point of the move order',
         'Pyramid pawns c3-d4-e3 make the centre hard to attack; Bd3 eyes h7',
         'Knight tour Nbd2-f3-e5 (or g3) and the e4 break once developed'],
        ['e4 — the freeing break once pieces are out', 'c4 — challenge a ...d5/...c5 structure', 'h4-h5 if Black castles short and weakens h7/g6'],
        ['Playing e3 before Bf4 (that is a Colle, bishop entombed)', 'Grabbing space with c4/e4 before castling', 'Letting ...Nh5 trade your good bishop for free — meet it with Bg5 or h3'],
        [
          L('beg-london-main', 'Main line vs ...d5', 'main', 'w', "Queen's Pawn Game: London System",
            'd4 d5 Nf3 Nf6 Bf4 c5 e3 Nc6 c3 e6 Nbd2 Bd6 Bg3 O-O Bd3 b6 O-O Bb7',
            'The model London: bishop out, pyramid built, Bd3 pointing at h7, king safe. From here Qe2, Ne5 or the e4 break.',
            [[5, 'Bf4 first — the bishop lives outside the e3/c3 pawn chain.'],
             [11, 'c3 supports d4 so ...cxd4 never wins a tempo on your centre.'],
             [13, 'Bg3 offers the trade: if ...Bxg3, hxg3 opens the h-file toward Black\'s king.'],
             [17, 'Setup complete. Plans: Ne5, Qe2, or prepare e4 with Qe2/Rfe1.']],
            'Reach the pyramid setup with Bd3 and castling, every time.'),
          L('beg-london-kid', 'Vs King\'s Indian setup (...g6)', 'sideline', 'w', 'London System, with Be2',
            'd4 Nf6 Bf4 g6 e3 Bg7 Nf3 O-O Be2 d6 h3 c5 c3 Nc6 Nbd2 b6 O-O Bb7',
            'Against a fianchetto, Be2 (not Bd3 — the h7 diagonal is blocked by ...g6) and h3 stops ...Nh5 ideas. Break with c4 or e4 later.',
            [[9, 'Be2 instead of Bd3: against ...g6 the bishop belongs on the long diagonal\'s neighbour, ready for Bf3.'],
             [11, 'h3 — a useful waiting move that denies ...Bg4 pins and ...Nh5 trades.'],
             [17, 'Now c4 or e4 breaks open the centre once every piece is developed.']],
            'Adjust the bishop square to Black\'s setup instead of autopiloting Bd3.'),
          L('beg-london-trap', 'Trap: the poisoned b2 pawn', 'trap', 'w', 'London System: Poisoned Pawn Variation',
            'd4 Nf6 Bf4 c5 e3 Qb6 Nc3 Qxb2 Nb5 Nd5 Rb1 Qxa2 Ra1 Qb2 Rxa7 Nc6',
            'Black grabs b2 and the queen gets hunted: Nb5 threatens Nc7+ forking king and rook, Rb1/a3 shrink her escape squares. Beginners who grab this pawn usually lose the queen or fall far behind.',
            [[7, 'Nc3! — do not defend b2; invite the grab and trap the queen.'],
             [9, 'Nb5 threatens Nc7+; the queen must run instead of developing.'],
             [15, 'Rxa7 — White wins the a-pawn back with the queen still stranded and Nc7 ideas in the air.']],
            'Punish early queen pawn-grabs with tempo moves, not pawn defence.')
        ]),
      U('beg-italian', 'White · vs 1...e5', 'Italian Game', 'Italian Game', 'w', '1...e5',
        'Italian Game: Giuoco Piano',
        'The oldest opening is still the best teacher: Bc4 eyes f7, c3/d3 build slowly, castle, then strike with d4 when ready. Every principle in one opening.',
        ['Bc4 + c3 + d3: quiet centre, no early weaknesses', 'Re1, Nbd2-f1-g3 reroute, then d4 break', 'f7 is the target until Black castles'],
        ['d4 — the central break c3 prepares', 'a4-a5 queenside space vs ...a6/...Ba7', 'Ng5 tactics if Black delays castling'],
        ['d4 too early into ...exd4 and piece trades that free Black', 'Ng5 hoping for Fried Liver when Black knows ...d5', 'Forgetting ...d5 counterbreak — meet it with exd5 and pressure on e5'],
        [
          L('beg-italian-main', 'Giuoco Pianissimo (quiet Italian)', 'main', 'w', 'Italian Game: Giuoco Piano',
            'e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O Ba7 Re1 d6 a4 O-O',
            'The modern quiet Italian: no early d4, just develop, castle, reroute the knight, and break when Black cannot counter.',
            [[7, 'c3 prepares d4 and gives Bc4 a retreat square on c2.'],
             [9, 'd3 — solid. The centre opens on your terms, not Black\'s.'],
             [15, 'a4 gains queenside space and stops ...b5 expansion. Next: Nbd2-f1-g3, then d4.']],
            'Build slowly, castle, and choose the moment for d4 yourself.'),
          L('beg-italian-d4', 'The d4 break (Two Knights)', 'sideline', 'w', 'Italian Game: Deutz Gambit',
            'e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5 Nxe4 Be6',
            'When Black plays ...Nf6, d4 opens the centre while Black\'s king is still in the middle. Re1 pins the e4-knight against the king.',
            [[7, 'd4! — strike before Black castles. ...exd4 opens lines for your developed pieces.'],
             [11, 'Re1: the knight on e4 is pinned to the king by the rook.'],
             [17, 'White has development and the initiative for the pawn — exactly the trade beginners should learn to make.']],
            'Open the centre when the enemy king is uncastled and you lead in development.'),
          L('beg-italian-trap', 'Trap awareness: Fried Liver', 'trap', 'w', 'Italian Game: Giuoco Piano',
            'e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Nxd5 Nxf7 Kxf7 Qf3+ Ke6 Nc3 Nb4',
            'Ng5 attacks f7. If Black recaptures ...Nxd5, Nxf7 drags the king out. Know it exists — but strong defenders play ...Na5 and White is just down time, so treat this as a punishment, not a plan.',
            [[9, '...d5 is the correct defence to Ng5 — it blocks Bc4 and gains tempo.'],
             [11, '...Nxd5? is the mistake: Nxf7! sacrifices on the weakest square.'],
             [13, 'Qf3+ with Nc3 coming — the exposed king cannot survive the attack.']],
            'Recognise f7 tactics for both sides; do not build your repertoire on hope chess.')
        ]),
      U('beg-scandi', 'Black · vs 1.e4', 'Scandinavian Defense', 'Scandinavian Defense', 'b', '1.e4',
        'Scandinavian Defense: Classical Variation',
        'Challenge e4 on move one. The queen comes out early but retreats to a safe square, and you get a solid Caro-Kann-like structure with the bishop outside the chain — very little theory to learn.',
        ['...Qa5 queen stays active, pinning Nc3 against the king after ...Bb4', '...c6/...Bf5/...e6: bishop out before the chain closes', 'Castle queenside or kingside depending on White\'s setup'],
        ['...c5 — strike the d4 centre', '...e5 — the freeing break in the endgame', '...g5/...h5 if White castles long and you castle short'],
        ['Queen wandering: ...Qa5 is safe, ...Qe5+?! walks into tempos', 'Forgetting ...c6 — d5 needs support before ...Bf5', 'Grabbing pawns with the queen while White develops'],
        [
          L('beg-scandi-main', 'Classical ...Qa5 main line', 'main', 'b', 'Scandinavian Defense: Classical Variation',
            'e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Qe2 Bb4 O-O-O Nbd7',
            'The model Scandinavian: queen on a5, bishop on f5 outside the chain, ...e6, ...Bb4 pin. Opposite-side castling means pawn storms — yours is faster with ...b5-b4.',
            [[6, '...Qa5 — the queen attacks nothing yet but cannot be chased profitably.'],
             [10, '...c6 supports d5 and opens the queen\'s retreat diagonal.'],
             [12, '...Bf5 before ...e6: the bishop must escape the pawn chain first.'],
             [18, 'Castled opposite: push ...b5-b4 against White\'s king while yours is safe.']],
            'Queen to a5, bishop to f5, pin with ...Bb4 — same setup every game.'),
          L('beg-scandi-modern', 'Modern ...Nf6 (no early queen)', 'sideline', 'b', 'Scandinavian Defense: Modern Variation, Gipslis Variation',
            'e4 d5 exd5 Nf6 d4 Nxd5 Nf3 Bg4 Be2 e6 O-O Nc6 c4 Nb6 Nc3 Be7',
            'If you dislike early queen moves, recapture with the knight. You concede a tempo but get a normal developing position with ...Bg4 pressure.',
            [[6, '...Nxd5 centralises; c4 will chase the knight, so know the Nb6 retreat.'],
             [10, '...Bg4 pins Nf3 — the defender of d4.'],
             [16, 'Solid structure. Break with ...c5 or ...e5 once castled.']],
            'A queen-free Scandinavian for players who prefer quiet development.'),
          L('beg-scandi-trap', 'Trap to avoid: queen hunted', 'trap', 'b', 'Scandinavian Defense: Main Line',
            'e4 d5 exd5 Qxd5 Nc3 Qa5 Bc4 Nf6 Nf3 c6 d4 Bf5 Bd2 e6 Nd5 Qd8 Nxf6+ gxf6',
            'Nd5! attacks c7 and f6 at once. If you grab material or ignore it, your structure shatters. The lesson: in the Scandinavian, watch Nd5 and Nb5 jumps before developing on autopilot.',
            [[13, 'Nd5! — forking ideas on c7/f6. The queen must retreat and ...gxf6 wrecks the kingside.'],
             [15, '...Qd8 is forced; White keeps the initiative. Prevention: ...e6 and ...Nbd7 covering d5 sooner.']],
            'Scan for Nd5/Nb5 knight jumps before every developing move.')
        ]),
      U('beg-slav', 'Black · vs 1.d4', 'Slav Defense', 'Slav Defense', 'b', '1.d4',
        'Slav Defense: Two Knights Attack',
        'The beginner-friendly answer to 1.d4: ...c6 supports d5 without locking in the light-squared bishop (the QGD problem). Solid structure, clear plans, few traps to fall into.',
        ['...c6 + ...d5: centre supported, bishop free to reach f5/g4', 'Take on c4 only when you can hold it with ...b5 or develop with tempo', '...e6 later, castle, break with ...c5 or ...e5'],
        ['...c5 — challenge d4 once developed', '...e5 — freeing break in Exchange structures', '...b5-b4 queenside expansion after ...dxc4'],
        ['...Bf5 into Qb3 hitting b7 and d5 at once — play ...Qb6 or delay Bf5', 'Taking c4 and clinging to the pawn while White develops', 'Passive ...e6 before the bishop escapes (that is a worse QGD)'],
        [
          L('beg-slav-main', 'Main line: take on c4', 'main', 'b', 'Slav Defense: Two Knights Attack',
            'd4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2 Nbd7',
            'Take the pawn when White must spend a tempo (a4) stopping ...b5. Bishop to f5, pin with ...Bb4, castle — a complete, healthy position.',
            [[8, '...dxc4 now, because a4 is forced to stop ...b5 holding the pawn.'],
             [10, '...Bf5 — bishop outside the chain, the Slav\'s whole selling point.'],
             [18, 'Developed and castled. Break with ...c5 or ...e5 next.']],
            'Take c4 only with the ...b5 idea or a developing tempo attached.'),
          L('beg-slav-exchange', 'Exchange Slav (drawish, solid)', 'sideline', 'b', 'Slav Defense: Exchange Variation',
            'd4 d5 c4 c6 Nf3 Nf6 cxd5 cxd5 Nc3 Nc6 Bf4 Bf5 e3 e6 Bd3 Bd6',
            'Symmetrical and safe. Mirror White\'s development, trade the good bishops, and play for the ...e5 break or a better endgame. Hard to lose, hard to win — fine at this level.',
            [[9, 'Symmetry is not passivity: Bf4/Bf5 bishops contest the same diagonal.'],
             [15, '...Bd6 offers the trade; after Bxd6 Qxd6 the position is equal and simple.']],
            'Accept symmetry, finish development, break with ...e5 later.'),
          L('beg-slav-trap', 'Trap: Qb3 double attack', 'trap', 'b', 'Slav Defense: Quiet Variation',
            'd4 d5 c4 c6 Nf3 Nf6 Nc3 e6 Bg5 Nbd7 e3 Qa5 Qb3',
            'Qb3 hits b7 and d5 together — the classic Slav/QGD tactic. If your bishop already left for f5, b7 is naked. Defend with ...Qb6, ...Rb8, or keep the bishop home until Qb3 is covered.',
            [[11, '...Qa5 pins Nc3 but leaves b7 weak.'],
             [13, 'Qb3! double attack. Lesson: before ...Bf5, ask what defends b7.']],
            'Before developing the bishop, check the b7/d5 double attack.')
        ])
    ]
  },
  {
    id: 'improving', title: 'Improving club player', band: 'Improving · 1000–1400',
    min: 1000, max: 1400, style: 'Open centres, pawn breaks, first real structures',
    tagline: 'Scotch + Queen\'s Gambit with White; Caro-Kann + QGD with Black.',
    why: 'At 1000–1400 you win by understanding pawn structures and breaks, not move orders. These openings teach the isolated pawn, the minority attack, and the ...c5/...e5 counterbreaks you will meet for the rest of your chess life.',
    units: [
      U('imp-scotch', 'White · vs 1...e5', 'Scotch Game', 'Scotch Game', 'w', '1...e5',
        'Scotch Game: Classical Variation',
        'Open the centre on move 3 and play with space and piece activity. Avoids Ruy Lopez theory while teaching central breaks and knight outposts.',
        ['Nxd4 knight centralised; Be3/Qd2/O-O-O setups attack fast', 'e5 break gains space vs ...Nf6 lines (Mieses)', 'Queenside castling pawn storms when Black castles short'],
        ['e5 — space-gaining kick vs ...Nf6', 'f4 — kingside expansion after O-O-O', 'Nb5/Nxc6 structural damage'],
        ['Trading into passive endgames when up in development', 'Qh4 check panic — Nb5/Nc3 blocks with tempo', 'Forgetting ...Bb4+ pins after Nxd4'],
        [
          L('imp-scotch-classical', 'Classical ...Bc5', 'main', 'w', 'Scotch Game: Classical Variation',
            'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Bc4 O-O O-O d6',
            'Be3 blocks the bishop and prepares Qd2/O-O-O or Bc4 pressure. Black\'s queen on f6 is exposed to Nb5 ideas.',
            [[9, 'Be3 — challenge the bishop and shield f2.'],
             [11, 'c3 blunts ...Qf6 pressure and prepares b4 expansion.'],
             [15, 'Castled, central knight, bishop pair potential. Plan: Qd2, Rad1, f4.']],
            'Central knight + Be3 shield + castle; then expand.'),
          L('imp-scotch-mieses', 'Mieses ...Nf6: the e5 break', 'sideline', 'w', 'Scotch Game: Mieses Variation',
            'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6',
            'Trade on c6, kick with e5, and Black\'s pawns are doubled while your queen pins the e-pawn shield. Space plus structure.',
            [[9, 'Nxc6 bxc6 — damage the structure before e5, so the pawn cannot recapture.'],
             [11, 'e5! gains space and attacks Nf6 with tempo.'],
             [15, 'c4 hits Nd5; ...Ba6 pins are the counterplay to watch.']],
            'Damage structure first, then gain space with tempo.'),
          L('imp-scotch-trap', 'Trap: ...Qh4 check', 'trap', 'w', 'Scotch Game: Steinitz Variation',
            'e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Qh4 Nc3 Bb4 Nb5 Qxe4+ Be2 Kd8 O-O',
            '...Qh4 grabs e4 but the queen is exposed: Ndb5 threatens Nxc7+, Be2 blocks, O-O and Black\'s king is stuck in the centre. Material is not everything — development is.',
            [[9, 'Nc3 develops and threatens Nb5 forks instead of defending e4 passively.'],
             [11, 'Ndb5! — Nxc7+ is coming; the queen must keep running.'],
             [15, 'Castled with a lead in development; Black\'s king on d8 is the target.']],
            'Meet queen pawn-grabs with development and fork threats.')
        ]),
      U('imp-qg', 'White · vs 1...d5', 'Queen\'s Gambit', 'Queen\'s Gambit Declined', 'w', '1...d5',
        'Queen\'s Gambit Accepted: Classical Defense',
        'Offer the c-pawn to deflect Black\'s centre pawn and build with e4 or minority attack. The most instructive White opening at club level.',
        ['Bg5 pin + e3 + Rc1: pressure on d5/c6', 'Exchange variation: minority attack b4-b5 creates a weak c6 pawn', 'If ...dxc4, regain with Bxc4 and a development lead'],
        ['cxd5 then b4-b5 (minority attack)', 'e4 — central break after Rc1/Qc2', 'Ne5 outpost supported by f4'],
        ['Clinging to the gambit pawn as Black is fine — as White, do not fear ...dxc4', 'Bg5 before Nf3 walks into ...dxc4 tempo ideas', 'Passive Bd3 blocking your own c-file pressure'],
        [
          L('imp-qg-orthodox', 'QGD Orthodox main line', 'main', 'w', 'Queen\'s Gambit Declined: Normal Defense',
            'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7 Nxd5 exd5 Rc1',
            'The classical structure: pin, develop, exchange on d5, rook to c1. Black\'s d5 pawn and c-file are the long-term targets.',
            [[9, 'Bg5 pins Nf6 to the queen — ...h6 will weaken the kingside.'],
             [15, 'cxd5 clarifies: Black recaptures toward the centre, c-file opens for Rc1.'],
             [19, 'Rc1 + Qb3 pressure. Next: Ne5 or b4-b5 minority attack.']],
            'Pin, exchange on d5, occupy the c-file.'),
          L('imp-qg-accepted', 'Queen\'s Gambit Accepted', 'sideline', 'w', 'Queen\'s Gambit Accepted: Classical Defense',
            'd4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3 Bb7',
            'Black takes the pawn and must return it or defend. You get the centre (e4 coming), lead in development, and Bb3 eyeing f7.',
            [[7, 'e3 first — regain c4 with the bishop, not the queen.'],
             [11, 'O-O before e4: king safe, then the centre rolls.'],
             [15, 'Bb3 + Qe2 battery. Plan: e4, Rd1, pressure on c5/d5 squares.']],
            'Regain the pawn with development and build the big centre.'),
          L('imp-qg-minority', 'Trap/plan: minority attack', 'trap', 'w', 'Queen\'s Gambit Declined: Exchange Variation',
            'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qf3 Bg6 Bxf6 Qxf6 Qxf6 gxf6',
            'Exchange structure lesson: trade into the Carlsbad pawn formation, then b4-b5 breaks open c6. Even the queen trade leaves Black with doubled f-pawns and a weak c-pawn — endgames win themselves.',
            [[9, 'cxd5 exd5 — Carlsbad structure: your plan is b4-b5, Black\'s is ...Ne4/...f5.'],
             [15, 'Qf3! forces the bishop trade and queen trade on your terms.'],
             [17, 'Doubled f-pawns + weak c6: rook to c1, b4-b5, win the endgame.']],
            'Know the Carlsbad plan: minority attack b4-b5 against c6.')
        ]),
      U('imp-caro', 'Black · vs 1.e4', 'Caro-Kann Defense', 'Caro-Kann Defense', 'b', '1.e4',
        'Caro-Kann Defense: Advance, Short Variation',
        'The solid club defence: ...c6/...d5 with the bishop escaping to f5 before ...e6. Better endgames, clear breaks, and White must prove something.',
        ['Bishop to f5/g6/h7 outside the chain — the Caro-Kann trademark', '...e6, ...Nf6/...Ne7, ...c5 counterbreak', 'Trade into endgames where your structure is healthier'],
        ['...c5 — the main counterbreak', '...f6 — challenge an Advance e5 pawn', '...b5-b4 queenside space in Advance lines'],
        ['...e6 before Bf5 (French bishop problem)', 'Advance variation: letting e5 cramp you without ...c5/...f6', 'Panov: isolated d5 pawn needs piece activity, not passivity'],
        [
          L('imp-caro-classical', 'Classical ...Bf5', 'main', 'b', 'Caro-Kann Defense: Advance, Short Variation',
            'e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6',
            'The main line for a century: bishop out, h4-h5 gains space but the bishop retreats to h7 and trades on d3. Your endgame structure is better.',
            [[8, '...Bf5 before ...e6 — the move order is the opening.'],
             [12, '...h6 gives the bishop the h7 retreat before h5 traps it.'],
             [18, 'Trade bishops on d3: White\'s attacking piece gone, your structure superior.']],
            'Bishop out first, trade it on d3, win the endgame structure battle.'),
          L('imp-caro-advance', 'Advance variation (Short system)', 'sideline', 'b', 'Caro-Kann Defense: Advance, Short Variation',
            'e4 c6 d4 d5 e5 Bf5 c3 e6 Be2 Ne7 Nf3 Nd7 O-O Bg6',
            'White grabs space with e5. Stay calm: bishop out, ...e6, ...Ne7-g6 or ...c5 break. The e5 pawn is a target, not a wall.',
            [[6, '...Bf5 immediately — in the Advance the bishop must escape before ...e6.'],
             [12, '...Ne7 heads to g6/f5 to pressure e5/d4. Break with ...c5 next.']],
            'Against e5: bishop out, knight to g6, break with ...c5.'),
          L('imp-caro-panov', 'Trap/structure: Panov isolated pawn', 'trap', 'b', 'Caro-Kann Defense: Panov Attack, Modern Defense',
            'e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2 Nc6',
            'Panov gives you an isolated d5 pawn. It is weak in endgames but strong with pieces on: ...Bb4 pin, ...Nc6, activity first. Trade pieces and you suffer; keep pieces and you attack.',
            [[11, '...Bb4 pins Nc3, the defender of e4/d5 squares.'],
             [13, 'cxd5 Nxd5 — isolated pawn accepted; activity is the compensation.'],
             [15, '...Nc6 adds pressure. Plan: ...O-O, ...Qa5 or ...Re8, never passive defence.']],
            'Isolated pawn = piece activity or death. Keep pieces on.')
        ]),
      U('imp-qgd', 'Black · vs 1.d4', 'Queen\'s Gambit Declined', 'Queen\'s Gambit Declined', 'b', '1.d4',
        'Queen\'s Gambit Declined: Normal Defense',
        'The classical answer to 1.d4 and the other side of your White Queen\'s Gambit — learn one structure from both colours and your understanding doubles.',
        ['...e6/...Nf6/...Be7/...O-O: complete development, then break', 'Freeing breaks ...c5 and ...e5 solve the cramped bishop', 'Exchange on c4 at the right moment to gain queenside space'],
        ['...c5 — challenge d4', '...e5 — central break after ...Re8/...Nbd7', '...dxc4 then ...b5 expansion'],
        ['Passive defence of d5 forever — break or suffocate', '...b6 weakening c6 before development finishes', 'Minority attack: letting b4-b5 land without ...a5/...b5 counter'],
        [
          L('imp-qgd-orthodox', 'Orthodox main line', 'main', 'b', 'Queen\'s Gambit Declined: Normal Defense',
            'd4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7',
            'Mirror of your White lesson: develop, castle, exchange on d5, then ...Bb7/...c5. The light-squared bishop problem is solved by the ...e5/...c5 breaks.',
            [[8, '...Be7 breaks the Bg5 pin — develop before counterattacking.'],
             [12, '...h6 asks the bishop; Bh4 keeps the pin but weakens nothing yet.'],
             [17, 'Structure clarified. Plan: ...Bb7, ...Rc8, ...c5 break.']],
            'Develop fully, then break with ...c5/...e5 — in that order.'),
          L('imp-qgd-exchange', 'Exchange: stop the minority attack', 'sideline', 'b', 'Queen\'s Gambit Declined: Exchange Variation',
            'd4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 c6 e3 Bf5 Qb3 Qb6 Qxb6 axb6',
            'Carlsbad from Black\'s side: ...Bf5 active bishop, ...Qb6 answering Qb3, and ...a5/...b5 ready against b4. Know White\'s plan and you can neutralise it.',
            [[11, '...Bf5 — in the Exchange the bishop escapes because e6 pawn moved.'],
             [13, '...Qb6! meets Qb3; queen trade leaves your structure intact.'],
             [15, '...axb6 opens the a-file for your rook. Next: ...a5 stopping b4-b5.']],
            'Answer Qb3 with ...Qb6 and prepare ...a5 vs the minority attack.'),
          L('imp-qgd-trap', 'Trap: Elephant Trap', 'trap', 'b', 'Queen\'s Gambit Declined: Normal Defense',
            'd4 d5 c4 e6 Nc3 Nf6 Bg5 Nbd7 cxd5 exd5 Nxd5 Nxd5 Bxd8 Bb4+ Qd2 Bxd2+ Kxd2 Kxd8',
            'The Elephant Trap: Nxd5 looks like it wins a pawn because Bg5 pins Nf6 — but ...Bb4+ breaks the pin with check and Black wins a piece. Every QGD player must know this pattern.',
            [[11, 'Nxd5? — the pin is an illusion; ...Bb4+ is check, so the pin breaks.'],
             [13, 'Bxd8 Bb4+ Qd2 Bxd2+ — Black emerges a piece up.'],
             [17, 'Lesson for both sides: a pin is only real if the pinned piece cannot move with check.']],
            'Pins that can be broken with check are not pins.')
        ])
    ]
  }
  ,{
    id: 'intermediate', title: 'Intermediate repertoire', band: 'Intermediate · 1400–1800',
    min: 1400, max: 1800, style: 'Main lines, structures, opposite-wing play',
    tagline: 'Ruy Lopez + Catalan with White; Najdorf + King\'s Indian with Black.',
    why: 'Now opponents punish one-move plans. These are the main-line openings of master chess: long-term pressure (Ruy/Catalan) and dynamic counterplay (Najdorf/KID). You learn to play both sides of pawn-structure battles.',
    units: [
      U('int-ruy', 'White · vs 1...e5', 'Ruy Lopez', 'Ruy Lopez', 'w', '1...e5',
        'Ruy Lopez: Morphy Defense',
        'The Spanish torture: Bb5 pressures e5 indirectly, c3/d4 builds the centre, and Black must defend precisely for 30 moves. The best positional school in chess.',
        ['Ba4-b3 retreat keeps the bishop; c3 + d4 centre', 'Nbd2-f1-g3/e3 knight reroute', 'a4 vs ...b5 queenside; d5 break timing'],
        ['d4 — central break c3 prepares', 'a4 — undermine ...b5', 'd5 — close the centre and attack kingside'],
        ['d4 before c3/Re1 walks into ...exd4 tactics', 'Bxc6 giving up the bishop pair without structural gain', 'Ignoring ...d5 Marshall-style counterbreaks'],
        [
          L('int-ruy-closed', 'Closed Morphy main line', 'main', 'w', 'Ruy Lopez: Morphy Defense',
            'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Nb8 d4 Nbd7',
            'The Breyer manoeuvre (...Nb8-d7) from Black\'s side; your job: c3/d4 centre, Nbd2-f1-g3, a4 or d5 when ready. Slow pressure, no weaknesses.',
            [[9, 'Re1 defends e4 indirectly — ...Nxe4 loses to d4 tactics.'],
             [15, 'h3 stops ...Bg4 pins before d4 opens lines.'],
             [19, 'Centre built. Plans: Nbd2-f1-g3, a4, or d5 closing for kingside play.']],
            'Build the c3/d4 centre behind Re1; reroute the knight; squeeze.'),
          L('int-ruy-berlin', 'Berlin Defence endgame', 'sideline', 'w', 'Ruy Lopez: Berlin Defense',
            'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
            'The Berlin Wall: queens off, Black\'s king in the centre but structure solid. Your edge is the kingside pawn majority — play for the endgame, not mate.',
            [[9, 'd4! — the point: ...exd4 Re1 pins, so Black must retreat Nd6.'],
             [13, 'dxe5 opens the d-file; queen trade is forced.'],
             [15, 'Berlin endgame: kingside majority 4v3 is your winning plan; Black has the bishop pair.']],
            'Trade queens willingly; the pawn majority is the asset.'),
          L('int-ruy-marshall', 'Trap: Marshall Attack awareness', 'trap', 'w', 'Ruy Lopez: Morphy Defense',
            'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O c3 d5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6',
            '...d5! sacrifices a pawn for a kingside attack (Marshall). Either know the defence (d4, Re1-e4 blocks) or sidestep with h3/a4 anti-Marshall systems. Never grab and hope.',
            [[15, '...d5 — the Marshall pawn sacrifice. Your king becomes the target.'],
             [19, 'Rxe5 c6 threatens ...Bd6/...Qh4 battery. Defence: d4, Be3, Re4 block.']],
            'Respect ...d5 breaks; prepare anti-Marshall move orders.')
        ]),
      U('int-anti', 'White · vs Sicilian/French/Caro', 'Anti-system toolkit', 'Sicilian Defense', 'w', '1...c5 / 1...e6 / 1...c6',
        'Sicilian Defense: Alapin Variation, Stoltz Attack',
        'Playing 1.e4 means answering three defences. Alapin vs Sicilian, Advance vs French, Short vs Caro — three space-gaining systems with one theme: build a big centre and make Black break it.',
        ['Alapin c3: d4 centre without Open Sicilian theory', 'French Advance: e5 space, a3/b4 queenside, kingside attack', 'Caro Short: e5 + c3 + Be2, Nf3, O-O, then f4/c4'],
        ['d4 (Alapin) / f4 (French/Caro) space breaks', 'c4 undermining ...d5 chains', 'h4-h5 vs fianchettoed Caro bishops'],
        ['Alapin: letting ...d5 equalise for free — meet with exd5 and c4', 'French: e5 without c3 support collapses to ...c5/...Qb6', 'Caro: e5 before developing lets ...Bf5 + ...c5 hit d4'],
        [
          L('int-anti-alapin', 'Alapin vs Sicilian', 'main', 'w', 'Sicilian Defense: Alapin Variation, Stoltz Attack',
            'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb3',
            'c3 prepares d4; e5 kicks the knight to d5 where c4/Bc4 hit it. You get a French-like centre without Najdorf theory.',
            [[5, 'e5! — gain space with tempo on Nf6.'],
             [11, 'cxd4 recaptures toward the centre; isolated-pawn structures favour your activity.'],
             [15, 'Bb3 eyes f7. Plan: O-O, Nc3, Qe2, d5 break.']],
            'c3 + e5 + d4: big centre, no Open Sicilian memorisation.'),
          L('int-anti-french', 'French Advance', 'sideline', 'w', 'French Defense: Advance Variation',
            'e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 Nh6 b4 cxd4 cxd4 Nf5',
            'Space with e5, support with c3, expand queenside with a3/b4 while Black\'s bishop suffocates on c8. The ...Qb6 pressure on d4/b2 is the counterplay to neutralise.',
            [[9, 'c3 supports d4 against ...cxd4 and ...Qb6 pressure.'],
             [13, 'a3/b4 — queenside expansion while Black is cramped.'],
             [15, '...Nf5 hits d4; Bd3 trades it and the e5 wedge remains.']],
            'Wedge on e5, support d4, expand where Black is weak.'),
          L('int-anti-caro', 'Caro-Kann Short system', 'trap', 'w', 'Caro-Kann Defense: Advance, Short Variation',
            'e4 c6 d4 d5 e5 Bf5 c3 e6 Be2 Ne7 Nf3 Nd7 O-O Bg6',
            'The Short system: e5 space, c3 support, Be2/Nf3/O-O, then c4 or f4 breaks. Black\'s bishop on g6 is solid but passive; your space is permanent.',
            [[9, 'Be2 prepares g4-h4 harassment of Bf5 or quiet development.'],
             [13, 'Castled with space. Breaks: c4 hitting d5, or f4-f5 kingside.']],
            'Space + solid development; break with c4/f4 when ready.')
        ]),
      U('int-najdorf', 'Black · vs 1.e4', 'Sicilian Najdorf', 'Sicilian Defense', 'b', '1.e4',
        'Sicilian Defense: Najdorf Variation',
        'The most dynamic defence in chess: ...a6 prepares ...b5, controls b5/g5 squares, and Black fights for the full point with ...e5/...d5 breaks. Theory-heavy but structure-driven.',
        ['...a6 + ...e5 or ...e6: choose your structure per White setup', 'Queenside counterplay ...b5-b4, ...Rc8, exchange sacrifice on c3', 'Central breaks ...d5 (the Najdorf dream) and ...e5'],
        ['...d5 — the freeing break everything prepares', '...b5-b4 — queenside expansion vs O-O-O', '...e5 — seize the centre vs English Attack setups'],
        ['Playing ...e5 allowing Nd5 outpost forever — prepare ...Be6/...Nbd7', 'Poisoned Pawn grabs without knowing the defence', 'Castling into the English Attack pawn storm without ...h5/...b4 counter'],
        [
          L('int-najdorf-english', 'Vs English Attack (Be3/f3)', 'main', 'b', 'Sicilian Defense: Najdorf Variation',
            'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7',
            'Opposite castling race: White storms with g4/h4, you counter with ...b5-b4 and ...Rc8. Speed on your wing decides.',
            [[12, '...e5! — seize the centre and kick Nd4 before f3/Qd2 setup completes.'],
             [18, 'Castled into the storm deliberately: your ...b5-b4 counter is faster.'],
             [19, '...Nbd7 heads to b6/c5. Next: ...Rc8, ...b4, ...Qa5.']],
            'Race on opposite wings; ...e5 and ...b4 are your engines.'),
          L('int-najdorf-bg5', 'Vs Bg5: Poisoned Pawn awareness', 'sideline', 'b', 'Sicilian Defense: Najdorf Variation',
            'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Qb6 Qd2 Qxb2 Rb1 Qa3',
            'The Poisoned Pawn: ...Qxb2 wins a pawn and a rook hunt. Playable only if you know the defence cold — otherwise ...Be7 and solid development.',
            [[13, '...Qb6 attacks b2 and d4 together — the Najdorf counterpunch.'],
             [15, '...Qxb2: material vs development. Rb1/Qa3 is the known escape route.']],
            'Know the Poisoned Pawn defence or decline it with ...Be7.'),
          L('int-najdorf-alapin', 'Trap: Alapin response', 'trap', 'b', 'Sicilian Defense: Alapin Variation, Stoltz Attack',
            'e4 c5 c3 Nf6 e5 Nd5 d4 cxd4 Nf3 Nc6 cxd4 d6 Bc4 Nb6 Bb3 dxe5',
            'White avoids your Najdorf with c3. Answer ...Nf6/e5 chase, ...d6 undermining the centre, and ...dxe5 opening lines against the isolated pawn.',
            [[9, 'cxd4 leaves White an isolated d-pawn — blockade and trade pieces.'],
             [15, '...dxe5! breaks the wedge; d4 pawn becomes the weakness.']],
            'Anti-Sicilians are half your games — have the Alapin answer ready.')
        ]),
      U('int-kid', 'Black · vs 1.d4', 'King\'s Indian Defense', 'King\'s Indian Defense', 'b', '1.d4',
        'King\'s Indian Defense: Normal Variation',
        'Let White build a centre, then blow it up with ...e5/...c5 and attack the king with ...f5-f4. The dynamic counterpart to your Najdorf — same philosophy, other first move.',
        ['...g6/...Bg7/...d6/...O-O setup vs everything', '...e5 break, ...Nc6-a5 or ...Nbd7-f8-g6 reroutes', 'Kingside pawn storm ...f5-f4-g5 vs White queenside c5'],
        ['...e5 — the central counterstrike', '...f5-f4 — kingside attack engine', '...c5 — Benoni-style queenside counter'],
        ['...e5 allowing d5 + c5 queenside squeeze without counterplay', 'Trading dark-squared bishop — it is your best piece', 'Slow ...a5/...Ra6 plans while White mates on the kingside'],
        [
          L('int-kid-classical', 'Classical main line', 'main', 'b', 'King\'s Indian Defense: Normal Variation',
            'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5',
            'The KID race in one line: White closes with d5 and expands queenside; you reroute Ne7/Nd7 and storm with ...f5-f4. Both sides attack — calculate.',
            [[12, '...e5! — challenge the centre before White consolidates.'],
             [14, 'd5 closes; knight reroutes Ne7 then ...Nd7-f6 or ...f5 break.'],
             [19, '...f5 — the attack begins. ...f4, ...g5, ...Rf6-h6 next.']],
            '...e5, reroute knights, storm with ...f5-f4.'),
          L('int-kid-samisch', 'Sämisch (f3) response', 'sideline', 'b', 'King\'s Indian Defense: Normal Variation',
            'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Qd2 exd5 cxd5 a6',
            'White builds the big f3 centre. Counter with ...c5 Benoni structure and ...e6 undermining d5 — do not let the centre roll over you.',
            [[11, '...c5! — Benoni counterplay against the f3 centre.'],
             [13, '...e6 attacks d5; after exd5 the e-file and diagonals open.'],
             [17, '...a6 prepares ...b5 queenside expansion.']],
            'Vs f3 centre: ...c5 + ...e6 counterbreaks, Benoni structures.'),
          L('int-kid-fianchetto', 'Trap: Fianchetto system', 'trap', 'b', 'King\'s Indian Defense: Fianchetto Variation',
            'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O c6 Nc3 Qa5 e4 e5',
            'White fianchettoes to neutralise your bishop. Answer ...c6/...Qa5 pressure and ...e5 break; the long diagonal battle decides.',
            [[12, '...c6 prepares ...d5 break against the fianchetto centre.'],
             [14, '...Qa5 pins Nc3 and eyes e1/a2 diagonals.'],
             [16, '...e5! opens the centre while White\'s bishop is committed to g2.']],
            'Vs fianchetto: ...c6, ...Qa5, ...e5 — fight for the centre.')
        ]),
      U('int-catalan', 'White · vs 1...Nf6/d5', 'Catalan Opening', 'Catalan Opening', 'w', '1...Nf6 / 1...d5',
        'Catalan Opening: Closed',
        'd4/c4 centre plus Bg2 long-diagonal squeeze. If Black takes c4 you regain it with pressure; if not, you squeeze forever. Positional pressure with tactical teeth.',
        ['Bg2 diagonal vs b7/d5; Qa4+ regains c4 with tempo', 'Rc1, Qc2, Nbd2: pressure before breaks', 'Endgame edge: bishop + queenside majority'],
        ['cxd5 opening the diagonal', 'e4 — central break after Rc1', 'b3/Bb2 double fianchetto squeeze'],
        ['Regaining c4 with the queen into ...b5 tempo traps', 'Letting ...c5 equalise without dxc5 ideas', 'Passive play when Black holds c4 — Qa4+/Ne5 activity required'],
        [
          L('int-catalan-closed', 'Closed Catalan', 'main', 'w', 'Catalan Opening: Closed',
            'd4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O Nbd7 Qc2 c6 Nbd2 b6 b3 Bb7 Bb2',
            'The squeeze: Bg2 + Bb2 bishops, Qc2/Rc1 pressure, e4 or cxd5 break when Black is tied down.',
            [[11, 'Qc2 eyes h7 and supports e4/cxd5 breaks.'],
             [17, 'b3/Bb2 — second bishop joins the long-diagonal battle.'],
             [17, 'Plans: Rac1, e4 break, or cxd5 opening lines for Bg2.']],
            'Two bishops, c-file pressure, break when Black is passive.'),
          L('int-catalan-open', 'Open Catalan (...dxc4)', 'sideline', 'w', 'Catalan Opening: Open Defense, Classical Line',
            'd4 Nf6 c4 e6 Nf3 d5 g3 Be7 Bg2 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7',
            'Black takes c4; regain with Qc2/Qxc4 while Black spends tempos on ...a6/...b5. Your development lead and Bg2 diagonal are the compensation.',
            [[13, 'Qc2 threatens Qxc4 and eyes h7; ...a6 is forced defence.'],
             [15, 'Qxc4 regained; ...b5 gains space but weakens c6/a6.'],
             [17, 'Qc2 retreats with pressure. Plan: Rd1, Nc3, e4 break.']],
            'Regain c4 with tempo; development lead is the point.'),
          L('int-catalan-trap', 'Trap: ...c5 break timing', 'trap', 'w', 'Catalan Opening: Tarrasch Defense',
            'd4 Nf6 c4 e6 g3 d5 Bg2 c5 Nf3 Nc6 cxd5 Nxd5 O-O cxd4 Nxd4 Nxd4 Qxd4',
            'Early ...c5 challenges your centre. cxd5 + O-O + Nxd4 trades into a position where Bg2 and development outweigh Black\'s activity.',
            [[11, 'cxd5 opens Bg2 diagonal before Black consolidates.'],
             [15, 'Nxd4 trades the strong knight; Qxd4 centralises with tempo.']],
            'Meet early ...c5 by opening the diagonal, not defending passively.')
        ])
    ]
  },
  {
    id: 'advanced', title: 'Advanced repertoire', band: 'Advanced · 1800+',
    min: 1800, max: 9999, style: 'Deep main lines, transpositions, endgame edges',
    tagline: 'English + Ruy with White; Najdorf, Nimzo/QID and Grünfeld with Black.',
    why: 'At 1800+ opponents know your openings too. These courses go deeper: transpositional English, Berlin/Chigorin Ruy structures, and three Black systems you can rotate so preparation against you is hard.',
    units: [
      U('adv-english', 'White · flexible', 'English Opening', 'English Opening', 'w', 'almost anything',
        'English Opening: Anglo-Indian Defense',
        'c4 controls d5 without committing the centre. Transpose into Catalan, reversed Sicilian, or KID structures on your terms — the advanced player\'s flexibility weapon.',
        ['g3/Bg2 fianchetto + Nc3/Nf3 development', 'd4 break timing is the whole opening', 'Reversed Sicilian structures with an extra tempo'],
        ['d4 — central break when ...d5 is weak', 'b4-b5 queenside expansion (Botvinnik system)', 'e3/d4 vs ...e5 reversed Sicilian'],
        ['Transposing into worse KID structures by autopilot d4', 'Botvinnik e4/g3 setup allowing ...d5 free', 'Ignoring ...d5 breaks in Anglo-Indian lines'],
        [
          L('adv-english-symmetrical', 'Symmetrical English', 'main', 'w', 'English Opening: Anglo-Indian Defense',
            'c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d4 cxd4 Nxd4 Nxd4 Qxd4 d6',
            'Symmetry with White to move: d4 break first, queen centralised, Rb1/b4 expansion next. Small edge, long squeeze.',
            [[13, 'd4! — break symmetry on your terms, extra tempo in hand.'],
             [17, 'Qxd4 central queen; plan Rb1, b4-b5, Bg5 pressure.']],
            'Break symmetry first with d4; squeeze the queenside.'),
          L('adv-english-reversed', 'Reversed Sicilian (...e5)', 'sideline', 'w', 'English Opening: Anglo-Indian Defense',
            'c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7 d3 O-O',
            'A Sicilian with colours reversed and a tempo up. Play it like Black\'s best Sicilian structures: ...d5 break becomes your d4 break.',
            [[9, 'cxd5 opens the c-file and Bg2 diagonal.'],
             [15, 'd3 solid; plan a3/b4, Be3, Rc1 — reversed Najdorf ideas.']],
            'Reversed Sicilian structures with an extra tempo.'),
          L('adv-english-anglo', 'Trap: Anglo-Grünfeld', 'trap', 'w', 'English Opening: Anglo-Grünfeld Defense, Korchnoi Variation',
            'c4 Nf6 Nc3 d5 cxd5 Nxd5 g3 g6 Bg2 Nxc3 bxc3 Bg7 Rb1 O-O c4',
            '...d5 strikes early. Trade on c3, Rb1 hits b7, c4 gains centre. The doubled c-pawns are strength here — they control d4/b4.',
            [[11, 'bxc3 — doubled pawns control central squares and open the b-file.'],
             [13, 'Rb1 pressure on b7 before Black consolidates.'],
             [15, 'c4! central expansion; Bg2 diagonal opens.']],
            'Doubled pawns can be assets: open files and central control.')
        ]),
      U('adv-ruy', 'White · vs 1...e5', 'Ruy Lopez deep', 'Ruy Lopez', 'w', '1...e5',
        'Ruy Lopez: Morphy Defense',
        'Advanced Spanish: Berlin endgame technique, Chigorin manoeuvring, anti-Marshall preparation. Winning Ruy positions at this level is endgame and prophylaxis skill.',
        ['Berlin endgame: majority + king centralisation', 'Chigorin ...Na5/c5 structures: d5 break or queenside play', 'Anti-Marshall h3/a4 move orders'],
        ['d5 — close and attack', 'a4 — queenside undermining', 'Ne5 outpost with f4 support'],
        ['Berlin: rushing pawn breaks before king centralises', 'Chigorin: allowing ...c4 cramp without b3 counter', 'Marshall: unprepared pawn-grabbing'],
        [
          L('adv-ruy-berlin', 'Berlin endgame technique', 'main', 'w', 'Ruy Lopez: Berlin Defense',
            'e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8 Nc3 Ke8',
            'The endgame Magnus made famous: kingside majority, Black bishop pair. Technique: Nc3, Rd1, b3, Bb2, king to e2-f3, then f4-f5 break.',
            [[15, 'Queen trade done; your majority is the winning attempt.'],
             [17, 'Nc3 + Rd1 + b3/Bb2 setup before any pawn break.']],
            'Majority + central king + slow f4 break = Berlin technique.'),
          L('adv-ruy-chigorin', 'Closed Chigorin', 'sideline', 'w', 'Ruy Lopez: Morphy Defense',
            'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7',
            '...Na5/c5 challenges your centre. Bc2 keeps the bishop, d4 builds, Nbd2-f1-g3 reroute. Prophylaxis against ...c4 with b3.',
            [[17, '...Na5 attacks Bb3; Bc2 retreats keeping the diagonal.'],
             [19, 'd4 centre; watch ...c4 cramp — b3 is the antidote.']],
            'Manoeuvre patiently; b3 stops ...c4, d5 breaks when ready.'),
          L('adv-ruy-antimarshall', 'Trap: anti-Marshall order', 'trap', 'w', 'Ruy Lopez: Morphy Defense',
            'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 O-O a4 b4 c3 d6',
            'a4 before c3 prevents the Marshall ...d5 sacrifice (no ...b5 pawn shield tactics). Small move-order knowledge saves whole points.',
            [[13, 'a4! — anti-Marshall: ...b4 forced, ...d5 no longer works tactically.'],
             [17, 'c3/d4 centre proceeds without pawn-sacrifice counterplay.']],
            'Move-order prophylaxis: a4 denies the Marshall.')
        ]),
      U('adv-najdorf', 'Black · vs 1.e4', 'Najdorf deep', 'Sicilian Defense', 'b', '1.e4',
        'Sicilian Defense: Najdorf Variation',
        'Advanced Najdorf: Bg5 main line, English Attack races, Opocensky positional system. Three structures, one repertoire — rotate by opponent.',
        ['Bg5: ...e6/...Be7 solid vs Poisoned Pawn choice', 'English Attack: ...e5 + ...b4 race calculation', 'Opocensky Be2: ...e5/...Be7 positional squeeze defence'],
        ['...d5 dream break', '...b4 + exchange sacrifice ...Rxc3', '...e5 central seizure'],
        ['Bg5 line: ...h6 weakening without ...g5 follow-up', 'English Attack: slow queenside play loses the race', 'Opocensky: passive ...Be7 without ...b5/...Bb7 activity'],
        [
          L('adv-najdorf-bg5', 'Bg5 main line (...Be7)', 'main', 'b', 'Sicilian Defense: Najdorf Variation',
            'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7',
            'Decline the Poisoned Pawn with ...Be7: solid, ...Qc7, ...b5, ...Bb7, ...Rc8. White\'s Bg5 pin is temporary; your structure is permanent.',
            [[14, '...Be7 breaks the pin and prepares castling.'],
             [16, '...Qc7 eyes c-file and h2 diagonal.'],
             [17, '...Nbd7-b6/c5 next; break with ...b5 or ...d5.']],
            'Solid ...Be7 system; structure over pawn-grabbing.'),
          L('adv-najdorf-english', 'English Attack race', 'sideline', 'b', 'Sicilian Defense: Najdorf Variation',
            'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7 g4 b5',
            'The race: g4 storm vs ...b5-b4. Calculate exchange sacrifices on c3 and ...Qa5 ideas; one tempo decides.',
            [[19, 'g4 starts the storm; ...b5! counterattacks immediately.'],
             [19, 'Next ...b4 hitting Nc3, ...Rc8, ...Qa5 — every tempo counts.']],
            'Opposite-wing race: counterattack faster than White attacks.'),
          L('adv-najdorf-opocensky', 'Trap/system: Opocensky Be2', 'trap', 'b', 'Sicilian Defense: Najdorf Variation',
            'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6',
            'Positional White setup. Answer ...e5, ...Be7, ...Be6, ...b5, ...Nbd7-b6. No weaknesses to attack — play for ...d5 break.',
            [[12, '...e5 seizes centre vs quiet Be2 development.'],
             [17, '...Be6 eyes a2-g8 diagonal and c4 square. Plan ...b5/...Rc8/...d5.']],
            'Vs quiet setups: ...e5, activity, ...d5 break preparation.')
        ]),
      U('adv-nimzo', 'Black · vs 1.d4', 'Nimzo-Indian + Queen\'s Indian', 'Nimzo-Indian Defense', 'b', '1.d4',
        'Nimzo-Indian Defense: Rubinstein System',
        'The most respected defence to 1.d4: ...Bb4 pin, doubled-pawn structures, and QID transposition when White avoids Nc3. Positional mastery course.',
        ['...Bb4 pin + ...c5/...d5 structure play', 'Doubled c-pawns: blockade, ...b6/...Ba6 pressure', 'QID ...b6/...Bb7 when White plays Nf3 early'],
        ['...c5 — challenge d4', '...d5 — central break', '...e5 — Rubinstein freeing break'],
        ['Trading Bb4 for Nc3 without structural compensation', 'QID: allowing e4 centre free', 'Passive ...d6 structures without breaks'],
        [
          L('adv-nimzo-rubinstein', 'Rubinstein e3 system', 'main', 'b', 'Nimzo-Indian Defense: Rubinstein System',
            'd4 Nf6 c4 e6 Nc3 Bb4 e3 c5 Bd3 Nc6 Nf3 d5 O-O cxd4 exd4 dxc4 Bxc4 a6',
            'Isolated d4 pawn structure: blockade d5, pressure d4 with ...Qc7/...Rd8/...Bg4. Endgame favours you if activity dies.',
            [[10, '...c5 challenges d4 immediately.'],
             [13, 'cxd4 exd4 — isolated pawn created; blockade and pressure it.'],
             [17, '...a6 prepares ...b5 expansion. Plan: ...Qc7, ...Rd8, ...Bg4.']],
            'Create the isolated pawn, blockade it, win the endgame.'),
          L('adv-nimzo-classical', 'Classical Qc2', 'sideline', 'b', 'Nimzo-Indian Defense: Classical Variation',
            'd4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 Ne4 Qc2 d5',
            'White avoids doubled pawns with Qc2. Trade on c3 anyway, ...Ne4 tempo, ...d5 break. Bishop pair vs structure — dynamic equality.',
            [[11, '...Bxc3+ Qxc3 — queen recapture costs White time.'],
             [13, '...Ne4! tempo on the queen.'],
             [13, '...d5 break opens centre while White reorganises.']],
            'Trade bishop for knight with tempo; break with ...d5.'),
          L('adv-nimzo-qid', 'Trap/system: Queen\'s Indian', 'trap', 'b', 'Queen\'s Indian Defense: Classical Variation',
            'd4 Nf6 c4 e6 Nf3 b6 g3 Ba6 b3 Bb4+ Bd2 Be7 Bg2 c6 O-O d5',
            'White avoids Nc3, so ...b6 QID: Ba6 pressures c4, ...c6/...d5 centre. The e4 break must be prevented or met with ...dxc4 tactics.',
            [[9, '...Ba6! attacks c4 — the QID point.'],
             [11, '...Bb4+ tempo forces Bd2, blocking queenside development.'],
             [15, '...d5 centre established. Plan: ...Nbd7, ...Rc8, ...c5.']],
            'QID: Ba6 pressure on c4, ...d5 centre, prevent e4.')
        ]),
      U('adv-grunfeld', 'Black · vs 1.d4 (dynamic)', 'Grünfeld Defense', 'Grünfeld Defense', 'b', '1.d4',
        'Grünfeld Defense: Exchange Variation',
        'Concede the centre, then demolish it: ...d5, ...c5, Bg7 diagonal, exchange sacrifices. The dynamic alternative to Nimzo — rotate by opponent style.',
        ['Exchange centre is a target: ...c5, ...Nc6, ...Bg4, ...Qa5', 'Russian Qb3: ...dxc4 + ...Be6 counterplay', 'Fianchetto White: ...c6/...d5 solid structure'],
        ['...c5 — undermine d4', '...e5 — central break in some lines', '...f5 — attack e4 centre'],
        ['Passive defence of the centre pawn mass', 'Trading Bg7 — your demolition piece', 'Russian line: grabbing c4 without ...Be6 development'],
        [
          L('adv-grunfeld-exchange', 'Exchange variation', 'main', 'b', 'Grünfeld Defense: Exchange Variation',
            'd4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Bc4 c5 Ne2 Nc6 Be3 O-O O-O Bg4',
            'White\'s big centre vs your pressure: ...c5, ...Nc6, ...Bg4, ...Qa5, ...Rfd8. If the centre falls, you win; if it rolls, you lose — calculation course.',
            [[12, '...c5! — attack d4 before White consolidates e4/d5.'],
             [16, '...Nc6 adds pressure; ...Qa5 and ...Rfd8 next.'],
             [19, '...Bg4 pins Ne2 defender. Plan: ...cxd4, ...Qa5, ...Rac8.']],
            'Demolish the centre with ...c5/...Nc6/...Bg4 pressure.'),
          L('adv-grunfeld-russian', 'Russian Qb3 system', 'sideline', 'b', 'Grünfeld Defense: Exchange Variation',
            'd4 Nf6 c4 g6 Nc3 d5 Qb3 dxc4 Qxc4 Be6 Qb5+ Nc6 Nf3 Rb8 e4 Bg7',
            'Qb3 attacks d5/b7; answer ...dxc4, ...Be6 tempo, ...Rb8. White\'s queen excursions cost development.',
            [[9, '...dxc4! — take the pawn, queen must recapture with tempo loss.'],
             [11, '...Be6 attacks Qc4, gaining another tempo.'],
             [15, '...Rb8 covers b7. Plan: ...O-O, ...a6, ...b5 expansion.']],
            'Punish queen excursions with developing tempos.'),
          L('adv-grunfeld-fianchetto', 'Trap: Fianchetto system', 'trap', 'b', 'Neo-Grünfeld Defense: Exchange Variation',
            'd4 Nf6 Nf3 g6 g3 Bg7 Bg2 d5 O-O O-O c4 c6 cxd5 cxd5 Nc3 Nc6',
            'Quiet fianchetto: solid ...c6/...d5 structure, ...Nc6, ...Bf5 or ...e6. No centre to demolish — play positional chess with ...Qb6/...Rd8 pressure.',
            [[12, '...c6 supports d5 — solid Grünfeld structure.'],
             [15, 'cxd5 cxd5 — symmetrical centre; activity decides.'],
             [15, '...Nc6 pressure on d4. Plan: ...Bf5, ...Qb6, ...Rfd8.']],
            'Vs fianchetto: solid centre, piece pressure, no weaknesses.')
        ])
    ]
  }
  ];

  /* ---------- lookup helpers ---------- */
  function allLessons(course) {
    const out = [];
    for (const unit of course.units)
      for (const lesson of unit.lessons) out.push({ course, unit, lesson });
    return out;
  }
  function findCourse(id) { return COURSES.find(c => c.id === id) || null; }
  function findLesson(lessonId) {
    for (const course of COURSES) {
      const hit = allLessons(course).find(x => x.lesson.id === lessonId);
      if (hit) return hit;
    }
    return null;
  }
  function courseForRating(estRating) {
    const r = estRating || 900;
    return COURSES.find(c => r >= c.min && r < c.max) || COURSES[COURSES.length - 1];
  }

  /* ---------- progress / mastery ---------- */
  const DAY = 864e5;
  function emptyProgress() { return { adoptedCourseId: null, lessons: {} }; }
  function lessonState(progress, lessonId) {
    return (progress && progress.lessons && progress.lessons[lessonId]) || null;
  }
  function isMastered(progress, lessonId) {
    const s = lessonState(progress, lessonId);
    return !!(s && s.masteredAt);
  }
  function courseProgress(progress, course) {
    const lessons = allLessons(course);
    const mastered = lessons.filter(x => isMastered(progress, x.lesson.id)).length;
    const learned = lessons.filter(x => {
      const s = lessonState(progress, x.lesson.id);
      return s && (s.learnedAt || s.attempts);
    }).length;
    const now = Date.now();
    const due = lessons.filter(x => {
      const s = lessonState(progress, x.lesson.id);
      return s && s.dueAt && s.dueAt <= now;
    }).length;
    return { total: lessons.length, mastered, learned, due,
             pct: lessons.length ? Math.round(mastered / lessons.length * 100) : 0 };
  }
  /* Sequential gate: a lesson unlocks when every earlier lesson in the
   * course is mastered. Reviewing mastered lessons is always allowed. */
  function lessonUnlocked(progress, course, lessonId) {
    const lessons = allLessons(course);
    const idx = lessons.findIndex(x => x.lesson.id === lessonId);
    if (idx <= 0) return true;
    return lessons.slice(0, idx).every(x => isMastered(progress, x.lesson.id));
  }
  function nextLesson(progress, course, now) {
    now = now || Date.now();
    const lessons = allLessons(course);
    // 1) review due first (oldest due), 2) first unmastered unlocked lesson
    const due = lessons
      .map(x => ({ x, s: lessonState(progress, x.lesson.id) }))
      .filter(o => o.s && o.s.dueAt && o.s.dueAt <= now)
      .sort((a, b) => a.s.dueAt - b.s.dueAt);
    if (due.length) return Object.assign({}, due[0].x, { review: true });
    for (const x of lessons) {
      if (!isMastered(progress, x.lesson.id) && lessonUnlocked(progress, course, x.lesson.id))
        return Object.assign({}, x, { review: false });
    }
    return null; // course complete
  }
  function markLearned(progress, lessonId, now) {
    progress = progress || emptyProgress();
    progress.lessons = progress.lessons || {};
    const s = progress.lessons[lessonId] || {};
    s.learnedAt = s.learnedAt || (now || Date.now());
    progress.lessons[lessonId] = s;
    return progress;
  }
  /* Quiz gate: pass = complete the line with at most 2 wrong moves.
   * Passing masters the lesson and schedules review on an expanding ladder (4h, 1/3/7/14/30/90/180d, MoveTrainer-style)
   * by consecutive passes; failing schedules a retry tomorrow and
   * keeps the next lesson locked. */
  function recordQuiz(progress, lessonId, mistakes, now) {
    now = now || Date.now();
    progress = progress || emptyProgress();
    progress.lessons = progress.lessons || {};
    const s = progress.lessons[lessonId] || {};
    s.attempts = (s.attempts || 0) + 1;
    s.lastMistakes = mistakes;
    s.bestMistakes = s.bestMistakes == null ? mistakes : Math.min(s.bestMistakes, mistakes);
    const passed = mistakes <= 2;
    if (passed) {
      s.passes = (s.passes || 0) + 1;
      s.masteredAt = s.masteredAt || now;
      const intervals = [4/24, 1, 3, 7, 14, 30, 90, 180];
      s.intervalDays = intervals[Math.min(s.passes - 1, intervals.length - 1)];
      s.dueAt = now + s.intervalDays * DAY;
    } else {
      s.passes = 0;
      s.dueAt = now + DAY;
    }
    progress.lessons[lessonId] = s;
    return { progress, passed, state: s };
  }

  /* ---------- recommendation ---------- */
  function recommendCourse(estRating, weak, progress) {
    const byRating = courseForRating(estRating);
    // Weakest opening family with real data can pull the recommendation
    // to the course that actually trains that family (same or lower band).
    let weakFamily = null, weakRate = 0;
    for (const [fam, v] of Object.entries((weak && weak.openingFamily) || {})) {
      const n = v.right + v.wrong;
      if (n >= 3 && v.wrong / n > weakRate) { weakRate = v.wrong / n; weakFamily = fam; }
    }
    if (weakFamily && weakRate >= 0.34) {
      const idx = COURSES.indexOf(byRating);
      for (let i = idx; i >= 0; i--) {
        if (COURSES[i].units.some(u => u.family === weakFamily)) {
          return { course: COURSES[i], weakFamily,
            reason: 'Your weakest family is ' + weakFamily + ' (' + Math.round(weakRate * 100) +
              '% quiz errors) — this course trains it directly.' };
        }
      }
    }
    const adopted = progress && progress.adoptedCourseId && findCourse(progress.adoptedCourseId);
    if (adopted && adopted !== byRating && courseProgress(progress, adopted).pct < 100) {
      return { course: adopted, weakFamily,
        reason: 'Finish your adopted ' + adopted.title + ' course before moving up a band.' };
    }
    return { course: byRating, weakFamily,
      reason: 'Matches your estimated rating (~' + (estRating || 900) + '): ' + byRating.tagline };
  }
  function repertoireNames(course) {
    // one dataset line name per unit (main lesson source), deduped
    const names = [];
    for (const unit of course.units) {
      const name = unit.repertoireName || (unit.lessons[0] && unit.lessons[0].source);
      if (name && !names.includes(name)) names.push(name);
    }
    return names;
  }

  return { COURSES, allLessons, findCourse, findLesson, courseForRating,
           emptyProgress, lessonState, isMastered, courseProgress,
           lessonUnlocked, nextLesson, markLearned, recordQuiz,
           recommendCourse, repertoireNames };
});
