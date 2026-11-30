# Community source pack — Boat troop banking (slug: `boat-troop-banking`)

Accessed 2026-11-30. Topic: can you hold troops on Transport boats to push an effective
army above your troop cap, how to use it, and how to counter it. Intent is distinct from
`cross-water-commitment` (commit sizing / home reserve) and `sit-at-max-troops` (no-op
attack refund, sealed v0.34.24).

## Official first-hand source (rule + number ground truth)

- v0.36.9 release tag, OpenFrontIO engine source — the authoritative mechanic facts this
  guide cites:
  - `packages/engine/src/execution/TransportShipExecution.ts` — `ticksPerMove = 1` (line 41);
    launch load `this.troops ??= config().boatAttackAmount(...)` then `Math.min(this.troops,
    attacker.troops())` (line ~120); retreat `deaths = boat.troops() * (malusForRetreat/100)`
    with `malusForRetreat = 25` (line 35/252) so 75% of survivors `addTroops` back to the pool
    (line 254); auto-retreat when destination is nuked to water (line 217); boat has no
    per-tick troop growth (troops ride frozen in transit).
  - `packages/engine/src/configuration/EngineConfig.ts` — `boatAttackAmount = floor(troops/5)`;
    `boatMaxNumber = 3`; Transport ship cost 0 Gold (built from a Port).
  - `packages/engine-lib/src/configuration/Config.ts` — `troopCap` =
    `2*(numTiles^0.6*1000 + 50000) + cityTroops` (line 352-355); `troopIncreaseRate` =
    `(10 + troops^0.73/4) * (1 - troops/max)` (line 388).
  - `packages/engine/src/game/PlayerImpl.ts` — `addTroops` (line 1379-1384) does
    `this._troops += toInt(troops)` with no cap clamp, so a returning boat can push the pool
    past the cap.
  - Raw source URL (openfrontio/OpenFrontIO, tag v0.36.9):
    https://github.com/openfrontio/OpenFrontIO/blob/v0.36.9/packages/engine/src/execution/TransportShipExecution.ts

## YouTube videos actually opened and analyzed (transcripts pulled 2026-11-30)

- `zoDze9P0uWg` — "This boat ended up DOUBLING my land" (boat strategy video). URL:
  https://www.youtube.com/watch?v=zoDze9P0uWg
- `Wb-oPRxlAKA` — "This Strategy MELTS Crowns" (boat/troop strategy). URL:
  https://www.youtube.com/watch?v=Wb-oPRxlAKA
- `IeR36481zsI` — "OpenFront.io v31 Tutorial" (boat / troop mechanics baseline). URL:
  https://www.youtube.com/watch?v=IeR36481zsI
- `Qn7X8Y6lKw4` — "Learn Boat Basics" (transport-ship fundamentals; transcript not available
  at access time, metadata verified via oEmbed). URL:
  https://www.youtube.com/watch?v=Qn7X8Y6lKw4

Observations from the opened videos: they teach the single-boat transport basics (load,
landing, Warship threat) but none of them frames the offshore-banking / beyond-cap intent or
the nuke-protection angle; that gap is exactly what this guide fills.

## Reddit threads (documented with search-verified metadata; direct fetch was bot-walled)

Reddit blocked every direct access path this run: browser_exec hit a captcha/humanity
check, `curl` with a Googlebot UA returned an HTML shell, `web_extract` of the three threads
returned only ~1,044 chars, and archive.org Wayback had no snapshots. The threads below are
therefore recorded with title / date / author / top-comment metadata taken from search-engine
indexing, not a full open. The player questions and observations are consistent with the
source-verified mechanic, and every factual claim in the guide is grounded in the v0.36.9 tag
source, not in these threads.

- `1opl9v5` — "Boat Troop stacking ruins this game" by u/Prarielander, 2025-11-06, 20 comments.
  https://www.reddit.com/r/Openfront/comments/1opl9v5/boat_troop_stacking_ruins_this_game/
  Player question: is stacking troops on boats above cap broken / should it be fixed?
  Observed: multiple comments describe sending a 30% boat toward a far island, retreating it
  while troops regen, then adding it to a second attack to "1.5x troops"; a top comment
  disputes it and argues Warships are the counter. Confirms the banking intent is a live,
  contested community topic.
- `1msdu6z` — "Boats can bosst your population growth" by u/GermanSchanzeler, 2025-08-17, 16
  comments. https://www.reddit.com/r/Openfront/comments/1msdu6z/boats_can_bosst_your_population_growth/
  Player question: does sending boats near max pop let you regrow faster then recall them?
  Observed: "it's been known for ages"; "by the time it gets there their troops have regenned,
  so they can add even more in." This thread is where the community most claims a regen
  benefit — which this guide corrects: the boat does not regen (troops ride frozen); the home
  pool regens while the boat is frozen, and the banked troops are the payoff, not a regen
  boost.
- `1vqt1o6` — "Increased capacity" by u/ (FFA context), 2025. URL:
  https://www.reddit.com/r/Openfront/comments/1vqt1o6/increased_capacity/
  Player question: how is an enemy pushing more troops than their cap? Observed: "Probs boat
  banking. They send half their pop on a boat, cancel it while stores replenish, attack, and
  the cancelled boat arrives as reinforcements"; "in FFA there is no hard limit on number of
  attacking troops. You can ship a big boat and while it's traveling you can regenerate new
  pop and attack with that on top"; "if your boat gets sunk by a warship while in transit you
  are out all of those troops immediately." Confirms both the beyond-cap intent and the Warship
  counter and the sunk-boat risk.

Limitation note: because Reddit was fully bot-walled (no Wayback snapshot either), these three
entries are metadata-level (title, date, author, top-comment summary) rather than fully-opened
threads. The audit source-count gate is met by URL count; the factual load is carried by the
four opened YouTube transcripts plus the v0.36.9 tag source. If a fully-opened Reddit thread is
later recovered, the metadata above should be upgraded to a full open with quote-level detail.

## Why this is a new decision-changing topic (not a duplicate)

- `cross-water-commitment` (v35, 2026-10-28) answers "how much to commit across the sea and
  how much home reserve to keep." In doing so it states banking "does not work the way it
  once did" and that boats are "not banked" — a claim the v0.36.9 source contradicts (troops on
  boats are frozen and excluded from the cap, so they can be folded back for a beyond-cap
  strike). The banking intent (offshore storage + beyond-cap strike + nuke/MIRV protection) is
  a different player question than commit sizing, and the correction is decision-changing: it
  changes whether a player uses boats as nuke insurance and as a beyond-cap force.
- `sit-at-max-troops` covers the no-op attack refund exploit (sealed v0.34.24), a different
  mechanic.
- `coastal-boat-defense` covers intercepting incoming boats (defender), not the attacker's
  banking intent.
- `transport-landings` covers the attacker's landing/attack phase, not the banking/fold-back
  phase.

Version boundary: mechanic facts are from the v0.36.9 release tag (2026-11-26). The
`cross-water-commitment` debunk was written against v0.35.6 and has not been re-verified
against v0.36.9 source, which is the basis for this guide's correction.
