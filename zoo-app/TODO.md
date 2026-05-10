# ZooXplore TODO (Gamified + Refactor)

## Step 0 — Cleanup “messy area” (approved)
- [ ] Fix broken import/syntax in app/+html.tsx
- [ ] Remove/relocate duplicated quiz data from app/(tabs)/quiz.tsx (prefer src/data.ts / src/gameConfig.ts)
- [ ] Refactor app/(tabs)/quiz.tsx to stop shadowing COLORS/ANIMAL_DETAILS with local mocks
- [ ] Cleanup app/(tabs)/index.tsx formatting/unused imports; type activeDiscovery (no `any`)
- [ ] Cleanup app/(tabs)/profile.tsx and app/(tabs)/two.tsx color typing (remove `as any` where possible)
- [ ] Cleanup app/modal.tsx formatting and ensure it uses canonical COLORS where possible
- [ ] Run typecheck/build and do smoke test (login → tabs → modal → quiz → profile)

## Step 1 — Repo understanding
- [x] Scan core game logic modules (src/gameConfig, src/gameUtils)
- [x] Identify current screens and where mocks exist

## Step 2 — Refactor architecture
- [x] Create a single source of truth for animals + gamification config (src/gameConfig + src/gameUtils)
- [ ] Remove/replace hardcoded XP & animal/quiz mocks across screens

## Step 3 — Implement gamified features
- [x] Add XP/Level/Streak hooks across Explorer, Quiz, Steps, Profile, Leaderboard
- [ ] Add Achievements + Daily Challenges UI and unlocking logic
- [ ] Add Inventory/Collection UI (optional) using unlocked animals

## Step 4 — Zoo atmosphere styling pass
- [ ] Centralize theme styles using src/data/COLORS
- [ ] Update Explorer + Cards + Tab bar consistency (wood/grass/water accents)
- [ ] Replace inconsistent colors in Quiz/Steps/Profile/Leaderboard

## Step 5 — Code cleanup
- [ ] Fix data duplication/mess in src/data.ts (if needed)
- [ ] Ensure consistent data source for animals/quizzes/leaderboard

## Step 6 — Testing
- [ ] Run TypeScript check/build
- [ ] Manual smoke test: login->Explorer->discover->quiz->steps->profile

