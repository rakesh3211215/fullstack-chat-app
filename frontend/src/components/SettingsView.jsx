import { useState } from "react";
import {
  Bell,
  ChevronRight,
  Cloud,
  Database,
  Download,
  Eye,
  Fingerprint,
  Globe2,
  HardDrive,
  KeyRound,
  Languages,
  Laptop,
  Lock,
  LogOut,
  Moon,
  Palette,
  Shield,
  Smartphone,
  Sun,
  Trash2,
  Type,
} from "lucide-react";
import Avatar from "./Avatar";

const SettingRow = ({ icon: Icon, title, subtitle, value, danger = false, onClick }) => (
  <button className={`setting-row ${danger ? "danger" : ""}`} onClick={onClick}>
    <span className="setting-row-icon">
      <Icon size={19} />
    </span>
    <div>
      <strong>{title}</strong>
      {subtitle && <small>{subtitle}</small>}
    </div>
    {value && <em>{value}</em>}
    <ChevronRight size={17} />
  </button>
);

const Toggle = ({ checked, onChange }) => (
  <button
    className={`toggle-switch ${checked ? "on" : ""}`}
    onClick={(event) => {
      event.stopPropagation();
      onChange(!checked);
    }}
    aria-label={checked ? "Disable" : "Enable"}
  >
    <i />
  </button>
);

const SettingsView = ({ currentUser, darkMode, onToggleTheme }) => {
  const [section, setSection] = useState("General");
  const [settings, setSettings] = useState({
    notifications: true,
    previews: true,
    sounds: true,
    biometric: false,
    readReceipts: true,
    lastSeen: true,
    autoDownload: true,
  });

  const toggle = (key) => setSettings((state) => ({ ...state, [key]: !state[key] }));
  const sections = ["General", "Privacy & security", "Notifications", "Storage & data", "Devices"];

  return (
    <section className="settings-view">
      <aside className="settings-menu">
        <div className="settings-user">
          <Avatar person={currentUser} size="lg" online />
          <div>
            <strong>{currentUser.name}</strong>
            <span>{currentUser.phone}</span>
          </div>
        </div>
        <nav>
          {sections.map((item) => (
            <button
              key={item}
              className={section === item ? "active" : ""}
              onClick={() => setSection(item)}
            >
              {item}
              <ChevronRight size={16} />
            </button>
          ))}
        </nav>
        <button className="settings-signout">
          <LogOut size={17} /> Sign out
        </button>
      </aside>

      <div className="settings-content">
        <header>
          <p className="eyebrow">PERSONALIZE IMO</p>
          <h1>{section}</h1>
          <p>Manage how imo looks, feels, and protects your conversations.</p>
        </header>

        {section === "General" && (
          <>
            <div className="settings-card appearance-card">
              <div className="settings-card-title">
                <Palette size={19} />
                <div>
                  <h2>Appearance</h2>
                  <p>Choose a look that is comfortable for you.</p>
                </div>
              </div>
              <div className="theme-options">
                <button className={!darkMode ? "active" : ""} onClick={() => darkMode && onToggleTheme()}>
                  <span className="theme-preview light-preview">
                    <i />
                    <i />
                    <i />
                  </span>
                  <Sun size={16} /> Light
                </button>
                <button className={darkMode ? "active" : ""} onClick={() => !darkMode && onToggleTheme()}>
                  <span className="theme-preview dark-preview">
                    <i />
                    <i />
                    <i />
                  </span>
                  <Moon size={16} /> Dark
                </button>
              </div>
              <SettingRow icon={Type} title="Font size" subtitle="Adjust chat text size" value="Medium" />
              <SettingRow icon={Languages} title="App language" value="English" />
            </div>
            <div className="settings-card">
              <SettingRow icon={Download} title="Chat backup" subtitle="Encrypted backup · Yesterday" value="On" />
              <SettingRow icon={Globe2} title="Region and date format" value="Automatic" />
            </div>
          </>
        )}

        {section === "Privacy & security" && (
          <>
            <div className="settings-card">
              <SettingRow icon={Eye} title="Last seen & online" subtitle="Who can see when you are active" value="Contacts" />
              <SettingRow icon={Shield} title="Profile photo" value="Everyone" />
              <SettingRow icon={Lock} title="Read receipts" onClick={() => toggle("readReceipts")} />
              <div className="inline-toggle">
                <span>Send read receipts</span>
                <Toggle checked={settings.readReceipts} onChange={() => toggle("readReceipts")} />
              </div>
            </div>
            <div className="settings-card">
              <SettingRow icon={Fingerprint} title="Biometric app lock" subtitle="Use Face ID or fingerprint" />
              <div className="inline-toggle">
                <span>Require biometric unlock</span>
                <Toggle checked={settings.biometric} onChange={() => toggle("biometric")} />
              </div>
              <SettingRow icon={KeyRound} title="Two-step verification" subtitle="Add a secure PIN" value="Set up" />
              <SettingRow icon={Shield} title="Safety number" subtitle="Verify encryption with contacts" />
            </div>
            <div className="settings-card">
              <SettingRow icon={Download} title="Request data export" subtitle="GDPR / CCPA archive" />
              <SettingRow icon={Trash2} title="Delete account" danger />
            </div>
          </>
        )}

        {section === "Notifications" && (
          <div className="settings-card notification-settings">
            {[
              ["notifications", Bell, "Notifications", "Messages, calls, and group activity"],
              ["previews", Eye, "Message previews", "Show message content in notifications"],
              ["sounds", Smartphone, "Notification sounds", "Use custom tones per chat"],
            ].map(([key, Icon, title, subtitle]) => (
              <div className="toggle-setting" key={key}>
                <span className="setting-row-icon">
                  <Icon size={19} />
                </span>
                <div>
                  <strong>{title}</strong>
                  <small>{subtitle}</small>
                </div>
                <Toggle checked={settings[key]} onChange={() => toggle(key)} />
              </div>
            ))}
            <SettingRow icon={Moon} title="Quiet hours" subtitle="Pause non-urgent alerts" value="22:00 – 07:00" />
          </div>
        )}

        {section === "Storage & data" && (
          <>
            <div className="storage-summary">
              <div>
                <Database size={22} />
                <strong>4.8 GB</strong>
                <span>imo storage used</span>
              </div>
              <div className="storage-meter">
                <i className="storage-media" />
                <i className="storage-docs" />
                <i className="storage-other" />
              </div>
              <div className="storage-legend">
                <span><i className="media-dot" /> Media 3.6 GB</span>
                <span><i className="docs-dot" /> Documents 820 MB</span>
                <span><i className="other-dot" /> Other 380 MB</span>
              </div>
            </div>
            <div className="settings-card">
              <SettingRow icon={HardDrive} title="Manage storage" subtitle="Review and remove large files" />
              <SettingRow icon={Cloud} title="Encrypted cloud backup" subtitle="Daily over Wi-Fi" value="On" />
              <SettingRow icon={Download} title="Media auto-download" value="Wi-Fi only" />
            </div>
          </>
        )}

        {section === "Devices" && (
          <>
            <div className="settings-card">
              <div className="device-row">
                <span className="device-icon"><Laptop size={22} /></span>
                <div>
                  <strong>Chrome on Linux</strong>
                  <small>Current device · Active now</small>
                </div>
                <span className="current-device">This device</span>
              </div>
              <div className="device-row">
                <span className="device-icon"><Smartphone size={22} /></span>
                <div>
                  <strong>Pixel 9 Pro</strong>
                  <small>India · Active 8 minutes ago</small>
                </div>
                <button>Log out</button>
              </div>
            </div>
            <button className="link-device-button">
              <Smartphone size={19} /> Link a new device
            </button>
            <p className="device-help">You can link up to 4 devices. Messages remain end-to-end encrypted.</p>
          </>
        )}
      </div>
    </section>
  );
};

export default SettingsView;
