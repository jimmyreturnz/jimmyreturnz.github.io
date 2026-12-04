export type Note = { time: number; kat: boolean; big: boolean };

export function noteHalves(notes: Note[], beatMs: number): number[][] {
  const out: number[][] = [];
  let hand = 0;
  for (let i = 0; i < notes.length; i++) {
    const gap = i ? notes[i].time - notes[i - 1].time : Infinity;
    const newGroup = gap >= beatMs / 2 - 1;
    if (i === 0 || (newGroup && gap >= 4 * beatMs)) hand = 0; else hand = 1 - hand;
    const { kat, big } = notes[i];
    out.push(big ? (kat ? [1, 4] : [2, 3]) : [kat ? (hand === 0 ? 4 : 1) : hand === 0 ? 3 : 2]);
  }
  return out;
}

if (typeof process !== 'undefined' && process.argv[1]?.endsWith('taiko-autoplay.ts')) {
  const beat = 500, d = (time: number): Note => ({ time, kat: false, big: false }), k = (time: number): Note => ({ time, kat: true, big: false });
  const h = noteHalves([d(0), d(125), k(250), k(375), d(2500), d(2625)], beat).map((x) => x.join(''));
  console.assert(h.join(',') === '3,2,4,1,3,2', h.join(','));
  const after = noteHalves([d(0), d(2500)], beat).map((x) => x.join(''));
  console.assert(after.join(',') === '3,3', after.join(','));
  console.log('ok', h.join(','), after.join(','));
}
