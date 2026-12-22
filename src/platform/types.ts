// ---------- Persistent save data ----------

export interface SaveSettings {
  lang: 'ru' | 'en';
  sfx: boolean;
  music: boolean;
  haptics: boolean;
  /** Extra quarter-turns for the virtual stick (escape hatch dial, 0..3). */
  stickRot?: number;
}

export interface SaveData {
  version: number;
  bestScore: number;
  bestTime: number;
  bestWave: number;
  oranges: number; // meta currency earned across runs
  runs: number;
  ownedSkins: string[];
  equippedSkin: string;
  ownedPerks: string[];
  ownedSkills: string[]; // shop-unlocked skills (shield/breath/...)
  dailyBest: Record<string, number>; // daily challenge best score per local date
  dailyStreak: number; // consecutive days with a daily run
  lastDailyKey: string; // local date of the last daily run ('' = never)
  seenHints: string[];
  settings: SaveSettings;
}

export const DEFAULT_SAVE: SaveData = {
  version: 1,
  bestScore: 0,
  bestTime: 0,
  bestWave: 0,
  oranges: 0,
  runs: 0,
  ownedSkins: ['classic'],
  seenHints: [],
  equippedSkin: 'classic',
  ownedPerks: [],
  ownedSkills: [],
  dailyBest: {},
  dailyStreak: 0,
  lastDailyKey: '',
  settings: { lang: 'ru', sfx: true, music: true, haptics: true },
};

// ---------- Storage adapter (local / telegram cloud / future API) ----------

export interface SaveAdapter {
  load(): Promise<SaveData | null>;
  save(data: SaveData): Promise<void>;
}

// ---------- Platform adapter ----------

export type HapticStyle = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft';

export interface PlatformAdapter {
  readonly name: 'browser' | 'telegram';
  /** Called once at boot; may request fullscreen etc. */
  init(): Promise<void>;
  /** Detected language from platform (telegram language_code / browser locale). */
  detectLang(): 'ru' | 'en';
  /** Telegram user display name, if available. */
  userName(): string | null;
  /** Haptic feedback (no-op outside Telegram or when disabled). */
  haptic(style: HapticStyle): void;
  hapticNotify(type: 'success' | 'error' | 'warning'): void;
  /** Share run result (score card text). Returns true if handled. */
  share(text: string): Promise<boolean>;
  /** Suggest adding to home screen (Telegram only). */
  addToHomeScreen(): void;
  /** True when running inside Telegram. */
  isTelegram(): boolean;
  /** Enter/leave fullscreen (best-effort on every platform). */
  toggleFullscreen(): void;
  /** True when the page is currently fullscreen. */
  isFullscreen(): boolean;
  /** Adapter for persistent storage (CloudStorage in TG, localStorage in browser). */
  saveAdapter(): SaveAdapter;
  /** Apply Telegram theme colors to CSS variables (best-effort). */
  applyTheme(): void;
}
