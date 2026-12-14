/**
 * Settings persistence. Everything goes through loadSettings/saveSettings so the
 * backing store (localStorage today) can be swapped without touching the UI.
 */

import { DEFAULT_SETTINGS, Settings, SettingsPatch, mergeSettings } from "./types";

export const SETTINGS_STORAGE_KEY = "packet.settings.v1";

/** Never throws: corrupt, missing or unreadable data yields the defaults. */
export function loadSettings(
  storage: Pick<Storage, "getItem"> | undefined = globalThis.localStorage,
): Settings {
  try {
    const raw = storage?.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return DEFAULT_SETTINGS;
    return mergeSettings(DEFAULT_SETTINGS, parsed as SettingsPatch);
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Never throws: failures to persist (quota, private mode) are ignored. */
export function saveSettings(
  settings: Settings,
  storage: Pick<Storage, "setItem"> | undefined = globalThis.localStorage,
): void {
  try {
    storage?.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Keep working with in-memory settings.
  }
}
