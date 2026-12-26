# Piano Tiles

A small browser game. Black tiles slide down four lanes, and each one you tap plays the next note of a song. It speeds up as you go, and one mistake ends the run.

## Play

Open `index.html` in a browser. There is nothing to install.

- **Keyboard:** `D` `F` `J` `K`, one key per lane
- **Phone or mouse:** tap the lane

Songs: Ode to Joy, Für Elise, and Twinkle, Twinkle.

## How it works

Plain HTML, CSS and JavaScript, with no libraries.

| File | What it does |
|---|---|
| `game.js` | The rules: tiles, speed, score, and what counts as a mistake |
| `main.js` | Draws the board on a canvas and handles input and the menu |
| `audio.js` | Makes the piano sound with the Web Audio API |
| `songs.js` | The melodies, written as note names |

To add a song, add its title and notes to the list in `songs.js`.
