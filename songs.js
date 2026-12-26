// Each tile plays the next note. Songs loop, so a run can go on forever.
// All three melodies are in the public domain.
const SONGS = [
  {
    title: "Ode to Joy",
    notes: `
      E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4
      E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4
      D4 D4 E4 C4 D4 E4 F4 E4 C4 D4 E4 F4 E4 D4 C4 D4 G3
      E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4`,
  },
  {
    title: "Für Elise",
    notes: `
      E5 D#5 E5 D#5 E5 B4 D5 C5 A4
      C4 E4 A4 B4 E4 G#4 B4 C5
      E4 E5 D#5 E5 D#5 E5 B4 D5 C5 A4
      C4 E4 A4 B4 E4 C5 B4 A4`,
  },
  {
    title: "Twinkle, Twinkle",
    notes: `
      C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4
      G4 G4 F4 F4 E4 E4 D4 G4 G4 F4 F4 E4 E4 D4
      C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4`,
  },
].map((song) => ({ ...song, notes: song.notes.trim().split(/\s+/) }));
