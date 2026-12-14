# NWCAA Volleyball

The volleyball dynasty of the NWCAA (National Women's Collegiate Athletic
Association), the owner's alternate 2030 where women's athletic departments
formed their own association. One league (every NWCAA sport is women's):
the 75 founding schools with volleyball in the NWCAA's nine conferences. It
started as a copy of the owner's AAU Volleyball (Dec. 2026) and keeps its
engine and features; the NWCAA Dynasty hub (nwcaa-dynasty) reads its save.

**It is not synced with AAU Volleyball or the other AAU apps.** Changes
here aren't ported there, or theirs here, unless the owner asks.

## NWCAA specifics

- One side: `league.side` is always 'women'; `js/store.js` has one save
  (IndexedDB `nwcaa-volleyball`, key `nwcaa-volleyball-league`), the
  women's/men's switch is hidden and the men's data is gone. `league.sport`
  is 'volleyball' (the hub finds the save by it).
- Starting teams (`js/data.js`): the founding list from the hub's
  `js/directory.js` (schools, colors, conferences: Pac-10, Big 12, SEC, Big
  Ten, ACC, Big East, Northeast Conference, Conference-USA, WAC). Schools
  that were in AAU Volleyball keep its ratings, arena and coach; the rest
  are rated from the 2025 NCAA tournament or their usual level (see the
  file's header), with arenas from Wikipedia and coaches from school sites
  (six jobs start open). Pac-10, Big Ten and WAC logos are linked; the
  other six are drawn (`tools/nwcaa_conf_logos.py`, `img/conf/`).
- The commissioner's founding-list changes (`js/founding.js`): the hub's
  Membership page keeps changes in IndexedDB `nwcaa-realignment`, key
  'directory'. `loadFounding` reads it at boot and whenever the tab
  comes back into view (never creating the database); `seedTeams`/`conferencesFor` put it on top of data.js (moves,
  looks, new schools at `NEW_SCHOOL_RATING`, schools out with no conference
  or no volleyball). `alignmentId()` is `ALIGNMENT` plus its fingerprint,
  so an unstarted dynasty picks up later changes (`applyAlignment`; schools
  the list brought in and later deleted leave again, `league.foundingJoined`).
- Pick lists (`js/nwcaa-schools.js`): `NWCAA_SCHOOLS` (every founding school
  with its sports), `NWCAA_CONFERENCES`, `NWCAA_PROGRAMS` (arena and coach
  of each volleyball school). Realignment plans come from the hub
  (`nwcaa-realignment`, key 'plan'); a school joins if it plays volleyball
  (its `sports`, here or in the plan's `info`).
- Brackets from the hub's editor: IndexedDB `nwcaa-brackets`
  (`js/custom-bracket.js` is a verbatim copy of the hub's `bracket-core.js`).
- The look: the hub's (plum `--board`, coral `--optic`, Big Shoulders
  Display, Barlow Condensed, Figtree, pill menu; the "NWCAA" section at the
  end of `css/styles.css`), the NWCAA wordmark `img/nwcaa-word.svg`.
  The national tournament is the "NWCAA National Tournament".
- "Logos from an AAU Dynasty backup" (Settings) still works: it reads the
  owner's AAU Dynasty file for logos.

## Volleyball adaptations to keep in mind

- Game fields keep the MCS names: `homeLine`/`awayLine` are points per set,
  `homeR`/`awayR` sets won, `homeH`/`awayH` kills, `homeE`/`awayE` errors,
  and a record's `rs`/`ra` are sets won and lost.
- Ratings are stored as `off`, `pit`, `def` and shown as ATK (attack), SRV
  (serving and passing), DEF (blocking and digging). OVR = 0.4/0.3/0.3.
- Postseason stages keep the MCS internal names: `regionals` = regionals
  (single elimination, 2–16 teams, Settings' Teams per regional; each
  team with a regional seed 1–N shown inside its regional; a regional of 5
  or more takes two weeks, `twoWeekRegionals`: each early match at the
  court of the highest seed in its group, four or three with a bye, and
  the last two rounds the next week at the court of the highest seed still
  in it, `regionalHost`, `ev.podHosts`, the owner's rule, Dec. 2026, an
  upset renaming the regional for its new host, `renameForStageHost`; a
  smaller one plays at its top seed's court in one week), `supers` = super regionals (one match between two
  regional winners), `mcws` = the Final Four. The owner chose the names
  Regional and Super Regional. User-facing text never says MCWS, series,
  innings, runs or hits.
- The AAU look (Nov. 2026, ported from AAU Field Hockey, built to match the
  owner's mockups): a two-row top bar (brand row, then the menu); scoreboard
  cards (`gameCard`: the conference's color bar and logo, a row per team with
  the points in each set and the final, the loser faded); standings with the conference
  list down the side (`st-*`), each conference in its colors (`confVars`,
  `confHead`; conference W-L, GB), All conferences compact, the last 5 (postseason
  included) opening the poll's match pop-up; the poll as a board (`pb-*`)
  beside movers, receiving votes and dropped out, under the No. 1 team's
  card; the team page header in the team's colors with title banners and a
  numbers strip (`teamHero`) and schedule boxes (`ts2-*`: one regular-season
  box, conference logo on conference matchs, a box per tournament, a venue
  column, the result opening the box score); Postseason → Full bracket
  (`renderBoard`). Now in the NWCAA colors and fonts (above); it was navy and gold, Oswald, Saira Condensed,
  Inter.
- On-screen text says "match", not "game".
- Match cards (`gameCard` in `js/ui.js`, design D, the owner's pick, Dec. 2026):
  a conference match's top strip is filled with the conference's color, its
  logo and "<Name> Conference"; any other match's strip is plain with the
  event. Square team logos, the poll rank, and under each name the record
  (`recordLine`: overall, then the conference record once conference play
  has begun). Set points with each set's winner darker and a modest sets-won
  number (the owner: the score line shouldn't outsize the rest); the status
  is just FINAL, however many sets.
- Entering a score (`openGame` in `js/ui.js`): all five set columns are
  always shown; sets after the match ended are left blank and dropped on save
  (the owner's ask, Dec. 2026). No + Set / − Set buttons.
- Invitationals: no team plays a match outside its event in the middle of
  it, away or at home (the owner's rule, Nov. 2026). In a three-team event
  the host sits out the middle day and rests; teams sitting out the first
  or last day may play a match elsewhere that day.
- Travel partners (`js/partners.js`, the owner's ask, Nov. 2026): in a
  conference of four or more, nearby schools travel as a pair (picked by
  distance, `autoPartners`; the commissioner can re-pair them or turn them
  off in Standings → Commissioner: `settings.partners[conf]`,
  `settings.partnersOff[conf]`). A pair visits a pair for a weekend: each
  visitor plays one host on the first day and the other on the second.
  Partners meet on their pair's open weekend (or a rivalry weekend); a
  school without a partner (the odd one out, or any the commissioner sets:
  `settings.partnerSolos[conf]`; every school's partner is a menu) plays
  both schools of a pair in a weekend, or one match against another school on
  its own. No team is away more than two conference weekends in a row, or
  home more than three (the owner's rule, Nov. 2026: hosts and the order of
  weekends are searched for it). A partner match can't share a weekend with
  a school on its own (three schools need three days).
  `partnerRounds` builds everyone-once, everyone-twice or in between (second
  meetings left out by whole weekends where it can), with hosts chosen so
  each team is home for half (one off at most when meetings aren't all
  doubled); when it can't (an 8-team single round robin, for one), the
  conference gets the plain round robin. `season.partnerConfs` lists the
  conferences scheduled in pairs.
  Partners carry from year to year (the owner's ask, Dec. 2026): building a
  schedule keeps the distance pairs it used (`keepPartners`,
  `settings.partnersKept[conf]`), and the next season reuses them while the
  same schools are left to pair; a school joining or leaving pairs the
  conference again. Renaming a school or conference carries its partners
  (`renamePartnerTeam`; `renameConference` moves the conference's settings).
- Conference home and away (`js/homeaway.js`, the owner's rule, Nov. 2026):
  no team plays more than two conference weekends in a row away (`MAX_AWAY`)
  or three at home (`MAX_HOME`); a week without a conference match ends a
  run. `generateSchedule` draws the season (`drawSchedule`), then
  `spreadConfHomes` trades hosts between a pair's two meetings, turns around
  triangles of single meetings or a single meeting (every team within one
  match or series of half), and trades two conference weeks when every team
  plays on the same days in both. A pair meeting twice keeps one at each
  school. Travel-partner conferences are left alone (they're built that
  way). A once-a-year pair swaps hosts from last year unless the rule needs
  otherwise.
- Seeds on screen in the national tournament (`shownSeed` in
  `js/postseason.js`, the owner's rule, Nov. 2026): every team keeps its
  regional seed all the way through, so a 1 seed is still a 1 at the finals,
  whatever regional it came from. National seeds (`shownNationalSeed`) show
  only where they're named (a regional's top seeds) and with no regionals.
- Regionals avoid first-round matchups between conference rivals
  (`avoidConferenceMatchups` in `js/postseason.js`, the owner's rule): after
  the serpentine, teams on one seed line trade regionals (lowest lines
  first), then, as a last resort, a team moves one seed line; the top line
  never moves. `pods(field, n, season)` applies it, so bracketology, the
  selection preview and the announced field agree. Bracketology and the
  preview show each regional's first-round matchups.
- Realignment from NWCAA Dynasty (`js/realign.js`, Nov. 2026): the hub's
  Realignment page leaves a plan in IndexedDB `nwcaa-realignment` (read
  when the app loads or comes back into view, never created here); the
  Offseason page shows it (`realignBanner`) with a review where each move,
  join and leave can be unticked (`realignModal`). Only teams in the NWCAA's
  all-sports conferences move; schools join only if they play this sport
  (`NWCAA_PROGRAMS`), at `JOIN_RATING` (60) with their venue and logo; new
  conferences get their logo; empty ones can be retired. Applied or skipped
  is kept in `league.realign[planId]`.
- Recruiting, the transfer portal and the coaching search (`js/recruiting.js`,
  ported from the owner's MCS Dynasty, Nov. 2026): every team carries
  recruiting classes and transfers (`t.units`; a class adds 35% as freshmen,
  70% as sophomores, all of it after that, and graduates after four). Each
  offseason (`syncRecruiting`) every school signs a class (program prestige,
  coach, last season's record, hotbed states, its current level
  `LEVEL_PULL` so the AAU's Division I to III spread holds, and luck; stars
  by rank), players enter the portal and land at programs that fit, and
  ratings move `REC.pull` toward what the pipeline supports; development
  points (`devPoints`, `DEV_DRIFT`, the coach) are placed on top. The
  commissioner can set a class's stars or send a transfer elsewhere
  (`draft.recruit`). An open job gets a shortlist (`coachShortlist`:
  step-up head coaches, available coaches, unnamed assistants and a
  small-school winner; `hireUnnamed`, pedigree in `coach.seed`, `prestigeOf`).
  Saves from before, and new dynasties, get past classes
  (`backfillRecruiting`, `recruitVersion` 1). The team page shows the roster
  pipeline.
  Every season keeps its recruiting (`season.recruiting`: each class's
  stars, rank and value, and the portal moves with their reasons, saved as
  the season starts): History → Recruiting shows any season's class
  rankings and portal, the top classes by season and the most top-10
  classes, and a team's Program history has a Recruiting card (the owner's
  ask, Nov. 2026).
- The KPI (`kpi` in `js/standings.js`, the owner's ask, Nov. 2026): every
  match is worth -1 to +1 by opponent strength, site and margin
  (`KPI_MARGIN`), averaged. It has a Rankings tab, and Settings can make it
  the selection index (`settings.index` 'kpi', `usesKpi`; `rating()` then
  returns it, the committee keeping its tiers). Otherwise it's a Tier 2
  criterion of the committee (`kpiRank` in `committeeSheet`, the owner's ask). Volleyball's ranking code goes through `rating(season)` and `indexName(season)` for this (the RPI unless the KPI is picked).
- Custom conference tournaments (Dec. 2026, the owner's ask): brackets
  built in NWCAA Dynasty's bracket editor (IndexedDB `nwcaa-brackets`, read
  by `js/bracket-library.js`, never created here; schema and resolver in
  `js/custom-bracket.js`, a verbatim copy of the hub's
  `js/bracket-core.js`) show under "Bracket editor" in each conference's
  format pick (Standings → Commissioner, Postseason) when they fit the
  conference. Picking one copies it into `settings.customBrackets`
  (format 'custom:<id>', size fixed to the bracket's teams); the event is
  `kind: 'custom'` (pools, `final`, `flipOf`, `series`), drawn by
  `customBracketView` as pool tables and day columns. A game marked for
  the higher seed's home field (`node.homeField`) is hosted by that school
  in `advanceEvent`; series winners and re-seeded places are resolved by
  `js/custom-bracket.js` (Dec. 2026).

## Before every commit

- `python3 tools/stamp.py`
- `sh tools/check.sh`
- `node tests/logic.test.mjs`
- `python3 tests/ui_test.py` (Playwright; Chromium is preinstalled)
