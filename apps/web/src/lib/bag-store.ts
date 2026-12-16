import { type BagLine, bagLines } from "./bag";

const KEY = "vision-made-bag";
const EMPTY: readonly BagLine[] = [];

let lines: readonly BagLine[] | null = null;
const watchers = new Set<() => void>();
const doors = new Set<() => void>();

function readSaved(): readonly BagLine[] {
  try {
    const saved = window.localStorage.getItem(KEY);
    return saved ? bagLines(JSON.parse(saved)) : EMPTY;
  } catch (error) {
    console.warn("The saved bag could not be read", error);
    return EMPTY;
  }
}

function tell() {
  watchers.forEach((watcher) => watcher());
}

function handleStorage(event: StorageEvent) {
  if (event.key !== KEY && event.key !== null) return;
  lines = readSaved();
  tell();
}

export function currentBag(): readonly BagLine[] {
  lines ??= readSaved();
  return lines;
}

export function emptyBag(): readonly BagLine[] {
  return EMPTY;
}

export function watchBag(watcher: () => void): () => void {
  if (watchers.size === 0) window.addEventListener("storage", handleStorage);
  watchers.add(watcher);
  return () => {
    watchers.delete(watcher);
    if (watchers.size === 0) window.removeEventListener("storage", handleStorage);
  };
}

export function saveBag(next: readonly BagLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch (error) {
    console.warn("The bag could not be saved for next time", error);
  }
  tell();
}

export function openBag() {
  doors.forEach((open) => open());
}

export function watchBagDoor(open: () => void): () => void {
  doors.add(open);
  return () => {
    doors.delete(open);
  };
}
