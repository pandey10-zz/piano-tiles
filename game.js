// The rules of the game. Nothing here touches the page, the canvas or sound.
const LANES = 4;
const VISIBLE_ROWS = 4;
const START_SPEED = 2.4; // rows per second
const SPEED_PER_HIT = 0.025;
const MAX_SPEED = 8;

class Game {
  constructor(notes) {
    this.notes = notes;
    this.lanes = []; // lanes[row] is the lane that holds that row's tile
    this.score = 0; // also the row number of the next tile to hit
    this.scroll = -1; // rows scrolled so far; -1 leaves a gap under the first tile
    this.moving = false; // the board waits for the first correct tap
    this.over = false;
    this.mistake = null; // { row, lane, reason } once the game ends
  }

  get speed() {
    return Math.min(MAX_SPEED, START_SPEED + this.score * SPEED_PER_HIT);
  }

  // Tiles are created as needed, never twice in a row in the same lane.
  laneOf(row) {
    while (this.lanes.length <= row) {
      const previous = this.lanes[this.lanes.length - 1];
      let lane;
      do {
        lane = Math.floor(Math.random() * LANES);
      } while (lane === previous);
      this.lanes.push(lane);
    }
    return this.lanes[row];
  }

  update(seconds) {
    if (!this.moving || this.over) return;
    this.scroll += this.speed * seconds;

    // The next tile has slid completely off the bottom.
    if (this.scroll >= this.score + 1) {
      this.scroll = this.score + 1;
      this.end(this.laneOf(this.score), "missed");
    }
  }

  // Returns the note to play, or null if the tap was wrong or ignored.
  tap(lane) {
    if (this.over) return null;
    if (this.score - this.scroll >= VISIBLE_ROWS) return null; // not on screen yet

    if (lane !== this.laneOf(this.score)) {
      this.end(lane, "wrong");
      return null;
    }

    const note = this.notes[this.score % this.notes.length];
    this.score += 1;
    this.moving = true;
    return note;
  }

  end(lane, reason) {
    this.over = true;
    this.mistake = { row: this.score, lane, reason };
  }
}
