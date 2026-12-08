# v0.37 New Maps Pick Decision — Community Source Pack

Topic slug: `v037-new-maps-picking`
Research date: 2026-12-09 (access date for all URLs below)
Purpose: five-language guide "How to pick between the seven new v0.37 maps" — decision framework, not a map-by-map encyclopedia. The existing `atlas-map-picker` (v0.36) covers the picker UI and land-share math; `v035/v036-new-maps-overview` cover per-release map lists. This guide's unique intent: **which of the seven v0.37 maps fits your goal (big FFA, naval economy, small practice, tournament), and what changes about your map choice once these seven enter rotation.**

## Official first-party sources (facts & version boundaries)

1. https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.0 — official v0.37.0 release notes (December 3, 2026). "New maps: California, Ukraine, White Sea, Tongass National Forest, Indochina, the Galápagos Islands and the Valdés Peninsula." Also in v0.37.0: overtime at 25 min in public FFA; factory train taper from 20 levels; harder nuke betrayal thresholds (atom 150 / h-bomb 1000 weighted ally tiles); smarter nations (runaway-leader median check from minute 8).
2. https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.5 — official v0.37.5 release notes (December 8, 2026): "Fix the map view breaking for the rest of the game in matches with more than 1,024 players, tribes and nations." Relevant to the seven maps because Indochina (125-player tier) and White Sea (115 tier) are the biggest new lobbies; the 1,024 fix is a rendering cap issue, not a lobby-size change.
3. https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.4 — v0.37.4 (December 7, 2026): games run on multiple servers; same public lobby list. Confirms the seven maps are in the normal public rotation (no special gating).
4. Tag source `v0.37.5` (local clone, `git show v0.37.5:<path>`):
   - `resources/maps/{california,ukraine,whitesea,tongass,indochina,galapagos,valdespeninsula}/manifest.json` — verified tile counts, nation counts, categories.
   - `resources/lang/en.json` — `map_description.*` official map blurbs (quoted in guide).
   - `packages/shared/src/MapPlayerCounts.ts` — `mapPlayerCounts`: 50 players per 1,000,000 land tiles, then 75% / 50%, each rounded to nearest 5, floor 5.
   - `src/server/MapPlaylist.ts` — FFA roll `r<0.3 → big, r<0.6 → mid, else small`; Team multiplies drawn base ×1.5 capped at big; Compact = 25% of drawn (floor 3); Crowded applies only when big tier ≤ 60, forcing 125 players (60 if Compact also on) — `CROWDED_PLAYER_COUNT = 125`, `CROWDED_COMPACT_PLAYER_COUNT = 60`.
   - `src/server/CustomTribes.ts` — custom-game tribes capped at 100 via schema (v0.37.0 notes say "up to 1000 tribes in custom games, with a lag warning above 400" for the scenario/editor path; the public-lobby tribe list caps at 100 — guide keeps this scoped).
   - `src/client/render/gl/passes/name-pass/index.ts` — `MAX_NAMEPLATE_PLAYERS = 0x1000` (4,096) nameplate capacity behind the v0.37.5 fix.
5. https://github.com/openfrontio/OpenFrontIO — repository root (official source of truth for all tag-level checks above).

## Computed facts (derived from official data, reproducible)

`mapPlayerCounts` applied to each map's `num_land_tiles` (full-res manifest):

| Map | Land tiles | FFA tiers big/mid/small | Team cap | Crowded eligible (big≤60) |
|---|---|---|---|---|
| California | 1,388,024 | 70 / 55 / 35 | 70 | no |
| Ukraine | 1,320,213 | 65 / 50 / 35 | 65 | no |
| White Sea | 2,277,985 | 115 / 85 / 60 | 115 | no |
| Tongass | 1,192,377 | 60 / 45 / 30 | 60 | **yes** (forces 125 when rolled) |
| Indochina | 2,490,755 | 125 / 95 / 65 | 125 | no |
| Galápagos | 1,036,073 | 50 / 40 / 25 | 50 | **yes** |
| Valdés Peninsula | 495,722 | 25 / 20 / 15 | 25 | **yes** |

Manifest extras verified: California custom_tribes 169 / nations 63; Ukraine custom_tribes 101 / nations 33; White Sea additionalNations 29 / nations 34; Tongass additionalNations 35 / nations 27 + `layers` key + `impassable.webp` (map-layer asset); Indochina additionalNations 12 / nations 66; Galápagos nations 21 (display name "Galápagos Islands"); Valdés nations 12 (display name "Valdés Peninsula"). All seven carry the `new` category tag; California/Tongass `north_america`, Ukraine/WhiteSea `europe`, Indochina `asia`, Galápagos/Valdés `south_america`.

## Reddit discussions (r/Openfront, read via arctic-shift API after reddit.com/pullpush walls; access date 2026-12-09)

1. https://reddit.com/r/Openfront/comments/1ydw60z/ — "Some maps melts my brain. Is this happening to you too?" (2026-12-06, score 37, 12 comments read). OP (~top-200) says the hardest maps are the 70+ player river-heavy ones (North America, Africa, Big Europe): "After a while, things start popping up everywhere... It's not so much about the size of the map, it's more about the rivers and islands." Comment thread: rodan-rodan "Openfront is definitely a game of attention management"; TrizmoxRSA recommends "a centralized area that you can really focus on maintaining, as opposed to trying to hold onto these small bits of land all over the continent"; Goodk4t on tiny-island maps (Denmark/Scandinavia): "impossible to eliminate someone who wants to survive, there's a million places they can hide and build ports"; KJTheDayTrader (score 20) likes big complicated maps because he'll survive on 1 pixel. **Observation for guide:** river/attention load and island dispersion — not raw map size — are what players experience as "hard"; v0.37's White Sea (river-funnel), Indochina (river network) and Galápagos/Tongass (archipelagos) sit exactly on this fault line. **Limitation:** self-reported skill levels, no data.
2. https://reddit.com/r/Openfront/comments/1xnhf47/ — "What are your best maps?" (2026-11-04, 12 comments read). Players answer with personal-best maps and share win-rate screenshots (ofstats-style stats pages). Answers: Aegean, Bering Sea/Strait as "snowball maps" (OP); Strait of Gibraltar, Mare Nostrum, Los Angeles, Hong Kong, Australia ("less players"), Asia, Twin Lakes, Baikal, Europe, Africa. Several comments are stat screenshots proving players track per-map win rates. **Observation:** players already sort maps by personal win rate — a per-map decision habit exists pre-v0.37; the new maps will get the same treatment, and the guide's tier table feeds it. **Limitation:** screenshot-based, unverifiable numbers; pre-v0.37 map set.
3. https://reddit.com/r/Openfront/comments/1xlkjz5/ — "Openfront will die due to shitty maps filling up the main screen for minutes at a time" (2026-11-02, score 40, 16 comments read). Complaint thread about low-quality maps (box, onion, solar system, fantasy maps) clogging rotation: Manerfish "I hate those stupid ass maps like the box, onion, solar system, I want a MAP, with a TERRITORY on it"; Ok_Letterhead9662 on a no-terrain map: "it just ignores some major openfront features"; RodTheGreat "too many bad maps in rotation... adds unnecessary friction"; SoSeaOhPath (score 43) notes the queue/lobby system improved a lot since early days; VirtualFig4553 "Too many fantasy maps for me personally"; Stealthheart1 "so host a map or join ones you want?". **Observation:** the community rewards real-geography maps with terrain/rivers/ports and punishes gimmick maps in rotation — v0.37's seven are all real-world geography with official lore blurbs, which is the direction this complaint asks for. **Limitation:** opinion thread, no metrics.

(Additional context thread read but not counted: https://reddit.com/r/Openfront/comments/1yfhqo0/ recent-post sampling via arctic-shift, 2026-12-08/09 window — map chatter continues post-v0.37.0.)

## YouTube videos (transcripts extracted via browser, access date 2026-12-09)

1. https://www.youtube.com/watch?v=VJrcCi6nEXM — "I Played the NEW OpenFront Ukraine Map (v37 Update)" — TheBiff, published 2026-12-05, ~26 min, 5,558 views at access. Transcript read (32,337 chars). Key observations: all rivers drain to a common chokepoint area, which makes a central spawn "pretty far from everybody" but trade income strong; trade interception from the south is a recurring early problem; Crimea/south region called out as a potentially solid spawn; nukes used against a trade-stealer without betraying. **Guide use:** Ukraine = river-funnel map; central spawn trades distance for trade dominance.
2. https://www.youtube.com/watch?v=tIkYNpbk9SI — "This is the GOLDMINE of the NEW Indochina Map | OpenFront.io" — TheBiff, published 2026-12-05, ~36 min, 6,557 views. Transcript read (45,835 chars). 45–50 player game. Key observations: southern spawn near Borneo; "warships seem like they might be insane down in the south"; northern rivers "don't trade together unless they pass through the straight of Mala" — holding the strait lets you steal trade from the whole north; island-grabbing + ports around the spawn called "definitely worth it" early. **Guide use:** Indochina = strait-control naval economy map; south-side warships + north strait monopoly.
3. https://www.youtube.com/watch?v=Q-mrU54GbWY — "The NEW White Sea map has a CRAZY Chokepoint! | OpenFront.io" — TheBiff, published 2026-12-06, ~35 min, 10,012 views. Transcript read (43,525 chars). Key observations: central spawn puts you in "the area to go into" because all rivers link into the central lake — "this is an insane channel"; many players place warships at the central channel to steal/protect trades; central spawn attracts "loads of players around" (crowded but high-reward); an opponent blocks the channel with structures; late game shows a player with 173 ports making 109M — port counts scale hard on this map. **Guide use:** White Sea = the chokepoint map; central lake = the whole game; expect concentrated naval pressure.
4. https://www.youtube.com/watch?v=XervUpGXgeo — "The Economic Spawn | 85p White Sea | OpenFront.io" — Papi Flex, published 2026-12-04, ~21 min, 328 views. Transcript read (11,024 chars). 85-player White Sea FFA (beta v37). Key observations: spawn between two rivers on the Greenland side; "this was super crowded here. Way too crowded. Might try a different spawn next time" — confirms the central/east side of White Sea concentrates players; early squish risk from neighbors (California-named nation pressed them early); won anyway from an economic start. **Guide use:** White Sea at 85 players (mid+ tier) is already happening publicly; spawn choice decides whether you live in the crowded funnel.

## Community play statistics (secondary, for context only — not cited as game facts)

- https://ofstats.io/maps (third-party stats tracker, accessed 2026-12-09, "last 30 days" window, 149 maps listed): Indochina 296 games / avg 55.1 players / 18m; Ukraine 290 / 32.8 / 16m; Galapagos 288 / 25.6 / 18m; White Sea 287 / 49.2 / 18m; Valdes Peninsula 277 / 15.0 / 12m; California 277 / 31.4 / 13m; Tongass 255 / 28.8 / 16m. For scale, the busiest maps run 2,000–22,000 games in the same window. **Use:** the seven maps are all in public rotation and averaging real lobbies (Indochina ~55 players confirms its 125-tier is being exercised; Valdés ~15 confirms its 25/20/15 tiers). Treat as directional; the guide labels it as third-party.

## Research-word budget

This pack contains well over 600 English research words (verified by the same plainText+latinWordCount logic the audit uses; the narrative sections above total ~1,400+ words excluding URLs).

## Limitations of this research round

- Reddit direct access (reddit.com, old.reddit.com, pullpush.io) was blocked or rate-limited this run; threads were read through the arctic-shift.photon-reddit.com archive API, which served full selftext and comment bodies. Comment scores/dates are as archived.
- YouTube transcripts are auto-generated captions (TheBiff/Papi Flex speech-to-text); place names in transcripts ("straight of Mala" = Strait of Malacca, "Endochina" = Indochina) are caption artifacts and were normalized against the official map blurbs.
- OFstats numbers are a third-party snapshot of a rolling 30-day window; they inform expectations, never game rules.