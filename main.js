// Connects the rules in game.js to the page: drawing, input, menu, best score.
const KEYS = ["d", "f", "j", "k"];
const COLORS = { ivory: "#f4f3ee", line: "#cfd2ca", ebony: "#141716", hit: "#c3cbc4", red: "#b3262e" };
const BEST_KEY = "piano-tiles-best";

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const menu = document.getElementById("menu");
const message = document.getElementById("message");
const songList = document.getElementById("songs");
const playButton = document.getElementById("play");
const scoreText = document.getElementById("score");
const bestText = document.getElementById("best");

let song = SONGS[0];
let game = new Game(song.notes);
let playing = false;
let lastTime = 0;
let best = loadBest();

// Storage can be blocked (private windows), and the game should still work.
function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  try {
    localStorage.setItem(BEST_KEY, best);
  } catch {
    // The best score just won't be remembered next time.
  }
}

function buildSongList() {
  SONGS.forEach((option, index) => {
    const label = document.createElement("label");
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "song";
    radio.checked = index === 0;
    radio.addEventListener("change", () => {
      song = option;
    });
    label.append(radio, option.title);
    songList.append(label);
  });
}

function startGame() {
  startAudio();
  game = new Game(song.notes);
  playing = true;
  menu.hidden = true;
  scoreText.textContent = 0;
}

function finishGame() {
  playing = false;
  playMistake();

  const isBest = game.score > best;
  if (isBest) {
    best = game.score;
    bestText.textContent = best;
    saveBest();
  }

  const reason = game.mistake.reason === "missed" ? "A tile got past you." : "That was the wrong lane.";
  const tiles = game.score === 1 ? "1 tile" : `${game.score} tiles`;
  message.textContent = `${reason} You hit ${tiles}${isBest ? ", a new best." : "."}`;
  playButton.textContent = "Play again";

  // Leave the red tile on screen for a moment before the menu covers it.
  setTimeout(() => {
    menu.hidden = false;
    playButton.focus({ preventScroll: true });
  }, 900);
}

function tapLane(lane) {
  if (!playing) return;
  const note = game.tap(lane);
  if (note) {
    playNote(note);
    scoreText.textContent = game.score;
  } else if (game.over) {
    finishGame();
  }
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(canvas.clientWidth * ratio);
  canvas.height = Math.round(canvas.clientHeight * ratio);
}

function draw() {
  const { width, height } = canvas;
  const laneWidth = width / LANES;
  const rowHeight = height / VISIBLE_ROWS;

  const drawTile = (row, lane, color) => {
    const top = height - (row - game.scroll + 1) * rowHeight;
    context.fillStyle = color;
    context.fillRect(lane * laneWidth, top, laneWidth, rowHeight);
  };

  context.fillStyle = COLORS.ivory;
  context.fillRect(0, 0, width, height);

  const firstRow = Math.max(0, Math.floor(game.scroll));
  for (let row = firstRow; row < game.scroll + VISIBLE_ROWS; row++) {
    drawTile(row, game.laneOf(row), row < game.score ? COLORS.hit : COLORS.ebony);
  }

  if (game.mistake) {
    // A missed tile is already below the board, so show it one row higher.
    const row = game.mistake.reason === "missed" ? game.mistake.row + 1 : game.mistake.row;
    drawTile(row, game.mistake.lane, COLORS.red);
  }

  context.fillStyle = COLORS.line;
  for (let lane = 1; lane < LANES; lane++) {
    context.fillRect(Math.round(lane * laneWidth), 0, 1, height);
  }
}

function frame(time) {
  // Capping the step stops the board from jumping after a hidden tab or a lag.
  const seconds = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  if (playing) {
    game.update(seconds);
    if (game.over) finishGame();
  }

  draw();
  requestAnimationFrame(frame);
}

canvas.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  const box = canvas.getBoundingClientRect();
  const lane = Math.floor(((event.clientX - box.left) / box.width) * LANES);
  tapLane(Math.min(LANES - 1, Math.max(0, lane)));
});

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
  const lane = KEYS.indexOf(event.key.toLowerCase());
  if (lane !== -1) tapLane(lane);
});

playButton.addEventListener("click", startGame);
window.addEventListener("resize", resizeCanvas);

buildSongList();
bestText.textContent = best;
resizeCanvas();
requestAnimationFrame(frame);
