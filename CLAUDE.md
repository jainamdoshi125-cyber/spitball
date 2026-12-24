# Spitball: project notes

Spitball is a daily guessing game owned by Jai (GitHub: `jainamdoshi125-cyber`). A picture rebus unlocks the day's theme, then the player answers five questions with a number. The closer the guess, the higher the score. It is modeled on quick daily games like Wordle, MapTap and Krillion.

Jai is a product manager, not an engineer. Explain changes in plain language, say what was tested and what was not, and never ask him to edit code himself.

## Where it lives

- Live game: https://spitball.uk/ (bought October 2026 at Cloudflare Registrar, pointed at Vercel with DNS-only CNAME records; `www` redirects to it)
- Original Vercel address, still working: https://spitball-kappa.vercel.app/ (Vercel, free Hobby plan)
- Second copy: https://jainamdoshi125-cyber.github.io/spitball/ (GitHub Pages)
- Code: https://github.com/jainamdoshi125-cyber/spitball, branch `main`

Pushing to `main` publishes to both addresses automatically within a minute or two. There is no build step.

## Files

- `index.html`: the whole game. Layout, styling, scoring, share popup and keyboard handling are all in this one file.
- `puzzles.js`: the puzzles, one per day, keyed by date (`YYYY-MM-DD`).
- `README.md`: how to add a puzzle and the writing rules.
- `admin.html`: the private admin page with the analytics charts. It lives at `/admin.html` on the live site and needs the admin login.
- `supabase/setup.sql`: the database setup (tables, locks and the one function the game calls). Safe to run again.

## Analytics

The game sends one anonymous record per round to a small Supabase database (free plan, project `ynvrlordngosyrxebsqr`, owned by Jai). There is no login for players and no name: just a random ID saved on the device.

- The game's public key (in `index.html` and `admin.html`) can only call `log_round`, which adds or updates one round. It cannot read anything. It is meant to be public.
- Reading the data needs a Supabase login that is listed in the `admins` table. Jai's login is the only one.
- Never put the database password or a secret key in this repository. It is public.
- The game sends the whole round so far after each step, and the database keeps the fullest version. Every send is fire-and-forget: if it fails, the game carries on.
- A device's second round on the same day is marked `replay` once it has seen the theme screen. The admin page leaves replays out of guesses, scores and rebus answers, because the player already knows the answers.
- Copies opened on `localhost` do not report, so test runs stay out of the numbers.
- Jai's own devices are left out. Signing in on the admin page marks that browser (`spitball.notrack` in its storage), so the game stops reporting from it, and adds its device ID to the `ignored_devices` table, so rounds it already sent are filtered out of every chart. This is per browser and per web address. A button at the bottom of the admin page switches it back.
- The admin page downloads every round and adds the numbers up in the browser. That is fine for thousands of rounds. If the game grows far past that, move the adding-up into the database.
- "Share Your Results" is recorded as `shared_text` when a share goes through (or when the text message fallback opens). A share sheet that is opened and closed without sharing is not recorded. Which app they picked is not visible to the page.
- Supabase pauses a free project after about a week with no activity.

## How a day works

1. Rebus screen. Pictures only, never letters. Three tries. A hint appears after the second wrong guess. "Give up and show me" is always available. The rebus earns no points.
2. Theme screen. Shows the theme, then the rebus answer in a big hot pink highlight under "The pictures said", then a short "on this day" story. The story's key name is plain bold, not highlighted, so players do not mistake it for the answer (Jai's call, November 21, 2026).
3. Five number questions, easy to hard.
4. Final score, a per-question breakdown, and a share popup.

One play per day: the round is saved on the device after every step (`spitball.progress` in its storage). Opening the game again the same day picks up where the player left off, or shows the final score if they finished. It never starts over, and the share popup does not reopen by itself (the "Share my result" button still works). A return visit carries on the same analytics record, so it is not counted as a new round. For testing, add `?reset` to the address (`spitball.uk/?reset`) to start today's round over on that device; analytics marks that round as a replay.

The puzzle changes for everyone at 12:01 AM Eastern time. If a day has no puzzle, the most recent earlier one is shown.

## Daily puzzle workflow

Automatic with a review window (Jai's choice, December 16, 2026). Every day at 5 PM Eastern a check-in in the main Spitball chat drafts the next day's puzzle, fact-checks it, plays a test round and sends Jai the draft (answers hidden unless he asks). At 9 PM Eastern a second check-in publishes it, unless Jai has replied asking for a change (apply it) or a hold (do not publish). The 9 PM check-in then schedules the next day's 5 PM draft, so the routine keeps itself going. The step-by-step recipe for both check-ins lives in the "Daily routine" section of the private queue doc (below). If the chain ever breaks, the nightly 7:58 PM reminder will notice a missing puzzle. When Jai asks for a puzzle himself, send him the hook, rebus, theme, snippet, five questions, levels and sources, and publish when he says so.

`puzzles.js` is public, so anyone can read it. Add a puzzle the evening before it goes live, never weeks ahead.

Planning ahead: Jai can approve several days at once. Approved puzzles that are not live yet wait in a private claude.ai Project doc (`claude/spitball-puzzle-queue.md` in the Spitball project), never in this repository. For each one, a check-in scheduled into the main Spitball chat session (send_later, 7:15 PM Eastern the evening before) adds it to `puzzles.js`, plays a test round, pushes and sends Jai a spoiler-free note, so answers still only go public the night before. Do not rely on standalone one-time publish tasks that start a fresh session: on October 19, 2026 one ran and did not publish, and on October 29 one was promised but never created, so the October 30 puzzle went live late. The nightly 7:58 PM reminder task checks that tomorrow's puzzle is in and pings Jai if it is not.

## Puzzle writing rules

- The hook is a real event that happened on that calendar date. Verify the date with a web search.
- The theme is one level broader than the hook (a film becomes the movies, a shipwreck becomes the ocean). Narrow single-topic days exclude people, so avoid them.
- At most one or two questions about the hook itself. The other questions should be things anyone can reason toward.
- Every answer is a whole number, and every question states its unit (Jai's rule, November 9, 2026). Never use an answer with a decimal or fraction. If the true figure is not whole, change the unit or the question until it is (millions to thousands, miles to feet), or pick a different fact. Do not round a real figure just to make it fit.
- No obscure questions that feel impossible (Jai's rule, November 9, 2026). Every question, including Q4 and Q5, must be something a general player can picture and reason toward. If the only "hard" option is an obscure fact, make that slot a fun medium question instead, and label its level honestly.
- Plain, simple wording (Jai's rule, November 21, 2026, because some players were confused by the wording). Write every question so a tired person on a phone gets it on the first read:
  - Keep it short: one setup sentence at most, then the question. Aim for 15 words or fewer in total, and never more than 20.
  - The question sentence starts with "How many", "How much", "How old", "How long", "How tall" or "In what year", and asks for exactly one number.
  - Put the unit in the question itself in plain words ("in feet", "in dollars"), not in a separate clause.
  - Use everyday words. No "Counting each person only once", "which number president", "launched", "officially", "the smallest number it can have" or similar fine print. If a question needs a qualifier to be correct, find a simpler question.
  - No trick wording, no negatives ("how many do not"), no double conditions.
  - Before and after: "Counting each person only once, how many different people have been president of the United States?" becomes "How many people have been president of the United States?"; "A theater has to be a certain size to count as Broadway. What is the smallest number of seats it can have?" becomes "How many seats does a theater need to count as Broadway?"; "Calvin Coolidge was born in Vermont. Which number president was he?" is a question to drop, not reword.
- Keep questions on the easy side, the hard slots especially (Jai's rule, November 16, 2026). Simple, fun, well-known answers beat impressive ones: the Genie's wishes, Mickey's age, a king's age.
- No gotcha questions whose answer hinges on a trick of the name (Jai's call, December 11, 2026: "How many sides does a boxing ring have?" was "really bad").
- No questions that need insider knowledge of a name: say "a rugby team", not "the All Blacks" (December 13, 2026).
- No vague figures that "can be varied" (emperor penguin height, snow-to-rain ratio), and no disputed facts or dates. If sources disagree, pick a different question.
- Before proposing anything, search `puzzles.js` for the question, the answer topic and the rebus, and read the rejected-questions notes in the private queue doc. Jai notices repeats.
- The snippet must not give away any answer, including the year if a question asks for it.
- The rebus pictures can be loose, but the accepted answers are strict (Jai's rule, November 11, 2026, after "car ball" passed for "carpool"). `answers` (lowercase, no spaces) holds only the real answer, its word forms (plural, -ing, -er) and true synonyms that mean the same thing. Never list a description of the pictures ("car8ball", "careightball") or a half-solved reading. The game itself forgives one typo (two for answers of 10 letters or more, none for 4 letters or fewer), so do not add misspellings either.
- Each puzzle carries three themed `hype` lines and three themed `oof` lines for great and terrible guesses.
- Every fun fact ends with one emoji that fits the fact, after the final period.
- Check every fact against a source before publishing.

## Scoring

Each question gives a closeness score from 0 to 100. An exact answer is 100, and anything else caps at 99.

- Weights: questions 1 and 2 count once, question 3 counts double, questions 4 and 5 count triple. A perfect day is 1,000.

Distance scoring applies to every puzzle from October 8, 2026 (Jai's design):

- Numbers score by plain distance from the answer, in either direction. On an answer of 20, a guess of 10 and a guess of 30 score the same. Percent off is `|guess - answer| / answer`, and closeness is `100 / (1 + (percentOff / range)^1.5)`.
- The range is how far off earns 50, and it comes from the question's `level`: Easy 40, Easy-medium 47, Medium 55, Medium-hard 63, Hard 70. Easy is tightest and hard is loosest, so the same miss costs more on an easy question. Jai set the two ends: two away on an answer of 12 scores 79, and 150,000 on an answer of 238,855 scores 69.
- A question only needs `spread` when it should break from its level's range. Leave it out otherwise.
- Lowball rule: a guess of 0 to 5 on an answer of 50 or more keeps only a quarter of its score. Without it a throwaway low guess would still earn about a third, because a guess can never be more than 100% too low.
- Whole-number answers also score by steps away (`100 - 15 * steps`: one away is 85, two away is 70, three is 55), and the player keeps the higher of the two scores.
- Years are unchanged: percent off is years off divided by how long ago the event was (treated as at least 20 years), then the same curve. The default spread is 35.

Puzzles dated October 7, 2026 and earlier keep the old rules in the code (scored by multiples, default spread 43, steps `105 - 20 * steps`, and the one-off `by: "distance"` on the Saturn question). Do not reuse those for new puzzles.

Jai's preferences on scoring: avoid giving 0 unless a guess is far off, and do not make scoring so generous that everyone lands in the same range.

## How to play popup

A browser that has never played sees a "How to play" popup once, over the rebus screen. It has three short points (the theme comes from today's date, the picture puzzle is just for fun, then five number questions where closer scores more), a "Let's go!" button and a close button. Closing it either way saves `spitball.howto` on the device so it never shows again. Browsers that already have a saved device ID or a round in progress are treated as returning players and never see it.

## Today's high score

The final screen shows today's high score under the verdict badge, and gives a big green congrats when the player sets it.

- The game calls the database function `day_high` with the puzzle day and the player's device ID. It gets back numbers only (the best finished score from other players, the best overall, and how many finished), so the rest of the data stays private.
- The game compares the other players' best with the player's own score: nobody else finished yet shows "You're in first!", beating it shows "New high score!", matching it shows a tie, and otherwise a plain "Today's high score: 912". Jai chose not to show the high score before the player has finished.
- It asks again every time the player comes back to the page, so someone checking later in the day sees the current number, or "You hold today's high score" if they still lead.
- Only first plays count: a `?reset` replay cannot set it. Devices in `ignored_devices` (Jai's own) never set it either, though they still see the congrats on their own screen.
- It can be faked by someone technical, because scoring happens in the browser and the answers are in a public file. Fixing that properly means scoring on the server.

## The player's own stats

Under the high score on the final screen: "Your best 884 · 7-day average 612 (5 games)", plus "🎉 New personal best" when today beats it (Jai's design, October 2026).

- "Your best" is all-time. The 7-day average covers today and the 6 days before, counting only days the player finished, so skipped days do not drag it down.
- The game calls the database function `my_stats` with its own device ID and the puzzle day. It returns that device's numbers from before today (best, games, and the count and sum over the previous 6 days), and the game adds today's score itself.
- It stays hidden on a player's first game ever and on a `?reset` replay. Only first plays count, one per day.
- A "player" is one browser on one device at one web address, so a new phone or cleared browser data starts fresh.
- The `my_stats` function was added to Supabase on October 14, 2026.

## Today's leaderboard

The leaderboard has its own page, opened with "🏅 See leaderboard" on the final screen (a view inside `index.html`, with `#leaderboard` in the address so the phone's back gesture returns to the score). Jai's design, October 2026.

- The final screen only shows one short line about where the player stands ("🎉 You're #4 today! Add your name to the leaderboard.", "✅ You're #4 on the leaderboard", "You're #34 of 120 today." or "You're now #18 of 140. You were #4 earlier.") and the See leaderboard button.
- The leaderboard page shows the player's line again, the name box when they can use it, the named top 15, a "Share my result" button and "Back to my score".
- The share popup also has a "🏅 See leaderboard" button (added October 18, 2026, because players were not closing the popup to find the leaderboard). It is hidden when the popup is opened from the leaderboard page itself.
- The board lists the top 15: players whose current rank is 15 or better. Each row shows the true rank among everyone who finished, and ties share a rank. From the October 18, 2026 puzzle onward (Jai's call, while the game is small) every top-15 player is listed: one who skipped adding a name gets a playful stand-in nickname such as "Lucky Otter" (`board_nickname` in the database, always the same for a device), shown in a lighter italic style, and the game invites them to add their own. Before that date only named players were listed, so there could be gaps.
- A player in the top 15 can add a name in three places: a strip at the top of the share popup (added October 18, 2026, because people were missing it), the leaderboard page, and by tapping their own row on the board, which carries a small ✏️ when they can add or change a name. Names are optional, public ("Shown to everyone who plays today"), at most 16 characters, with a small bad-word filter in the game. The last name used is saved on the device (`spitball.name`). The wording follows the player's situation:
  - Never added a name: "🏅 You're #4 today! Add your name to the leaderboard." with a name box and Add.
  - Has a saved name from an earlier day: the game puts them on today's board under that name automatically (Jai's call, October 20, 2026: assume the name, offer to change it). It is tried once a day per device (`spitball.autoname`); if it does not go through, they get the one-tap "🏅 You're #4 today! Add to the leaderboard as Jai?" with "Add as Jai" and "✏️ Use a different name" instead.
  - On today's board under their own name: the share popup shows one small line, "✅ On today's leaderboard as Jai (#4) · Change name", and the leaderboard page shows "✅ You're #4 on the leaderboard. As Jai. Nice work." with a small "Change name" link. The ✏️ on their own row still works.
  - Not in the top 15, a replay, Jai's own device, or a name Jai has hid: no strip.
- While someone types a name in the share popup, the popup moves to the top of the screen so the phone keyboard cannot cover it.
- Ranks can only go down during the day, because scores never change once someone finishes. The rank is worked out again whenever the player returns; the best rank they reached is remembered on the device (`spitball.peak`), so someone pushed out of the top 15 sees where they were.
- Database: the `board_names` table (one name per device per day, plus a `hidden` flag), `day_board` (the named top 15, how many finished, how many scored above a given score, and the asking device's own name) and `board_submit` (checks the round is that device's finished first play and still in the top 15). The public key cannot read the names table directly.
- Only first plays count, and devices in `ignored_devices` (Jai's) never appear or submit; on them the game still shows the board and a rank.
- The admin page has a "Leaderboard" card for the chosen day: the top 15 as players see it (named, nickname or no name), each with Rename and, for named entries, Hide or Show; named players who dropped out of the top 15 are listed underneath with Hide. Rename (added November 2, 2026, so Jai keeps name-changing rights even though his own devices are left off the board) calls the same `board_submit` step the game uses, with that player's device and round from the admin data, so it works for anyone currently in the top 15 and the player sees the new name too. A hidden name stays hidden even if renamed. Jai accepts that scores could be faked.
- The leaderboard table and functions were added to Supabase on October 17, 2026, and widened from 10 to 15 places the same night.

## Yesterday's winner

The rebus screen opens with a small banner naming yesterday's #1 (Jai's idea, December 16, 2026): "👑 Yesterday's winner: Priya (942)" and "Can you take them on today? Let's find out."

- It reads yesterday's board through the same public `day_board` step as the leaderboard, so no database change was needed and the same rules apply: names Jai has hidden never show, Jai's own devices are left out, and a winner who skipped adding a name shows their stand-in nickname (in italics).
- "Yesterday" is the calendar day before today's puzzle date.
- Ties name everyone tied ("Priya and Sneaky Moose"; past two, "and 2 more"). If yesterday's winner is this device it says "👑 You won yesterday with 960!" and "Can you defend your crown?" (or "You tied for first" when shared).
- Nothing shows if nobody finished yesterday, if the #1 name was hidden, or if the database does not answer.
- It only appears on the rebus screen. If the answer arrives while the player is already typing a guess, it waits, so the screen never shifts under the keyboard. When the keyboard opens, the existing keyboard handling scrolls the banner out of view and the pictures and answer box sit exactly where they did before.

## Badges

Jai's picks, December 24, 2026. Seven badges, each belonging to one browser on one device (like the player's stats):

- 🏆 Daily Champ: #1 when the day ends. Shows as a count ("x3"), with bronze, silver and gold at 1, 5 and 10.
- 👑 Defended the Crown: won two days in a row. Shows as a count.
- 🌟 900 Club: scored 900 or more. Shows as a count.
- 📅 On a Roll: finished days in a row, 3 / 7 / 30. The leaderboard page also shows the current streak.
- 📣 Hype Squad: shared the result (text or copy) on 10 days.
- 🔥 Mind Reader: rebus solved on the first try 5 days in a row.
- 🧩 Picture Perfect: rebus solved on the first try 10 / 25 / 50 times.

How it works:

- The database function `my_badges` returns this device's first plays from before today, one entry per day, with only finished, score, rebus first try, shared, and whether it won the day. The game adds today's round itself and works the badges out, so they are right before today's round finishes saving. Past play since October counts.
- "Won the day" means the top finished first-play score once the day is over, ties included, with Jai's devices left out. So Daily Champ and Defended the Crown arrive the day after. A winner whose name Jai hid still gets the badge (it is private to them).
- Replays (`?reset`) never count. Jai's own devices never win a day.
- Final screen: a green "🎉 New badge!" box lists anything new since this device last looked (`spitball.badges` in its storage), so the first time a regular sees it they get all their past badges at once. Count badges are new again each time the count goes up; the others at each new tier. Sharing for the 10th time unlocks Hype Squad on the spot.
- Leaderboard page: "Your badges · 6 of 7" under the board, every badge as a tile with progress toward the next tier; locked ones are dimmed.
- If `my_badges` is missing or does not answer, nothing about badges shows.

## Result screens and sharing

- After each answer: a themed reaction line, a bar showing where the guess landed, "You said" and "Answer", a fun fact, and the points. Only a true 0 touches the end of the bar.
- The final screen shows the score as a number only (no "out of 1,000"), a verdict badge and the breakdown.
- Never show "Play again" or "How scoring works".
- The share popup opens just after the final score appears. It has "Share Your Results" (opens the phone's share sheet with the result filled in), "Copy to clipboard" and a close button.

The shared text is exactly this shape:

```
spitball.uk: 421
🏆 Today's top score
🧩Rebus: Try 2
100👑 12🙈 87👌 45🤷 0💩
Oct-6-26
```

- The second line only appears for a player who stands out today (Jai's design): "🥇 First to finish today" (nobody else had finished when they did; remembered on the device as `spitball.first`), "🏆 Today's top score" (beat everyone so far), "🤝 Tied for the top score", or "🏅 #4 on today's leaderboard" (anyone else in the top 15). Everyone else gets no line. Jai tried "#4 of 38 so far" for everyone on October 17, 2026 and went back to this while the game is small. It is worked out when the text is made, replays never get one, and if the answer arrives after the share popup has opened, the popup text and link update in place.
- The first line starts with the game's address (`spitball.uk`, lowercase) in place of the name, so phones make it a tappable link. Jai chose this over a separate address line.
- The score digits are Unicode bold digits, because text messages cannot carry real bold.
- The text starts with an invisible zero-width space. Without it, iPhones read the opening word and colon as a web address and paste the result percent-encoded. Do not remove it.
- Emoji by closeness: 100 👑, 90+ 🤏, 75+ 👌, 60+ 👍, 40+ 🤷, 20+ 🫣, 10+ 🙈, under 10 💩.
- "Share Your Results" opens the phone's own share sheet (iMessage, WhatsApp, Messenger and so on) using the browser's share feature, with the text only and no separate web address. Jai asked for this in October 2026, replacing the earlier rule that it stay a plain `sms:` link. The button is still an `sms:` link underneath: where there is no share sheet (some desktop browsers, some in-app browsers) the tap falls through to it and opens a text message. If the share sheet refuses, it opens a text message too; if the player closes the sheet, nothing happens.

## Design

The look is called Arcade: a single dark design with a purple-black background, hot pink buttons, a cyan outline on the card, squarer corners and uppercase buttons. There is no light mode. Colors are tokens on `:root` in `index.html`.

The game is built for phones first. Jai tests on an iPhone 16 in Safari.

## iPhone keyboard handling

Safari shifts the screen when the keyboard opens. The game works around this in `index.html`:

- A tap on an answer box is handled directly and focuses it with `preventScroll`.
- The box is invisible for an instant as it takes focus (`calmFocus`), because Safari does not shift the screen for a box it cannot see.
- A wrong rebus guess updates the card in place so the keyboard stays up.
- On a question, the number keypad has no Go key, so `keepTop` keeps the "Lock it in" button above the keyboard: if box and button fit with the page at the top it scrolls back to the top, otherwise it moves the page up just enough to show the button with a small margin (October 20, 2026, after long questions hid it; the first version double-counted Safari's own shift and scrolled too far). On a phone too small to show both, the button wins over the top of the question.

Do not make the rebus screen smaller to solve keyboard problems. Jai likes its current size.

## Before pushing a change

- Play a full round in a headless browser at phone size (about 390 pixels wide) and check for script errors.
- For scoring changes, print sample scores and include them in the summary to Jai.
- Real iPhone behavior (keyboard, Messages, clipboard) cannot be tested from a cloud session. Say so, and ask Jai to confirm on his phone.

## Writing style

- Never use the em dash character anywhere: replies, code comments, or game copy.
- Game copy is short, plain and playful.

## Roadmap, in Jai's order

1. **Analytics and a private admin page.** Built in October 2026 (see Analytics above). Original brief: needs a small database (Supabase free tier was the suggestion; Jai creates the account). The game sends one anonymous record per round, keyed by a random ID saved on the device, with no login. Collect:
   - daily unique players (bar per day)
   - hour of day played (bar chart: hour across the bottom, players up the side)
   - average closeness per question (five bars per day)
   - every guess on every question, to set spreads from real data
   - wrong rebus answers people typed, to find answers worth accepting
   - drop-off: opened, solved the rebus, finished all five, shared
   - share rate, split by text and copy
   - returning players day over day
   - how many different days each player has played so far (added at Jai's request, next to returning players)
   - the spread of total scores
2. **Custom domain.** Done in October 2026: `spitball.uk`. Original brief: Jai will buy one. Attach it in Vercel, then add the address as its own line in the shared text so it becomes a tappable link.
3. **Saved results and streaks.** One play per day, saved on the device, was built in October 2026 (see How a day works). Streaks arrived with badges in December 2026 (On a Roll and the current streak on the leaderboard page). Still to do: accounts later if needed, so badges can follow a player across phones.
4. **Smaller upgrades and mobile polish** as Jai reports them.

## Things to keep in mind

- The name "Spitball" passed one web search for existing games. It has not been checked against the trademark database. The domain is `spitball.uk`.
- The anonymous device ID is saved per web address, so the same phone counts as a different player on `spitball.uk`, the Vercel address and the GitHub Pages copy.
- Vercel's free plan is for personal, non-commercial use. If the game ever makes money, it needs a paid plan or a different host.
- Earlier names were Ballpark Daily, The More You Know, and Give or Take. "Give or Take" and "Ballpark" are existing daily estimation games, which is why they were dropped.
