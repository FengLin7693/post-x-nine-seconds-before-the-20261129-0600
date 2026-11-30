# Nine seconds before the deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/FengLin7693/post-x-nine-seconds-before-the-20261129-0600/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/FengLin7693/post-x-nine-seconds-before-the-20261129-0600/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

$100 across 50 places. Deadline December 1, 2026 at 14:00 Beijing time (UTC+8). [Bounty](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600)

The 9-second countdown video shows fictional entries landing for a $100 prize pool and a leaderboard locking at 00:00. Final Commit is the last entry. The last frame reads “SUBMITTED — just in time.” The MP4 is 1280 × 720, H.264 at 30 fps.

Download `nine-seconds.mp4` from the repository root. The final 2.5 seconds overlay the official landscape referral card with Feng’s code `9br1bes9` and his referral link visible on screen. [make.fun press pack](https://make.fun/press/manifest.json)

## Phone posting

From your public X account, compose a post and attach the finished MP4 directly as a native video. The suggested caption is below.

> 9 seconds left. One last commit, one last entry — then the deadline hits. This is what the final seconds before a make.fun bounty closes feel like. @makefunai makefun-mask-sidecar-quartz

The kit also supplies this exact line. To fit both the line and the play code in X's standard composer, use the compact caption below.

> One last commit. One last entry. 9 seconds left.
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-mask-sidecar-quartz

Publish before the deadline, then choose **Share → Copy link** on your post. Keep the post and account public through results. Replace the placeholder in `POST.json` with Feng's own video post URL. Commit and push the completed manifest. Send the resulting commit SHA and the recorded Codex transcript bundle covering the video render and repository build to the make.fun submission session.

Run the manifest copy locally with Node.js 22.18 or later.

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
