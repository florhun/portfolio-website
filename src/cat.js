// The shared cat. Everyone's meals live on the public playhtml server, so nothing personal is ever stored:
// only a random id per browser with its number of meals, and the time, food and fullness of the last one.
const ROOM = 'iskele-kedisi';
let opening;

function open() {
  opening ??= (async () => {
    const { playhtml } = await import('playhtml');
    const hub = { online: true, changed: () => {} };
    playhtml.init({ room: ROOM, onError: () => { hub.online = false; hub.changed(); } });
    await Promise.race([playhtml.ready, new Promise((_, no) => { setTimeout(() => no(new Error('timeout')), 12000); })]);
    hub.playhtml = playhtml;
    hub.bowl = playhtml.createPageData('cat', { feeders: {}, lastAt: 0, lastFood: '', belly: 0, napUntil: 0 });
    return hub;
  })();
  opening.catch(() => { opening = undefined; });
  return opening;
}

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* private window */ } };
let me = read('cat-id');
if (!me) { me = Math.random().toString(36).slice(2, 12); write('cat-id', me); }

export const EATING = 3400; // one meal takes this long, then the next one can start
export const NAP = 3 * 60 * 1000; // after more than five meals the cat lies down for a while
const LIMIT = 5;

// Meals in the belly right now. A nap or an hour without food empties it.
export function bellyAt(d, now) {
  if (!d.belly || (d.napUntil && now >= d.napUntil) || now - d.lastAt > 3600000) return 0;
  return Math.min(d.belly, LIMIT + 1);
}

export async function visitCat({ onChange, onPet }) {
  const hub = await open();
  const { playhtml, bowl } = hub;
  const tell = () => {
    const d = bowl.getData();
    const meals = Object.values(d.feeders ?? {}).map(Number).filter((n) => n > 0);
    onChange({ people: meals.length, meals: meals.reduce((a, b) => a + b, 0), lastAt: Number(d.lastAt) || 0, lastFood: String(d.lastFood ?? ''), belly: Number(d.belly) || 0, napUntil: Math.min(Number(d.napUntil) || 0, Date.now() + NAP), here: playhtml.people.everyone.length, online: hub.online });
  };
  hub.changed = tell;
  const stopData = bowl.onUpdate(tell);
  const stopPeople = playhtml.people.onChange?.(tell);
  const petId = playhtml.registerPlayEventListener('pet', { onEvent: onPet });
  tell();
  return {
    // Each visitor only writes to their own number, so two meals at the same moment are both counted.
    feed(food) {
      const now = Date.now();
      bowl.setData((d) => { d.feeders[me] = (d.feeders[me] || 0) + 1; d.belly = bellyAt(d, now) + 1; d.napUntil = d.belly > LIMIT ? now + EATING + NAP : 0; d.lastAt = now; d.lastFood = food; });
    },
    pet: () => playhtml.dispatchPlayEvent({ type: 'pet' }),
    leave() { hub.changed = () => {}; stopData?.(); if (typeof stopPeople === 'function') stopPeople(); playhtml.removePlayEventListener('pet', petId); },
  };
}
