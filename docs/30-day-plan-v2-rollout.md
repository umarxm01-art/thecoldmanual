# Version 2 of the 30-day plan: rollout and rollback

The approved content is Appendix A of `30-day-signals-brief.md`. In the code it is `legacy/data/extras-track-2.js`.

## Who sees what

- Members who have started stay on version 1 (`extras-track.js`). Never edit that file for them: a test fails if it changes.
- New members, and members who haven't started, get version 2.
- A version 1 member can move with "See what changes" on Your 30 days. Restarting also puts them on version 2, and the page says so.
- Old ticks and answers are kept inside the member's own `trk` entry, under `past`.

## Before release

1. Put the ready-made email accounts link in `site-src/config.js` (`emailAccountsLink`). While it is empty, the Day 2 button is hidden and the build prints a warning.
2. Check the three Loom intro videos for Days 1 to 3. They were recorded for version 1, so version 2 hides them. To show them again, set `INTROS` to `true` in `legacy/data/extras-track-2.js` and rebuild.
3. Run `npm run build` and `npm test`.

## Release

1. Take a backup or snapshot of the database in MongoDB Atlas. No migration or database command is needed.
2. Merge `signals-plan-v2` into `main` and push. Render builds and deploys it.
3. Sign in as a member who has started: same day, ticks and answers as before.
4. Create a new test member: Day 1 is "Pick your niche, offer, price and signals".
5. Run a refund check on one member in Admin and compare it with the same check from before the release.

## Rollback

**First choice, no code change.** In Render, set the environment variable `PLAN_VERSION` to `1` and redeploy. New members get version 1 again, and the move card is hidden. Members already on version 2 stay on it with their progress.

**Avoid rolling the code back to before version 2 once someone has started it.** The old code can't read version 2 ticks, so those members would see an empty plan and a refund check of 0. Nothing is deleted, and it all comes back when the new code is deployed again.

## Easy changes

- Daily numbers: `quotas` in `extras-track-2.js`.
- WhatsApp number, FoxReach link and email accounts link: `site-src/config.js`.
- Steps can be reordered freely. Never change or reuse a step's `tid`.
