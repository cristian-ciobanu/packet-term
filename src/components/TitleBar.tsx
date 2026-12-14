/**
 * TitleBar Component
 *-
 * Top bar so the terminal doesnt look "out of place"
 * Currently just a placeholder since i plan on adding user customization
 * */

import { getCurrentWindow } from '@tauri-apps/api/window';
import { useSettings } from '../context/SettingsContext';

export function TitleBar() {
  const { openPreferences } = useSettings();
  return (
    <div data-tauri-drag-region className="custom-titlebar">
      <div className="titlebar-logo">Packet</div>
      <div className="titlebar-controls">
        <button onClick={openPreferences} title="Preferences (Ctrl+,)" aria-label="Preferences">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M6.6 1h2.8l.4 2.1c.4.1.8.3 1.2.6l2-.8 1.4 2.4-1.6 1.4c.1.4.1.8 0 1.2l1.6 1.4-1.4 2.4-2-.8c-.4.3-.8.5-1.2.6L9.4 15H6.6l-.4-2.1c-.4-.1-.8-.3-1.2-.6l-2 .8-1.4-2.4 1.6-1.4a3.6 3.6 0 0 1 0-1.2L1.6 6.3 3 3.9l2 .8c.4-.3.8-.5 1.2-.6L6.6 1Zm1.4 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" fillRule="evenodd"/>
          </svg>
        </button>
        <button onClick={() => getCurrentWindow().minimize()}>_</button>
        <button onClick={() => getCurrentWindow().toggleMaximize()}>□</button>
        <button onClick={() => getCurrentWindow().close()} className="close-btn">×</button>
      </div>
    </div>
  );
}
