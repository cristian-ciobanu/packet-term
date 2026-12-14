/**
 * PreferencesDialog Component
 *
 * Modal for user preferences. Sections are listed in SECTIONS; to add a setting,
 * extend src/settings/types.ts and add a row to (or a new entry in) SECTIONS.
 * Changes apply live and are saved by SettingsProvider.
 */

import { useEffect, useState } from "react";
import { useSettings } from "../context/SettingsContext";
import { FONT_SIZE_DEFAULT, FONT_SIZE_MAX, FONT_SIZE_MIN } from "../settings/types";

const TERMINAL_FONT_FAMILY = 'Consolas, "Ubuntu Mono", "DejaVu Sans Mono", "Liberation Mono", monospace';

function TerminalSection() {
  const { settings, update, adjustFontSize } = useSettings();
  const fontSize = settings.terminal.fontSize;

  return (
    <>
      <p className="dialog-description">Applies to every open console and is remembered between sessions.</p>

      <div className="pref-row">
        <label className="pref-label" htmlFor="pref-font-size">Font size</label>
        <div className="pref-stepper">
          <button
            className="pref-step-btn"
            onClick={() => adjustFontSize(-1)}
            disabled={fontSize <= FONT_SIZE_MIN}
            aria-label="Decrease font size"
          >
            −
          </button>
          <input
            id="pref-font-size"
            className="pref-slider"
            type="range"
            min={FONT_SIZE_MIN}
            max={FONT_SIZE_MAX}
            step={1}
            value={fontSize}
            onChange={(e) => update({ terminal: { fontSize: Number(e.target.value) } })}
          />
          <button
            className="pref-step-btn"
            onClick={() => adjustFontSize(1)}
            disabled={fontSize >= FONT_SIZE_MAX}
            aria-label="Increase font size"
          >
            +
          </button>
          <span className="pref-value">{fontSize} px</span>
        </div>
      </div>

      <div className="pref-preview" style={{ fontFamily: TERMINAL_FONT_FAMILY, fontSize }}>
        <div>R1# show ip interface brief</div>
        <div className="pref-preview-dim">GigabitEthernet0/0  10.0.0.1  up  up</div>
      </div>

      <p className="pref-hint">Quick adjust anywhere: Ctrl + / Ctrl − / Ctrl 0, or Ctrl + mouse wheel over a console.</p>

      <button
        className="pref-reset"
        onClick={() => update({ terminal: { fontSize: FONT_SIZE_DEFAULT } })}
        disabled={fontSize === FONT_SIZE_DEFAULT}
      >
        Reset to default ({FONT_SIZE_DEFAULT} px)
      </button>
    </>
  );
}

const SECTIONS = [
  { id: "terminal", label: "Terminal", render: () => <TerminalSection /> },
];

export function PreferencesDialog() {
  const { isPreferencesOpen, closePreferences } = useSettings();
  const [sectionId, setSectionId] = useState(SECTIONS[0].id);

  useEffect(() => {
    if (!isPreferencesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreferences();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isPreferencesOpen, closePreferences]);

  if (!isPreferencesOpen) return null;

  const section = SECTIONS.find((s) => s.id === sectionId) ?? SECTIONS[0];

  return (
    <div className="dialog-overlay" onClick={closePreferences}>
      <div
        className="dialog-content dialog-with-sidebar"
        role="dialog"
        aria-label="Preferences"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dialog-sidebar">
          <div className="sidebar-header">Preferences</div>
          <div className="profile-list">
            {SECTIONS.map((s) => (
              <div
                key={s.id}
                className={`profile-item ${s.id === section.id ? "active" : ""}`}
                onClick={() => setSectionId(s.id)}
              >
                {s.label}
              </div>
            ))}
          </div>
        </div>

        <div className="dialog-main">
          <div className="dialog-header">
            <h2>{section.label}</h2>
            <button className="pref-close" onClick={closePreferences} aria-label="Close preferences">×</button>
          </div>
          <div className="dialog-body">{section.render()}</div>
        </div>
      </div>
    </div>
  );
}
