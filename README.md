# FlareUp

FlareUp is a fire-matching puzzle game where you close in from both sides on what's between, growing small sparks into roaring blazes before you run out of matches.

**[Play it here](https://dwyergamedesign.github.io/FlareUp/)**. It's made for phones and works on desktop too.

## How to play

- Find two fires of the same color with one square between them. Swipe one toward the other, or tap both.
- They close in on the fire in the middle and leave one bigger fire there. New fires ignite where the outer two were.
- **Flare-up:** if the middle is the same color too, it is engulfed. All three numbers add together and the middle counts twice, so trap your biggest fire there.
- **Snuffed out:** if the middle is another color, its number is lost. Watch out for big ones.
- **Spread:** hold a fire of 8 or more to kill it and split its number evenly among the fires touching it. A different color ignites in its place, which can open new matches. Each spread raises the size the next one needs by 8: 8, 16, 24, 32 and so on.
- Play as long as you can and grow the biggest fire. The run ends when there are no matches left and no fire big enough to spread.
- Pause for a few seconds and two fires you can match are ringed. Turn hints off in the menu if you'd rather find them yourself.
- Fires change as they grow, with new looks at 4, 16, 64, 256 and 1024.
- The first visit starts with a three-move lesson. Replay it any time from the menu: How to play, then Practice. Your run is kept.
- Your run is saved after every move, so you can close the page and pick it up later.

## Running it locally

Open `index.html` in a browser. There is nothing to install or build.

To adjust the difficulty, edit the constants near the top of the script in `index.html`.
