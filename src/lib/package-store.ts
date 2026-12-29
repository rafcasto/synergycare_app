"use client";

import { useSyncExternalStore } from "react";

/**
 * Carries the package from the builder to the registration form. They sit in
 * separate parts of a server-rendered page, so they share this instead of a
 * common client parent. Null means no package is attached.
 */
let attached: string | null = null;
const listeners = new Set<() => void>();

export function getAttachedPackage() {
  return attached;
}

export function attachPackage(summary: string | null) {
  if (attached === summary) return;
  attached = summary;
  listeners.forEach((notify) => notify());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useAttachedPackage() {
  return useSyncExternalStore(subscribe, getAttachedPackage, () => null);
}
