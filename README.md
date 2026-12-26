# FlareUp

FlareUp is a fire-matching puzzle game where you close in from both sides on what's between, growing small sparks into roaring blazes before you run out of matches.

**[Play it here](https://dwyergamedesign.github.io/FlareUp/)**. It's made for phones and works on desktop too.

## How to play

- Find two fires of the same color with one square between them. Swipe one toward the other, or tap both.
- They close in on the fire in the middle and leave one bigger fire there. The fires behind each of the outer two slide one square in after them, and new fires ignite at the far ends. Water bombs in the way get dragged along too, and bombs next to a merge get knocked about.
- **Merge:** two fires of the same color side by side can merge. Swipe one into the other, or tap both. Their numbers add up where the second one was, and the fires behind the first slide in after it.
- **Flare-up:** if the middle is the same color too, it is engulfed. All three numbers add together and the middle counts twice, so trap your biggest fire there.
- **Snuffed out:** if the middle is another color, its number is lost. Watch out for big ones.
- **Quadfire:** four fires of one color in a square glow. Tap any of them and all four burn together there. Their numbers add up and the total doubles.
- **Megafire:** squares of one color that overlap join into one glowing shape. Tap any fire in it and they all burn together there. Their numbers add up and the total is multiplied by 2 for every four fires (rounded down): x3 for six or seven, x4 for eight.
- **Purple:** from move 25, new fires can be purple as well as red, green, blue and yellow, so matches get harder to find.
- **Water bomb:** from move 15, colored water bombs appear with a countdown of 8 moves. Each bomb shows the fire it needs: defuse it by swiping a fire of its color at least that big into it, or by matching two fires over it that add up to at least that much. The first bomb needs 3, and each later one needs 1 more for every 5 moves played since move 15 (never more than the biggest fire on the board when it appears). If the countdown runs out, it goes off, puts out every fire and ends the run. Each bomb comes a move sooner than the last, down to one every 6 moves, and more than one can be up at once. Bombs never appear in corners or anywhere two fires could not close in on them, and the first one of a run always appears away from the edge.
- **Score:** every match adds the fire it makes to your score, and a Quadfire adds its total. A big fire scores again each time it burns, so keeping it alive pays off.
- Play as long as you can. The run ends when a water bomb goes off, or when there are no matches, merges or Quadfires left, and shows your score and your biggest fire, each with its best.
- Pause for a few seconds and two fires you can match are ringed. Turn hints off in the menu if you'd rather find them yourself.
- Fires change as they grow, with new looks at 4, 16, 64, 256 and 1024.
- The first visit starts with a four-move lesson. Replay it any time from the menu: How to play, then Practice. Your run is kept.
- Your run is saved after every move, so you can close the page and pick it up later.

## Daily run

Every day there is one Daily run, opened from the menu (a yellow dot on the menu button means today's is waiting).

- Everyone gets the same board that day, and the same moves bring the same new fires and water bombs. The day follows the player's own clock.
- You get one try. It can't be restarted, but it is saved like any run, so you can switch back to your endless run and return to it.
- Each day has a goal, such as making a red fire of 64, setting off a Megafire of 6 fires or scoring 400 within 30 moves. It shows under the score, and the end of the run says whether you made it.
- Finishing a Daily run on consecutive days builds a streak.
- The Daily run has its own leaderboard for the day, and doesn't change your endless bests.

The goals and their targets are in `GOALS` near the top of the script in `index.html`.

## Leaderboard

When a run ends, players can enter a name and submit their score, and see the top 10 scores. The menu has a Leaderboard button too. Scores are kept in a Google Sheet through a small Google Apps Script web app.

To set it up:

1. Make a Google Sheet. Name its first tab `Scores` (the script adds it if it's missing).
2. In the sheet, open Extensions, then Apps Script. Replace the code with [`leaderboard/Code.gs`](leaderboard/Code.gs) and save.
3. Click Deploy, then New deployment. Pick the type **Web app**, set Execute as **Me** and Who has access **Anyone**, then Deploy and allow access.
4. Copy the Web app URL (it ends in `/exec`) into `LEADERBOARD_URL` near the top of the script in `index.html`.

After changing the script later, use Deploy, then Manage deployments, edit the deployment and pick a new version, so the URL stays the same. With `LEADERBOARD_URL` empty, the leaderboard is hidden.

Daily run scores go in the same sheet with the day in a sixth column, `Day`. The script adds that column to an older sheet. Until a script with Daily support is deployed, the game shows the Daily leaderboard as unavailable and doesn't send Daily scores, so they never mix with the endless ones.

Scores are sent from the player's browser, so someone determined could send a fake one. Delete bad rows in the sheet.

## Running it locally

Open `index.html` in a browser. There is nothing to install or build.

To adjust the difficulty, edit the constants near the top of the script in `index.html`.
