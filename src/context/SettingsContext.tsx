/**
 * Settings Context Provider
 *
 * Holds user preferences (persisted via src/settings/storage) and the open state
 * of the Preferences dialog. All updates go through mergeSettings so values stay valid.
 */

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loadSettings, saveSettings } from "../settings/storage";
import { DEFAULT_SETTINGS, Settings, SettingsPatch, mergeSettings } from "../settings/types";

interface SettingsState {
  settings: Settings;
  update: (patch: SettingsPatch) => void;
  adjustFontSize: (delta: number) => void;
  resetSettings: () => void;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
}

const SettingsContext = createContext<SettingsState | null>(null);

export function useSettings(): SettingsState {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const [isPreferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const update = useCallback((patch: SettingsPatch) => {
    setSettings((prev) => mergeSettings(prev, patch));
  }, []);

  const adjustFontSize = useCallback((delta: number) => {
    setSettings((prev) => mergeSettings(prev, { terminal: { fontSize: prev.terminal.fontSize + delta } }));
  }, []);

  const resetSettings = useCallback(() => setSettings(DEFAULT_SETTINGS), []);
  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  const value = useMemo(
    () => ({
      settings,
      update,
      adjustFontSize,
      resetSettings,
      isPreferencesOpen,
      openPreferences,
      closePreferences,
    }),
    [settings, update, adjustFontSize, resetSettings, isPreferencesOpen, openPreferences, closePreferences],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}
