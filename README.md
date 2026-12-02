# Flare Up

Flare Up is a fire-matching puzzle game where you close in from both sides to engulf what's between, growing small sparks into roaring blazes before your moves run out.

**[Play it here](https://dwyergamedesign.github.io/FlareUp/)**. It's made for phones and works on desktop too.

## How to play

- Find two fires of the same color with one square between them. Swipe one toward the other, or tap both.
- They engulf the fire in the middle and leave one bigger fire there. New fires ignite where the outer two were.
- **Flare-up:** if the middle is the same color too, all three numbers add together and double.
- If the middle is another color, the switch above the board decides. **Middle adds:** its number is added. **Half survives:** half is added, rounded down. **Rival dies:** its number is lost.
- **Spread** (can be switched off): hold a fire over 10 to split its number evenly among the fires touching it. They keep their colors. It costs a move.
- Grow one fire to the target before you run out of moves.

## Running it locally

Open `index.html` in a browser. There is nothing to install or build.

To adjust the difficulty, edit `levelConfig` near the top of the script in `index.html`.
