// The shared cat. Everyone's meals live on the public playhtml server, so nothing personal is ever stored:
// only a random id per browser with its number of meals, the time and the food of the last one.
const ROOM = 'iskele-kedisi';
let opening;

function open() {
  opening ??= (async () => {
    const { playhtml } = await import('playhtml');
    const hub = { online: true, changed: () => {} };
    playhtml.init({ room: ROOM, onError: () => { hub.online = false; hub.changed(); } });
    await Promise.race([playhtml.ready, new Promise((_, no) => { setTimeout(() => no(new Error('timeout')), 12000); })]);
    hub.playhtml = playhtml;
    hub.bowl = playhtml.createPageData('cat', { feeders: {}, lastAt: 0, lastFood: '' });
    return hub;
  })();
  opening.catch(() => { opening = undefined; });
  return opening;
}

const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, value); } catch { /* private window */ } };
let me = read('cat-id');
if (!me) { me = Math.random().toString(36).slice(2, 12); write('cat-id', me); }

export const WAIT = 10 * 60 * 1000; // one meal per visitor every ten minutes
export const lastMine = () => Number(read('cat-fed-at')) || 0;

export async function visitCat({ onChange, onPet }) {
  const hub = await open();
  const { playhtml, bowl } = hub;
  const tell = () => {
    const d = bowl.getData();
    const meals = Object.values(d.feeders ?? {}).map(Number).filter((n) => n > 0);
    onChange({ people: meals.length, meals: meals.reduce((a, b) => a + b, 0), lastAt: Number(d.lastAt) || 0, lastFood: String(d.lastFood ?? ''), here: playhtml.people.everyone.length, online: hub.online });
  };
  hub.changed = tell;
  const stopData = bowl.onUpdate(tell);
  const stopPeople = playhtml.people.onChange?.(tell);
  const petId = playhtml.registerPlayEventListener('pet', { onEvent: onPet });
  tell();
  return {
    // Each visitor only writes to their own number, so two meals at the same moment are both counted.
    feed(food) {
      write('cat-fed-at', Date.now());
      bowl.setData((d) => { d.feeders[me] = (d.feeders[me] || 0) + 1; d.lastAt = Date.now(); d.lastFood = food; });
    },
    pet: () => playhtml.dispatchPlayEvent({ type: 'pet' }),
    leave() { hub.changed = () => {}; stopData?.(); if (typeof stopPeople === 'function') stopPeople(); playhtml.removePlayEventListener('pet', petId); },
  };
}
