---
description: Load the saved context from the last session and continue
---

Load the context below, read the memory file `roadmap-status.md` (in the project memory folder), run `git status --short`, then reply in 5 lines or fewer: where we stopped, what is uncommitted, and the next step. Do not start work, do not explore the project, and do not bring up feature 5. Wait for my instruction.

## Handoff, 2026-11-23

**Focus now:** bugs, app logic and design. Feature 5 (scheduled `/new-reels` routine) is PARKED until I ask (see memory `claude-plan-and-cost.md`).

**Pushed this session:**
- `7c028ab` Quiz: 10 questions max, Smart Skip removed, shorter setup note. `6a2c37f` Home: 15-minute daily goal.
- `b70321a` Feed posts: heart removed, Saved screen in Profile, status pill on the right (New, Back today).
- `212604b` Content audit of all 676 reels: 7 fixes (wrong or ambiguous answers, broken examples).
- `fb3c3f8` Narration: all 676 reels in KV and in `content/narration.json`; `quiz-returning-null-1` re-recorded after its text changed. Narration is complete.

**Pushed 2026-11-17 (CI run 44039803018: green):** `4e40567` Feature 2, Learn feed: `planLearnFeed` + `mixTopics` in `src/features/progress/logic.ts` (replaces `orderFeed`). Order per round: start reel, unseen lessons by level band (topics mixed, prerequisites first, saved topics boosted and moved up one band), then lessons watched over 24 h ago (oldest first), then recent or already shown this session. `seenAt` added to Progress (re-watch updates the time, no extra XP). `useEndlessFeed` passes (round, shownIds). `npm run check` passed (66 tests). Not phone-tested yet.

**Pushed 2026-11-17 late (autonomous content run, user away):** `b02bac0` 25 new concepts + 83 reels (25 learn, 58 quiz): new topics Testing (8) and TypeScript (8, from react.dev/learn/typescript); element-vs-component, document-metadata, composition-vs-inheritance, higher-order-components, render-props (last three from legacy docs), fragment-refs and view-transition (React 19.3, stable per the 19.3 blog), performance-tracks, cache-signal; second quiz for the 8 gap concepts. Coverage 252/252. `da07d1f` narration: narration run 44043504751, 83 reels stored in KV, `narration.json` now 759/759. `npm run check` passed (759 reels, 66 tests). New reels not seen on the phone. Topic ideas came from fullstack.cafe; facts only from react.dev / Testing Library docs (memory `reel-accuracy-and-sources.md`). CI runs for these two commits: green (44043492280, 44045761132).

**2026-11-23 (uncommitted):** Pro license keys DROPPED (Lemon Squeezy closes next year). Removed the key field and Activate button (Profile), the "Have a Pro key?" row (ad menu), `licenseService.ts`, the `proActivationEnabled` and `lemonSqueezy*` settings (schema, Admin, `setup.sql`, which now deletes the old rows), plus CLAUDE.md updated. Pro card only says "Coming soon"; `useIsPro` kept (always false). `npm run check` passed (66 tests). Not seen on the phone. The live Supabase table still has the 3 old rows until `setup.sql` is re-run (the app ignores them). Quiz size confirmed: 10 questions (`QUIZ_SIZE`).

**CI (checked 2026-11-23):** all runs green up to `da07d1f`; nothing pushed since (44039803018, 44043492280, 44045761132, narration 44043504751).

**Untested on the phone:** the new Learn feed, the Saved screen and pills, quiz setup chip counts, new Testing/TypeScript reels, the Pro card and ad menu after the key removal. Home cards load (seen 2026-11-23: missed-questions card, 759 reels).

**Not mine, leave out of commits:** `scripts/kokoro_tts.py`.

**Pending:**
- Phone-test the Learn feed (`4e40567`). The app runs on the phone over USB with Metro (2026-11-23).
- Commit the Pro key removal when you say so (leave out `scripts/kokoro_tts.py`).
- Look at a few new reels on the phone (Testing, TypeScript topics; TS code coloring with sugar-high not checked).
- Possible next content: Accessibility topic (~6 concepts), deferred by the user.
- Feed post previews for text-only posts (quiz answer pills, diagram preview, topic art): offered, not decided.
- Idea offered, not decided: "All caught up!" ending for the missed-questions run.
- Play-button overlap on the paused title slide: waiting for my choice.
- VirtualizedList "slow to update" warning: not handled.
- Portrait lock: parked until release (memory `before-release-fixes.md`).

**How to run:** Metro with `npm start` (check port 8081 first, don't start twice); `adb reverse tcp:8081 tcp:8081`; `adb shell am force-stop com.hookd.app`; `adb shell monkey -p com.hookd.app 1`. Wireless adb drops: `adb mdns services`, `adb connect <ip:port>`. adb can't tap, but screenshots work: `adb exec-out screencap -p > <scratchpad>/shot.png`. Never build APKs locally.

**Narration for new reels:** `gh workflow run narration.yml -f max=N` (records reels missing from KV; changed text = new hash = re-recorded), then move `.narration/reels/narration-timings.json` aside, `gh run download <id> -n narration-files -D .narration/reels`, `npm run narration:upload`, commit `content/narration.json`.

**My preferences:** offer choices as plain text, not popups (I reject the question tool). Run `npm run check` once, at the end. Commit only when I ask.

**Next:** wait for my instruction (phone test, commit of the Pro key removal, or the next idea).
