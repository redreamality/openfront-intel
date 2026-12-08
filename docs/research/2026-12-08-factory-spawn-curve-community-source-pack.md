# Community source pack: factory-spawn-curve

Purpose: evidence pack for the guide `factory-spawn-curve` — "How factory train spawning
actually scales after OpenFront v0.37, and when each additional factory stops paying." Every
rule, number, and version boundary in the guide is re-grounded to a primary source listed
below (formal Release, tag source code, generated data, or official tests). Community sources
document the player question and the decisions people actually make; they are not the authority
for the numbers.

Access date for all community sources: 2026-12-08. Direct Reddit fetches were bot-walled on
this host (the "prove your humanity" interstitial on `www.reddit.com` and a login wall on
`old.reddit.com`), so Reddit thread content was read through the pullpush.io archive API,
which serves the same thread text, authors, and timestamps. This limitation is recorded per
source. YouTube transcripts were read directly from the in-browser transcript panel.

## Official primary sources (authority for numbers)

- Official release (version boundary + the change itself): https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.0
  - Title: v0.37.0 release notes. Date: 2026-12-03 (the v0.37.0 publish timestamp).
  - Player question answered: what exactly changed about factory train spawning, and from which
    version do the new numbers apply?
  - Observation (quoted from the release body): "meta: factories keep paying off as you build
    more: train spawns now taper from 20 factory levels instead of 10, so 10 levels spawn about
    27% more trains and 20 levels about 43% more (1 level is unchanged)" — credited to
    **FloPinguin**. The same release also moved public FFA overtime to 25 minutes.
  - Limitation: release notes give the headline percentages but not the constant; the constant is
    confirmed in tag source code below.
  - Access date: 2026-12-08 (via `gh api repos/openfrontio/OpenFrontIO/releases`).
- Current release cursor (the version the guide is pinned to): https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.4
  - Title: v0.37.4 release. Date: 2026-12-07T16:22:08Z. This is the latest non-TEST, non-draft,
    non-prerelease release at run time, so it is the version boundary the guide states.
  - Observation: the spawn-rate code is byte-for-byte identical between v0.37.0 and v0.37.4
    (verified with `git diff v0.37.0 v0.37.4 -- packages/engine/src/configuration/EngineConfig.ts`,
    which returns no hunks touching `trainSpawnRate`), so the guide's figures are valid for the
    whole v0.37.x line, not just v0.37.0.
  - Access date: 2026-12-08.
- Tag source code, the spawn-rate function: https://raw.githubusercontent.com/openfrontio/OpenFrontIO/v0.37.4/packages/engine/src/configuration/EngineConfig.ts
  - Title: EngineConfig.ts at tag v0.37.4. Date: v0.37.4 tag.
  - Player question answered: the exact spawn-rate formula, the taper midpoint, the ceiling, and
    the small-economy boost.
  - Observation (grounded line-by-line at the tag, `trainSpawnRate`, lines 224-233):
    `const rate = ((numPlayerFactories + 20) * 165) / 21;` then
    `return Math.max(1, Math.floor(rate / (this.trainSaturation(numTrainUnits) * boost)));` where
    `boost = this.smallEconomySpawnBoost(numPlayerFactories)`. The in-source comment states:
    "Hyperbolic decay with the midpoint at 20 levels, scaled so 1 level keeps the old
    midpoint-10 rate." The previous formula (tag v0.36.12, same file, lines 221-230) was
    `const rate = (numPlayerFactories + 10) * 15;` with the comment "hyperbolic decay, midpoint at
    10 factories". `trainSaturation(numTrainUnits)` (lines 218-222) damps spawning past a ~560-unit
    midpoint and flattens onto a 0.25 plateau past ~900 units. `smallEconomySpawnBoost(levels)`
    (lines 242-245) returns 1 for `levels <= 0`, else `1 + (0.5 * within((6 - levels) / 5, 0, 1)) /
    levels`, i.e. 1.5x at 1 level fading to 1.0x at 6 levels.
  - Limitation: constants are a snapshot of one tag; a future tag may change them.
  - Access date: 2026-12-08 (local clone at the v0.37.4 tag).
- Tag source code, the spawn execution: https://raw.githubusercontent.com/openfrontio/OpenFrontIO/v0.37.4/packages/engine/src/execution/TrainStationExecution.ts
  - Title: TrainStationExecution.ts at tag v0.37.4. Date: v0.37.4 tag.
  - Player question answered: how the rate is consumed per tick, and whether "factory levels" means
    building count or upgrade level.
  - Observation (grounded at the tag, `shouldSpawnTrain`, lines 66-79): the code calls
    `trainSpawnRate(this.unit.owner().unitCount(UnitType.Factory), this.mg.unitCount(UnitType.Train))`
    — so the taper keys on the player's **factory building count**, not on summed upgrade levels.
    Then `for (let i = 0; i < this.unit!.level(); i++) { if (this.random.chance(spawnRate)) return
    true; }` — so each station rolls the dice once per **level** of that building. `PseudoRandom.chance(odds)`
    (`packages/engine-lib/src/PseudoRandom.ts`, lines 107-110) returns true with probability
    `1/odds`. A factory has `ticksCooldown = 10` (line 26), one second at the normal tick rate
    (one tick is 100ms, confirmed at EngineConfig.ts line 635). Factories are `upgradable: true`
    (`packages/engine-lib/src/configuration/Config.ts`, lines 243-248), so a factory's `level()` can
    exceed 1.
  - Limitation: the per-tick roll model assumes the cooldown is not the binding constraint; for the
    factory counts discussed (1-30) the rate-limited expectation is far below the one-per-second
    cooldown cap, so the cooldown does not change the comparison.
  - Access date: 2026-12-08 (local clone at the v0.37.4 tag).

## Community sources (player questions and observed decisions; not authority for numbers)

- Reddit: "Openfront Gold Formulas (In Functions)" — https://www.reddit.com/r/Openfront/comments/1x1j9h2/openfront_gold_formulas_in_functions/
  - Title/author/date: r/Openfront, posted by JackWALL10, 2026-10-09 (score 1 at access).
  - Player question: how does factory train spawning scale, and how many factories is worth it?
  - Observation: the author writes the per-factory spawn probability as `P_tick(F) = F / (F + 10) * 20`
    (a restatement of the v0.36-era `(F+10)*15` denominator), states the network spawn chance
    "asymptotically approaches a 5% maximum network spawn chance per tick (0.05), so your sweet spot
    is 5-10 Factories, anymore leads to a waste of Gold," and notes trains "do not pay out when
    passing a factory, but they do pay out every time they pass through or land on a City or Port
    station," with a 5,000-gold-per-stop decay after 10 stations. This is the clearest statement of
    the **old** "stop at 5-10 factories" advice that v0.37 superseded.
  - Limitation: written against the v0.36 formula; the 5-10 sweet spot is no longer correct after
    v0.37 moved the midpoint to 20. Used here as the "before" baseline, not as current guidance.
  - Access date: 2026-12-08 (via pullpush.io archive API).
- Reddit: "[In-Depth Guide] OpenFrontIO Train Economy: Optimizing Cities & Factories" — https://www.reddit.com/r/Openfront/comments/1srhpvi/indepth_guide_openfrontio_train_economy/
  - Title/author/date: r/Openfront, posted by Queasy_Leadership_33, 2026-04-21 (v30 era).
  - Player question: how to lay out factories and cities for maximum train gold.
  - Observation: the author gives the spawn probability as `1 / ((totalFactories + 10) * 15)` (the
    v0.30-v0.36 formula), states "A level N factory rolls the dice N times per tick," computes
    "10 Factories: 0.333 trains/sec" and "Going from 10 to 20 factories (doubling investment) only
    increases output by +33%," and recommends a "25M budget" build of "~10 Factories + ~19 Cities."
    Also documents the per-stop payout table (self 10k / team-neutral 25k / ally 35k) and the
    -5k-per-stop penalty from stop 11. This is the most detailed community layout guide and confirms
    the level-rolls-N-times mechanic that the v0.37 code still uses.
  - Limitation: pre-v0.37 formula and the "+33% for 10->20" figure reflect the old taper; the layout
    advice (linear chains, cluster factories, no shortcuts) remains valid and is not version-dependent.
  - Access date: 2026-12-08 (via pullpush.io archive API).
- Reddit: "Does upgrading factories actually do anything?" — https://www.reddit.com/r/Openfront/comments/1wwjehz/does_upgrading_factories_actually_do_anything/
  - Title/author/date: r/Openfront, posted by chickenfriedrice416, 2026-10-03 (score 1 at access).
  - Player question: whether upgrading a factory (raising its level) is worth the gold versus building
    a new factory.
  - Observation: the thread is the clearest community expression of the exact confusion the guide
    resolves — players cannot tell whether "factory levels" in the patch notes means building count or
    upgrade level, and whether a taller factory spawns more. The code answer (each station rolls once
    per level, but the taper keys on building count) is what the guide states.
  - Limitation: thread comments are anecdotal; the guide re-grounds the answer in tag source code.
  - Access date: 2026-12-08 (via pullpush.io archive API).
- Reddit: "Question about factory" — https://www.reddit.com/r/Openfront/comments/1wy91f8/question_about_factory/
  - Title/author/date: r/Openfront, posted by Sharp-Employment6808, 2026-10-05 (score 1 at access).
  - Player question: a player read "it's not worth building more than 7 factories" somewhere and cannot
    tell whether that number refers to the level of a single factory or the total number of factories.
  - Observation: this is direct evidence that the count-versus-levels distinction is genuinely
    confusing to players, which is the gap the guide fills. The "not worth more than 7" figure is a
    player's paraphrase of older saturation advice.
  - Limitation: the player is quoting a second-hand figure; the guide supplies the primary-source number.
  - Access date: 2026-12-08 (via pullpush.io archive API).
- Reddit: "Advanced tips for winning games" — https://www.reddit.com/r/Openfront/comments/1vynp4g/advanced_tips_for_winning_games/
  - Title/author/date: r/Openfront, posted by MasterTelevision2932, 2026-08-26 (score 1 at access).
  - Player question: general winning tips, including when to commit to an economy.
  - Observation: the thread confirms that factory/rail economy is a recognized late-game gold strategy
    and that players weigh it against military spending, which frames the guide's "when does the next
    factory beat the next unit" decision section.
  - Limitation: broad tips thread, not factory-specific; used only for the decision context.
  - Access date: 2026-12-08 (via pullpush.io archive API).
- YouTube: "The Ultimate OpenFront.io Factory Guide" — https://www.youtube.com/watch?v=dYa-LtXPkrE
  - Title/author/date: Papi Flex, uploaded 2026-07-24. Transcript read in full (27,842 characters)
    from the in-browser transcript panel on 2026-12-08.
  - Player question: how do factories and trains work, and how many should you build?
  - Observation: the creator states "Every game tick, there's a chance to spawn a train from any of
    your factories. The more factories you have, the higher the chance," gives the per-stop payouts
    (teammate/unallied 25k, allied 35k, own 5k effectively 10k), and the "after a train has passed
    through 10 stations, subsequent stations will give 5k less gold" decay. Recommends "a single
    straight line with up to seven to 10 stations before creating new rail lines" and stacking
    factories near a reliable ally. This is the most-watched recent factory guide and reflects the
    pre-v0.37 mental model.
  - Limitation: the transcript predates v0.37 (July 2026), so its factory-count intuition is the old
    one; the payout and layout mechanics it describes are unchanged.
  - Access date: 2026-12-08 (browser transcript panel).
- YouTube: "This rail line FUNDED my empire! | OpenFront.io" — https://www.youtube.com/watch?v=EzCZ2J49HSM
  - Title/author/date: Ultimus_Rex, uploaded 2026-08-21. Transcript read in full (63,522 characters)
    from the in-browser transcript panel on 2026-12-08.
  - Player question: how a real high-level FFA game uses factory networks to fund an army.
  - Observation: a KD50 player-free-for-all on the France map. The creator repeatedly builds and
    connects factories ("Let's get some factories going," "I'm going to put down another factory
    up here"), complains when "the factory networks are not getting built," and notes "I'm making so
    much money from the factories right now that I think that we can outrun the shock player." This is
    live evidence of factory-count decisions being made under pressure in a real match.
  - Limitation: play-by-play commentary, not a mechanics explainer; used for the "in a real match"
    texture and the connection-over-count emphasis, not for numbers.
  - Access date: 2026-12-08 (browser transcript panel).
- YouTube: "OpenFront.io - How Do Trains Work? | Trains and Factory Update" — https://www.youtube.com/watch?v=eWmIGHu1TF0
  - Title/author/date: Jos Nord, uploaded 2025-07-18. Transcript read in full (906 characters) from
    the in-browser transcript panel on 2026-12-08.
  - Player question: what the original train/factory update did.
  - Observation: a short early explainer: "you build a factory and then it starts sending making
    railroads between the cities and ports and factories and sends a train... every time the train
    gets to its destination, you get 10,000 gold." Useful only as the historical origin of the mechanic.
  - Limitation: very early (2025), single-destination model, 10k flat payout; superseded by later
    versions. Included for completeness of the mechanic's history, not as current guidance.
  - Access date: 2026-12-08 (browser transcript panel).

## Research notes (English, >= 600 words)

The community question this guide answers is older than v0.37 and sharper than it looks. Across the
r/Openfront threads and the factory guides above, players consistently treat "how many factories" as
a single number with a hard ceiling, and they consistently cannot tell whether the patch notes' "factory
levels" means the number of factory buildings or the sum of their upgrade levels. The October 2026
"Gold Formulas" thread states the old ceiling bluntly — "your sweet spot is 5-10 Factories, anymore
leads to a waste of Gold" — and the April 2026 in-depth guide computes that "going from 10 to 20
factories (doubling investment) only increases output by +33%," recommending a "~10 Factories + ~19
Cities" build. Both of those statements were correct for the formula that shipped through v0.36.x,
`rate = (F + 10) * 15`, whose taper midpoint sits at 10 factories and whose per-tick spawn expectation
asymptotes to a low ceiling. What changed in v0.37.0 (released 2026-12-03, credited to FloPinguin) is
that the taper was re-anchored: the release notes say "train spawns now taper from 20 factory levels
instead of 10, so 10 levels spawn about 27% more trains and 20 levels about 43% more (1 level is
unchanged)." Grounding that in the v0.37.4 tag source, `trainSpawnRate` now computes
`rate = ((F + 20) * 165) / 21`, with the in-source comment "Hyperbolic decay with the midpoint at 20
levels, scaled so 1 level keeps the old midpoint-10 rate." The two facts that matter for decisions are
the midpoint and the ceiling. The midpoint moved from 10 to 20 factory buildings, so the region where
each additional factory still pays meaningfully is roughly twice as wide as before. The ceiling rose
from `1/15 ≈ 0.0667` to `21/165 ≈ 0.1273` expected trains per tick, about 1.9x, so a fully built-out
factory network now extracts nearly twice the spawn volume it could under v0.36. Recomputing the
per-tick expectation `E(F) = F / rate(F)` at the tag's constants reproduces the release's headline
numbers exactly: at F=1 the change is 0%, at F=10 it is +27.5%, and at F=20 it is +43.4%, which is why
the release says "10 levels about 27% more and 20 levels about 43% more."

The second half of the community confusion is the count-versus-levels distinction, and the source code
settles it cleanly. `shouldSpawnTrain` in TrainStationExecution.ts calls
`trainSpawnRate(unitCount(Factory), unitCount(Train))`, so the taper denominator is driven by the
player's **factory building count**, F. Separately, the same function rolls the dice once per
`unit.level()` for that building, so a level-3 factory attempts three spawns per tick while a level-1
factory attempts one. Factories are marked `upgradable: true` in Config.ts, so levels can exceed 1.
The practical consequence, which neither the old Reddit guides nor the YouTube explainers state, is
that upgrading an existing factory adds a spawn roll **without** raising F, so it does not worsen the
taper for your other factories; building a new factory adds a roll **and** raises F, which slightly
worsens the per-roll odds for every factory you own. For raw spawn volume, concentrating levels on a
few well-connected factories is therefore more efficient than spreading thin across many one-level
nodes — five factories at level 2 (ten total rolls, F=5) out-spawn ten factories at level 1 (ten total
rolls, F=10), because `10 / rate(5) ≈ 0.051` exceeds `10 / rate(10) ≈ 0.042`. This is the single
decision the guide is built around, and it is exactly the question the "Does upgrading factories
actually do anything?" and "Question about factory" threads ask without receiving a code-grounded answer.

The guide's version boundary is v0.37.4, the latest non-TEST release at the time of writing
(2026-12-07), and the spawn code is byte-for-byte identical across the whole v0.37.x line, so the
figures hold for any v0.37 patch. The small-economy boost from v0.35 (`smallEconomySpawnBoost`, 1.5x
at 1 level fading to 1.0x at 6) is unchanged in v0.37 and still applies on top of the new curve, so
the opening guidance in the existing small-economy guide remains valid; this page only changes the
mid-and-late-game factory-count answer. The payout side (10k self / 25k team-other / 35k ally, minus
5k per stop after the tenth, floored at 5k) is also unchanged between v0.37.0 and v0.37.4, so the
scenario gold figures in this guide use the same payout table the community threads already agree on.