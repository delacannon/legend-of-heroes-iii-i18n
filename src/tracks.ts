export interface Track {
  name: string;
  url: string;
}

export interface SongFiles {
  name: string;
  file: string;
  url: string;
  size: number;
}

const base = import.meta.env.BASE_URL;

// name, then the VGM's byte size
const SONGS: { name: string; vgm: number }[] = [
  { name: "01 White Witch Gueld", vgm: 456448 },
  { name: "02 Another Story of Heroes", vgm: 226345 },
  { name: "03 Ai wa kirameki no naka ni", vgm: 57641 },
  { name: "04 Little Heroes ~Music Box~", vgm: 3060 },
  { name: "05 Like a lion, I shall devour you!!", vgm: 96057 },
  { name: "06 Win!!", vgm: 78312 },
  { name: "07 Shiria & Goose", vgm: 48251 },
  { name: "08 Mountain Path", vgm: 96631 },
  { name: "09 Feel So Good", vgm: 140325 },
  { name: "10 Checking Station", vgm: 42163 },
  { name: "11 Cave", vgm: 65793 },
  { name: "12 Shrine", vgm: 85332 },
  { name: "13 Afternoon on the Beach", vgm: 127333 },
  { name: "14 A Happy Day", vgm: 217384 },
  { name: "15 Mood of Captain Thomas", vgm: 306712 },
  { name: "16 Who's the culprit", vgm: 959604 },
  { name: "17 Pleasant Companions", vgm: 89658 },
  { name: "18 With the wind", vgm: 75346 },
  { name: "19 Little Heroes ~Jurio and Chris's Big Adventure~", vgm: 110190 },
  { name: "20 Let's Start, OK", vgm: 174599 },
  { name: "21 Coal mine", vgm: 100905 },
  { name: "22 Garuga no tsume-kon", vgm: 40670 },
  { name: "23 Lodi", vgm: 117878 },
  { name: "24 Gambler", vgm: 60247 },
  { name: "25 Toxic Marsh", vgm: 163747 },
  { name: "26 White Witch Gueld ~Kiseki~", vgm: 45549 },
  { name: "27 Darts", vgm: 106500 },
  { name: "28 Melody of Sorrow", vgm: 22327 },
  { name: "29 Before the Storm", vgm: 84596 },
  { name: "29 Sore miyu waga genki", vgm: 10956 },
  { name: "30 Bolt Daisakusen", vgm: 55973 },
  { name: "31 Formidable Enemy!!", vgm: 153365 },
  { name: "32 Oh, I've lost", vgm: 13200 },
  { name: "33 Tell Us A Mysterious Story [Utility]", vgm: 71730 },
  { name: "34 Waltz", vgm: 80387 },
  { name: "35 A Man Travelling Alone", vgm: 109378 },
  { name: "36 Lost Forest", vgm: 130090 },
  { name: "37 Ordos", vgm: 33007 },
  { name: "38 Ordos Cathedral", vgm: 169623 },
  { name: "39 Maroudo no sanka", vgm: 6363 },
  { name: "40 Raoul", vgm: 15612 },
  { name: "41 Gidna", vgm: 77690 },
  { name: "42 Alluring Red Eyes", vgm: 32287 },
  { name: "43 Badot", vgm: 47483 },
  { name: "44 Memories of Gagharv", vgm: 161662 },
  { name: "45 Dream", vgm: 22210 },
  { name: "46 Invasion", vgm: 53988 },
  { name: "47 Reminiscence ~Requiem~", vgm: 333368 },
  { name: "48 Castle Lude", vgm: 260357 },
  { name: "49 Monster Appearance", vgm: 103534 },
  { name: "50 Tengi-shitsu", vgm: 181633 },
  { name: "51 Queen Isabelle", vgm: 119197 },
  { name: "52 White Witch Gueld ~Toutoki Tamashi~", vgm: 76755 },
  { name: "53 Little Heroes ~Beyond In The Blue Sky~", vgm: 161053 },
  { name: "54 The End", vgm: 148684 },
  { name: "55 Dulzel's Letter", vgm: 49493 },
  { name: "56 Ai wa kirameki no naka ni ~Ending Version~", vgm: 82373 },
  { name: "57 Little Heroes", vgm: 259008 },
  { name: "58 Little Heroes ~Winter Arrival~", vgm: 105885 },
  { name: "59 White Witch of Tiraswheel", vgm: 94973 },
  { name: "60 Fanfare", vgm: 2348 },
  { name: "61 Ai wa kirameki no naka ni ~Ending Version~ (Loop Portion)", vgm: 141384 },
  { name: "62 Heroes", vgm: 297686 },
];

export const songs: SongFiles[] = SONGS.map(({ name, vgm }) => {
  const file = `${name}.vgm`;
  return { name, file, url: `${base}music/${encodeURIComponent(file)}`, size: vgm };
});

export const tracks: Track[] = songs.map(({ name, url }) => ({ name, url }));
