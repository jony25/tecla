/** Perfiles: lo que ya había se queda en el primero, cada persona lleva lo suyo y quitar una no toca a las demás. */
const box = new Map<string, string>();
const store = { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => void box.set(k, v), removeItem: (k: string) => void box.delete(k) };
for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(globalThis, k, { value: store, configurable: true });
const old = JSON.stringify({ ready: true, settings: { input: 'midi', name: 'Ana', micDelay: 0.11, volume: 0.4 }, lessons: { 'c01-1': { stars: 3, at: 'x' } }, songs: { 'pin-pon': { best: 1, stars: 3, plays: 2, last: 'x' } }, days: { '2026-12-20': 12 }, parts: {}, favs: ['pin-pon'] });
box.set('tecla.v1', old);

const st = await import('../src/state/store.ts'), mi = await import('../src/state/mine.ts'), pe = await import('../src/state/people.ts'), pr = await import('../src/state/profiles.ts');
const { songs } = await import('../src/content/songs/index.ts');
let bad = 0;
const ok = (c: unknown, t: string) => { if (!c) { bad++; console.error(`  FALLO ${t}`); } };

ok(pr.chosen.value, 'con una sola persona no se pregunta');
ok(pe.me().name === 'Ana' && st.data.value.lessons['c01-1'] && box.get('tecla.v1') === old, 'los datos de antes siguen intactos');
mi.addSong({ ...songs[0], id: 'mia-1', genre: 'Mías' });
ok(pr.join('Luis'), 'se añade a alguien');
const luis = pe.book.value.me;
ok(!Object.keys(st.data.value.lessons).length && !mi.mine.value.length && !st.data.value.favs.length, 'la persona nueva empieza de cero');
ok(st.data.value.ready && st.data.value.settings.name === 'Luis' && st.data.value.settings.input === 'midi', 'hereda el piano y no pasa por la bienvenida');
st.recordLesson('c01-2', 2); st.setSettings({ micDelay: 0.2, input: 'mic', volume: 1 }); st.setSettings({ name: 'Luisa' });
ok(pe.me().name === 'Luisa', 'el nombre cambia también en la lista');
pr.use('1');
ok(st.data.value.settings.name === 'Ana' && !st.data.value.lessons['c01-2'] && st.data.value.lessons['c01-1'] && mi.mine.value.length === 1 && st.data.value.favs.length === 1, 'cada persona ve solo lo suyo');
ok(st.data.value.settings.micDelay === 0.2 && st.data.value.settings.input === 'mic' && st.data.value.settings.volume === 0.4, 'el piano de casa se comparte y el volumen no');
ok(pr.summary(luis) === '1 lección' && pr.summary('1') === '1 lección, 1 canción', `resúmenes: ${pr.summary(luis)} / ${pr.summary('1')}`);
pr.leave();
ok(pe.book.value.list.length === 1 && pe.book.value.me === luis && !box.has('tecla.v1') && !box.has('tecla.mias') && st.data.value.lessons['c01-2'], 'quitar a una persona borra lo suyo y deja lo de la otra');
pr.leave();
ok(pe.book.value.list.length === 1, 'la última persona no se puede quitar');
for (let i = 0; i < 12; i++) pr.join(`P${i}`);
ok(pe.book.value.list.length === pe.FULL && new Set(pe.book.value.list.map((p) => p.tone)).size === pe.FULL && new Set(pe.book.value.list.map((p) => p.id)).size === pe.FULL, 'hay un máximo, con colores e identificadores distintos');
console.log(bad ? `Perfiles: ${bad} fallos` : 'Perfiles: todo bien');
process.exit(bad ? 1 : 0);
