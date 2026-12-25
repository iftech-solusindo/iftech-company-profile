"use client";

import { useSyncExternalStore } from "react";

type Language = "ID" | "EN";

const STORAGE_KEY = "language";
const listeners = new Set<() => void>();
let current: Language | null = null;

function getSnapshot(): Language {
  if (current === null) {
    try {
      current = localStorage.getItem(STORAGE_KEY) === "EN" ? "EN" : "ID";
    } catch {
      current = "ID";
    }
  }
  return current;
}

function syncDocument() {
  document.documentElement.lang = getSnapshot().toLowerCase();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  syncDocument();
  return () => {
    listeners.delete(listener);
  };
}

function setLanguage(language: Language) {
  current = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {}
  syncDocument();
  listeners.forEach((listener) => listener());
}

export function useLanguage() {
  const language = useSyncExternalStore<Language>(
    subscribe,
    getSnapshot,
    () => "ID",
  );
  return { language, setLanguage };
}
