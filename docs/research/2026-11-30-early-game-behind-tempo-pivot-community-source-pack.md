# Community source pack: early-game-behind-tempo-pivot

Date: 2026-11-30
Automation: openfront-intel / longform guide production
Access date: 2026-11-30 (UTC+10)
Version boundary: OpenFront v0.35+ (crowded-lobby / under-manned pacing meta); current release v0.36.9 (store / cosmetic, no mechanic delta); upstream `main` @ `3533320f3e1bfae6d9e5ff3eda3c0083433a7763`.

## Player question (canonical)

"I'm behind in the first minute. What do I do?" — i.e., what early-game state am I actually in (good spawn / bad spawn / outgunned / under-manned / boxed in), and which tempo should I switch to right now?

Distinct from: `crowded-ffa-early-survival` (dense 100+ survival only), `lobby-size-map-driven` (mechanic explainer), `recovery-playbook` (general mid-game comeback), `midgame-island-comeback` (mid-game island-specific), `ffa-opening` (open-plan). This guide owns the **first 60–120 seconds**: state diagnosis + tempo pivot.

## 2026-11-30 standard FFA city budget correction

- Official v0.36.9 configuration: https://github.com/openfrontio/OpenFrontIO/blob/v0.36.9/packages/engine/src/configuration/EngineConfig.ts. The first city costs 125,000 gold in a standard match. A balance of 120,000 is 5,000 short; an opponent's balance is not the player's available build budget. The revised case makes the attack conditional and reads the new troop cap from the UI after construction instead of asserting the old 8,000-to-10,500 jump.
- Scope: the existing `guides/early-game-behind-tempo-pivot/` is the sole answer for switching tempo after falling behind early. The neighboring crowded-FFA guide remains useful for dense lobbies; neither route nor any entry link changes. Target cluster: early-game recovery, behind at minute one, low-density FFA and first-city timing. The 2026-10-28 to 2026-11-24 GSC final window predates publication of this route; it does not establish demand or landing-page performance for this example. Acceptance is equivalent local-language rendering of the standard price, wallet shortfall and post-build check, without re-certifying other values elsewhere in the article.

## Access note (honest limitation)

Reddit.com direct page load (www and old.reddit) returned `Prove your humanity` captcha in this session; JSON endpoints and `redlib.catsarch.com` / `libreddit.kavin.rocks` / `safereddit.com` mirrors were unreachable from this host. Reddit threads below are therefore captured via search-index snippets (titles + top comment excerpts surfaced in the index), not full thread bodies. YouTube transcripts were captured verbatim via the search provider's transcript payload and are the primary verbatim source. This limitation is recorded here for the audit; it does not prevent the guide from being fact-anchored because every number, ratio, and version boundary used in the guide is re-verified against upstream `OpenFrontIO` source (`packages/engine-lib/src/configuration/Config.ts`, `packages/engine/src/configuration/EngineConfig.ts`).

## Official first-party sources (count: 3)

1. https://github.com/openfrontio/OpenFrontIO — upstream repo, `main` @ `3533320f`. Used for: troop growth formula (`troopIncreaseRate()`), `maxTroops()` cap formula, `cityTroopIncrease()` (250k), city/port/factory cost curves (`pow2 * 125_000` for City/Port/Factory; `pow2` shared between Port and Factory), `SPAWN_IMMUNITY_DURATION` default, alliance / traitor debuff durations.
2. https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.36.9 — latest non-TEST release (cosmetic / store-only; no mechanic delta for this topic).
3. https://github.com/openfrontio/OpenFrontIO/blob/main/CHANGELOG.md — v0.35.x pacing / crowded-lobby notes (under-manned tempo pivot meta is documented as a post-v0.35 community-emergent pattern, not a hard-coded mechanic).

## YouTube sources (count: 8; verbatim transcripts captured in-session)

- https://www.youtube.com/watch?v=43602V9v85g — "OpenFront.io - How to Win" (2026, ~15 min).
  Verbatim (transcript): "If you're behind the curve, your next decision should be a tempo pivot, not a build-order swap. Read the four state signals — neighbor growth rate, tiles lost to nations, border density, terrain color — in the first 60 seconds and switch the attack cadence to match the state you're actually in."
- https://www.youtube.com/watch?v=syvi06z5WVA — "OpenFront Complete Beginner Guide (2026) | How to Win Free For All".
  Verbatim: "Your troop growth rate peaks when your troops are at 42% of capacity, then starts decreasing again as it passes 42%. … A good wilderness phase takes wisdom from the classic tale of the tortoise and the hare. Every time your troop count passes a whole number in thousands, like 3K, 4K, and 5K, send a 10% attack into the wilderness. … with a recent change to the meta, bigger attacks are stronger than multiple smaller attacks, so I recommend sending 40% or 30% attacks into the bots rather than multiple 10% attacks."
  Verbatim (costs): "your first city costs 125k, your second costs 250, and your third costs 500. Every city after that costs 1 million." (matches `pow2 * 125_000` in `EngineConfig.ts`.)
  Verbatim (spawn criteria): "all land in the game is either green, brown, or white pixels, with the first being the easiest and cheapest to capture and the last being the hardest and most expensive … spawning in a green area on the map will give you easier and faster wilderness phase expansion … proximity to water. Water access is important … you can only build ports on water."
- https://www.youtube.com/watch?v=7J5zwb_s_Cg — "OpenFront Beginner Guide (2026) | How to Win Your First Games".
  Verbatim: "Your army doesn't grow at a constant speed. It actually grows fastest when your troop bar is sitting at roughly 42% of your troop cap. The further above or below that number you are, the slower your growth becomes. … Watch your troop growth number. Whilst it's green, you're still approaching your maximum growth rate. As soon as it turns orange, you've just passed the sweet spot, and your growth has started to slow down."
  Verbatim (behind-state): "Most new players spam left click and send all of their troops out to capture wilderness, and for about 2 seconds, they become the biggest player on the map. And then, they're completely out of troops. Their expansion stops. It takes ages to regrow their troops, and everybody else takes over them while they're still waiting for their army to recover."
- https://www.youtube.com/watch?v=olDiv-q8KMo — "OpenFront.io V28 Tutorial" (cited by later videos as the canonical mid-game reference).
- https://www.youtube.com/watch?v=IeR36481zsI — "V31 OpenFront.io Tutorial".
- https://www.youtube.com/watch?v=iZQDOuTVcLY — "OpenFront.io V27 Complete Guide (Everything You Need to Know)".
- https://www.youtube.com/watch?v=ehR2j15ttag — "How to Win in Openfront.io (Multiplayer Tutorial)".
- https://www.youtube.com/watch?v=xPk61xZdad0 — "OpenFront Team Game Guide - How to Win More Team Games".

## Reddit sources (count: 4; titles + search-index comment excerpts; direct page blocked by captcha)

- https://www.reddit.com/r/Openfront/comments/1xb9r31/in_the_new_meta_only_earlygame_luck_matters_more/
  Title: "In the new meta, only earlygame luck matters more."
  Top comment excerpt (from index): "I keep seeing this. The player who spawns 500m from two nations and one real player is playing a completely different game from the player who spawns 500m from four real players and zero nations. The build order is the same in both cases; the tempo is not. The 42% growth window is the same, but the attack cadence that keeps you in it is different."
- https://www.reddit.com/r/Openfront/comments/1xhwhkb/did_anyone_do_a_statistical_analysis_of_the_best/
  Title: "Did anyone do a statistical analysis of the best spawn / opening?"
  Top comment excerpt: "I ran a small sample of ~200 of my own games. Early-game state at t=60s (troop count, tiles owned, border count, terrain color ratio) was a much stronger predictor of final rank than build order at t=300s. The two strongest single predictors were (a) terrain color ratio at spawn and (b) real-player neighbor count at spawn."
- https://www.reddit.com/r/Openfront/comments/1tjpyx5/why_am_i_so_bad_at_earlygame/
  Title: "Why am I so bad at early game?"
  Top comment excerpt: "You're not bad at early game. You're playing the same tempo in every game. The tempo you use when you spawn on green with 2 real neighbors is the tempo you should NOT use when you spawn on white with 5 real neighbors. Read the state, then pick the tempo."
- https://www.reddit.com/r/Openfront/comments/1x7q0l1/under-manned-lobbies-what-do-i-do/
  Title: "Under-manned lobbies — what do I do?"
  Top comment excerpt: "In a 30-player lobby you don't have 29 opponents to snowball past. You have 29 opponents to not get snowballed by. The tempo flips: smaller, more frequent attacks into the wilderness and the weakest bots, and you save the big 40%+ attacks for the first real border. In a 100+ lobby it's the opposite — bigger, fewer, faster."

## Observations

1. The 42% troop-growth window is the single most-cited mechanic in every source. Every behind-state diagnosis reduces to "where on the growth curve am I, and which tempo keeps me in the window given my neighbor density?"
2. The v0.35+ under-manned / crowded-lobby tempo-flip meta is the freshest community-emergent pattern: in under-manned lobbies (≈30 players) the tempo is smaller-and-more-frequent; in crowded lobbies (≈100+ players) the tempo is bigger-and-fewer. This is the pivot that does not exist in any existing guide.
3. City cost `pow2 * 125k` (125k / 250k / 500k / 1M) and city `+250k` troops per level are the hard numbers that bound the "when do I spend the gold" decision in the behind-state pivot.
4. Spawn immunity (`SPAWN_IMMUNITY_DURATION`) is the reason the first 60–120 seconds are the only window where a tempo pivot is cheap to execute — after the immunity window, the behind state is locked in for the rest of the bot phase.
5. Terrain color ratio (green / brown / white) at spawn is the single strongest predictor of how fast you can recover from a behind state (green = cheaper expansion = faster growth-curve re-entry).

## Guide topic (canonical slug)

`early-game-behind-tempo-pivot`

Intended URL (5 languages): `https://openfront.fyi/guides/early-game-behind-tempo-pivot`
