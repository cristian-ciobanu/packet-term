/**
 * Settings schema, defaults and validation.
 * Add new settings here: extend `Settings`, `DEFAULT_SETTINGS` and `mergeSettings`.
 */

export const FONT_SIZE_MIN = 8;
export const FONT_SIZE_MAX = 32;
export const FONT_SIZE_DEFAULT = 14;

export interface Settings {
  terminal: {
    fontSize: number;
  };
}

export type SettingsPatch = {
  terminal?: Partial<Settings["terminal"]>;
};

export const DEFAULT_SETTINGS: Settings = {
  terminal: { fontSize: FONT_SIZE_DEFAULT },
};

/** Coerce any value to an integer font size within bounds; invalid input gives the default. */
export function clampFontSize(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return FONT_SIZE_DEFAULT;
  return Math.min(FONT_SIZE_MAX, Math.max(FONT_SIZE_MIN, Math.round(value)));
}

/** Returns a new Settings with the patch applied and every field validated. */
export function mergeSettings(base: Settings, patch: SettingsPatch): Settings {
  return {
    terminal: {
      fontSize: clampFontSize(patch.terminal?.fontSize ?? base.terminal.fontSize),
    },
  };
}
