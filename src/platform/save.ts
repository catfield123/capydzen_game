import { DEFAULT_SAVE, type SaveAdapter, type SaveData } from './types';

const KEY = '***';

function merge(base: SaveData, patch: Partial<SaveData> | null): SaveData {
  if (!patch || typeof patch !== 'object') return structuredClone(base);
  return {
    ...base,
    ...patch,
    settings: { ...base.settings, ...(patch.settings ?? {}) },
    ownedSkins: Array.isArray(patch.ownedSkins) ? patch.ownedSkins : base.ownedSkins,
    ownedPerks: Array.isArray(patch.ownedPerks) ? patch.ownedPerks : base.ownedPerks,
    ownedSkills: Array.isArray(patch.ownedSkills) ? patch.ownedSkills : base.ownedSkills,
    dailyBest: patch.dailyBest && typeof patch.dailyBest === 'object' ? { ...base.dailyBest, ...patch.dailyBest } : base.dailyBest,
    dailyStreak: typeof patch.dailyStreak === 'number' ? patch.dailyStreak : base.dailyStreak,
    lastDailyKey: typeof patch.lastDailyKey === 'string' ? patch.lastDailyKey : base.lastDailyKey,
    seenHints: Array.isArray(patch.seenHints) ? patch.seenHints : base.seenHints,
  };
}

export class LocalSaveAdapter implements SaveAdapter {
  async load(): Promise<SaveData | null> {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      return merge(DEFAULT_SAVE, JSON.parse(raw));
    } catch {
      return null;
    }
  }
  async save(data: SaveData): Promise<void> {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage may be unavailable (private mode) — ignore */
    }
  }
}

/**
 * Telegram CloudStorage adapter. Mirrors data into localStorage as well,
 * so saves survive even if the cloud call fails (offline, quota, etc).
 */
export class CloudSaveAdapter implements SaveAdapter {
  private tg: any;
  private local = new LocalSaveAdapter();

  constructor(tgWebApp: any) {
    this.tg = tgWebApp;
  }

  private cloudGet(key: string): Promise<string | null> {
    return new Promise((resolve) => {
      try {
        this.tg.CloudStorage.getItem(key, (_err: any, value: string | null) => resolve(value));
      } catch {
        resolve(null);
      }
    });
  }

  private cloudSet(key: string, value: string): Promise<void> {
    return new Promise((resolve) => {
      try {
        this.tg.CloudStorage.setItem(key, value, () => resolve());
      } catch {
        resolve();
      }
    });
  }

  async load(): Promise<SaveData | null> {
    const [cloudRaw, localData] = await Promise.all([this.cloudGet(KEY), this.local.load()]);
    let cloudData: SaveData | null = null;
    if (cloudRaw) {
      try { cloudData = merge(DEFAULT_SAVE, JSON.parse(cloudRaw)); } catch { /* ignore */ }
    }
    // Prefer whichever save is "more advanced" (more runs), keep settings from local.
    let best = cloudData ?? localData;
    if (cloudData && localData) {
      best = localData.runs >= cloudData.runs ? localData : cloudData;
      best.settings = localData.settings; // settings are device-local
    }
    return best;
  }

  async save(data: SaveData): Promise<void> {
    await this.local.save(data); // always keep a local mirror
    await this.cloudSet(KEY, JSON.stringify(data));
  }
}
