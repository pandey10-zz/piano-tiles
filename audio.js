// A tiny piano made with the Web Audio API, so no sound files are needed.
const SEMITONES = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };

let audio = null;

// Browsers only allow sound after a click or key press, so this runs on Play.
function startAudio() {
  audio ??= new AudioContext();
  audio.resume();
}

// "A4" -> 440. Each semitone multiplies the frequency by the 12th root of 2.
function noteToFrequency(note) {
  const name = note.slice(0, -1);
  const octave = Number(note.slice(-1));
  const semitonesFromA4 = SEMITONES[name] - 9 + (octave - 4) * 12;
  return 440 * 2 ** (semitonesFromA4 / 12);
}

function playTone(frequency, volume, seconds, type) {
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;

  // Quick attack then a long fade, like a hammer hitting a string.
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + seconds);

  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + seconds);
}

// Layering quieter, shorter overtones on the main pitch makes it sound struck.
function playNote(note) {
  const frequency = noteToFrequency(note);
  playTone(frequency, 0.22, 1.4, "triangle");
  playTone(frequency * 2, 0.07, 0.8, "sine");
  playTone(frequency * 3, 0.03, 0.4, "sine");
}

function playMistake() {
  playTone(98, 0.16, 0.5, "sawtooth");
  playTone(104, 0.16, 0.5, "sawtooth");
}
