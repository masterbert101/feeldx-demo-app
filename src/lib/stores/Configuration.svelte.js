import { CATALOGUE } from '$lib/Catalogue';

const STORAGE_KEY = 'room-configurator-v1';

function load() {
  if (typeof localStorage === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}

function save(data) {
  if (typeof localStorage === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const _saved = load();


export const store = $state({
  stage: _saved.stage ?? 1,
  selectedRoom: _saved.selectedRoom ?? '',
  selections: _saved.selections ?? {},
});


export const computed = {
  get catalogue() {
    return store.selectedRoom ? CATALOGUE[store.selectedRoom] : {};
  },
  get categories() {
    return Object.keys(this.catalogue);
  },
  get missing() {
    return this.categories.filter(c => !store.selections[c]);
  },
  get isComplete() {
    return this.missing.length === 0 && store.selectedRoom !== '';
  },
};

export function setRoom(id) {
  store.selectedRoom = id;
  store.selections = {};
  persist();
}

export function setSelection(category, value) {
  store.selections = { ...store.selections, [category]: value };
  persist();
}

export function goTo(s) {
  store.stage = s;
  persist();
}

export function reset() {
  store.stage = 1;
  store.selectedRoom = '';
  store.selections = {};
  save({});
}

function persist() {
  save({ stage: store.stage, selectedRoom: store.selectedRoom, selections: store.selections });
}