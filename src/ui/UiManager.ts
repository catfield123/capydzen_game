import type { Game } from '../Game';
import { PERKS, SKINS, UPGRADES, type UpgradeDef } from '../data/upgrades';
import { SKILLS, skillById, draftSkillPool, type SkillKind } from '../data/skills';
import { getLang, onLangChange, setLang, t } from './i18n';

interface RunSummary {
  score: number;
  time: number;
  wave: number;
  fruits: number;
  kills: number;
  maxCombo: number;
  newRecord: boolean;
  orangesEarned: number;
  daily?: boolean;
  dailyBest?: number;
  dailyNew?: boolean;
  dailyStreak?: number;
  tip?: string;
}

export interface HudSnapshot {
  hp: number;
  maxHp: number;
  xp: number;
  xpNeeded: number;
  level: number;
  harmony: number;
  score: number;
  combo: number;
  wave: number;
  phaseKey: string;
  time: number;
  runOranges: number;
}

const PHASE_KEYS: Record<string, string> = {
  intro: 'phase_intro', chill: 'phase_chill', warning: 'phase_warning', wave: 'phase_wave', chase: 'phase_chase',
};

export class UiManager {
  private game: Game;
  private uiRoot: HTMLElement;
  private hud: HTMLElement | null = null;
  private menu: HTMLElement | null = null;
  private overlay: HTMLElement | null = null;
  private banner: HTMLElement | null = null;
  private toastEl: HTMLElement | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  // hud refs
  private hpBar!: HTMLElement;
  private hpFill!: HTMLElement;
  private xpFill!: HTMLElement;
  private harmonyBar!: HTMLElement;
  private harmonyFill!: HTMLElement;
  private waveLabel!: HTMLElement;
  private timerLabel!: HTMLElement;
  private phaseLabel!: HTMLElement;
  private scoreLabel!: HTMLElement;
  private comboLabel!: HTMLElement;
  private orangeLabel!: HTMLElement;
  /** HUD hint line (bottom tip), fades after a while. */
  private hintEl: HTMLElement | null = null;
  private hintTimer: ReturnType<typeof setTimeout> | null = null;
  private lastScore = 0;
  private lastCombo = 0;
  private dashWrap!: HTMLElement;
  private dashFill!: HTMLElement;
  private dashLabel!: HTMLElement;
  private dashReady = true;

  constructor(game: Game) {
    this.game = game;
    this.uiRoot = document.getElementById('ui-root') as HTMLElement;
    onLangChange(() => this.refreshTexts());
  }

  // ================= MENU =================

  showMenu(): void {
    this.hideOverlay();
    this.hideHud();
    if (this.menu) this.menu.remove();
    const el = document.createElement('div');
    el.className = 'menu-screen';
    const save = this.game.save;
    el.innerHTML = `
      <div class="menu-lang">
        <button class="lang-btn ${getLang() === 'ru' ? 'active' : ''}" data-lang="ru">RU</button>
        <button class="lang-btn ${getLang() === 'en' ? 'active' : ''}" data-lang="en">EN</button>
        <button class="fs-btn" data-act="fs" title="Fullscreen">⛶</button>
      </div>
      <div class="menu-info">
        <div class="game-title" data-i18n-skip>CAPYBARA<br>ZEN</div>
        <div class="game-subtitle" data-k="subtitle"></div>
        <div class="menu-oranges" data-k-oranges></div>
        <div class="menu-best" data-k-best></div>
      </div>
      <div class="menu-buttons">
        <button class="btn big" data-act="play" data-k="play"></button>
        <button class="btn secondary" data-act="daily" data-k="menu_daily"></button>
        <div class="row">
          <button class="btn secondary" data-act="skins" data-k="skins"></button>
          <button class="btn secondary" data-act="settings" data-k="settings"></button>
        </div>
        <div class="row">
          ${this.game.platform.isTelegram() ? `<button class="btn secondary" data-act="home" data-k="addHome"></button>` : ''}
        </div>
      </div>
    `;
    this.uiRoot.appendChild(el);
    this.menu = el;

    // Hidden diagnostics gesture: long-press the title ~1s to toggle the
    // geometry overlay — works even when the menu UI is broken on a device.
    const titleEl = el.querySelector('.game-title');
    if (titleEl) {
      let pressTimer: ReturnType<typeof setTimeout> | null = null;
      const stop = (): void => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
      titleEl.addEventListener('pointerdown', () => {
        pressTimer = setTimeout(() => { pressTimer = null; this.game.toggleDebug(); this.game.uiClick(); }, 900);
      });
      titleEl.addEventListener('pointerup', stop);
      titleEl.addEventListener('pointercancel', stop);
      titleEl.addEventListener('pointerleave', stop);
    }

    el.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const lang = b.dataset.lang as 'ru' | 'en';
        setLang(lang);
        this.game.save.settings.lang = lang;
        void this.game.persist();
        this.game.uiClick();
      });
    });
    el.querySelector('[data-act="fs"]')?.addEventListener('click', () => { this.game.toggleFullscreen(); });
    el.querySelector('[data-act="play"]')?.addEventListener('click', () => { this.game.startRun(); });
    el.querySelector('[data-act="daily"]')?.addEventListener('click', () => { this.game.startRun(true); });
    el.querySelector('[data-act="skins"]')?.addEventListener('click', () => { this.game.uiClick(); this.showSkins(); });
    el.querySelector('[data-act="settings"]')?.addEventListener('click', () => { this.game.uiClick(); this.showSettings(); });
    el.querySelector('[data-act="home"]')?.addEventListener('click', () => { this.game.uiClick(); this.game.platform.addToHomeScreen(); });

    this.refreshTexts(el);
  }

  hideMenu(): void {
    this.menu?.remove();
    this.menu = null;
  }

  // ================= HUD =================

  showHud(): void {
    if (this.hud) this.hud.remove();
    const el = document.createElement('div');
    el.className = 'hud';
    el.innerHTML = `
      <div class="hud-top">
        <div class="hud-left">
          <div class="bar bar-hp"><div class="bar-fill"></div><div class="bar-label" data-hp-label></div></div>
          <div class="bar bar-xp"><div class="bar-fill"></div></div>
          <div class="bar bar-harmony"><div class="bar-fill"></div><div class="bar-label" data-harmony-label>☯</div></div>
          <div class="hud-chips" data-chips></div>
        </div>
        <div class="hud-center">
          <div class="hud-wave" data-wave></div>
          <div class="hud-timer" data-timer>0:00</div>
          <div class="hud-phase" data-phase></div>
          <div class="hud-tutorial" data-tutorial></div>
        </div>
        <div class="hud-right">
          <div class="hud-score" data-score>0</div>
          <div class="hud-combo" data-combo></div>
          <div class="hud-oranges" data-oranges></div>
        </div>
      </div>
      <div class="hud-dash" data-dash-wrap>
        <div class="hud-dash-label" data-dash-label>💨</div>
        <div class="hud-dash-bar"><div class="hud-dash-fill" data-dash-fill></div></div>
      </div>
      </div>
      <button class="hud-pause-btn" data-act="pause">⏸</button>
      <div class="hud-hints" data-hints></div>
    `;

    this.uiRoot.appendChild(el);
    this.hud = el;
    this.hpBar = el.querySelector('.bar-hp') as HTMLElement;
    this.hpFill = el.querySelector('.bar-hp .bar-fill') as HTMLElement;
    this.xpFill = el.querySelector('.bar-xp .bar-fill') as HTMLElement;
    this.harmonyBar = el.querySelector('.bar-harmony') as HTMLElement;
    this.harmonyFill = el.querySelector('.bar-harmony .bar-fill') as HTMLElement;
    this.waveLabel = el.querySelector('[data-wave]') as HTMLElement;
    this.timerLabel = el.querySelector('[data-timer]') as HTMLElement;
    this.phaseLabel = el.querySelector('[data-phase]') as HTMLElement;
    this.tutorialEl = el.querySelector('[data-tutorial]') as HTMLElement;
    this.scoreLabel = el.querySelector('[data-score]') as HTMLElement;
    this.comboLabel = el.querySelector('[data-combo]') as HTMLElement;
    this.orangeLabel = el.querySelector('[data-oranges]') as HTMLElement;
    this.dashWrap = el.querySelector('[data-dash-wrap]') as HTMLElement;
    this.chipsEl = el.querySelector('[data-chips]') as HTMLElement;
    this.dashFill = el.querySelector('[data-dash-fill]') as HTMLElement;
    this.dashLabel = el.querySelector('[data-dash-label]') as HTMLElement;
    el.querySelector('[data-act="pause"]')?.addEventListener('click', () => { this.game.togglePause(); });
    this.hintEl = el.querySelector('[data-hints]') as HTMLElement;
    this.refreshTexts(el);
    if (this.hintTimer) clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => { if (this.hintEl) this.hintEl.style.opacity = '0'; }, 7000);
  }

  private chipsEl!: HTMLElement;
  private lastHudMs = 0;

  /** Build chips as HTML (gameover recap). */
  private buildChipsHtml(): string {
    const g = this.game;
    const chips: string[] = [];
    for (const [id, n] of Object.entries(g.upgradeLevels)) {
      if (id.startsWith('skill:')) continue;
      const def = UPGRADES.find((u) => u.id === id);
      if (def) chips.push(`<span class="hud-chip" title="${t(`up_${id}_name`)}">${def.icon}${n > 1 ? `<span class="lv">Lv${n}</span>` : ''}</span>`);
    }
    if (g.runSkill) {
      chips.push(`<span class="hud-chip" title="${t(`skill_${g.runSkill}_name`)}">${skillById(g.runSkill).icon}<span class="lv">Lv${g.skillLevel}</span></span>`);
    }
    return chips.length ? `<div class="hud-chips" style="justify-content:center;max-width:none;margin-bottom:10px">${chips.join('')}</div>` : '';
  }

  /** Render the run's build as small icon chips under the HUD bars. */
  setBuildChips(chips: { icon: string; lv?: number }[]): void {
    if (!this.chipsEl) return;
    this.chipsEl.innerHTML = chips
      .map((c) => `<span class="hud-chip">${c.icon}${c.lv && c.lv > 1 ? `<span class="lv">Lv${c.lv}</span>` : ''}</span>`)
      .join('');
  }

  /** Level-3 skill draft: pick one of three starting skills (blocking modal). */
  showSkillPick(): void {
    const pool = draftSkillPool(this.game.save.ownedSkills);
    const cards = pool.map((s) => `
        <div class="upgrade-card tag-${s.tag}" data-skill="${s.id}">
          <span class="icon">${s.icon}</span>
          <div class="name">${t(`skill_${s.id}_name`)}</div>
          <div class="desc">${t(`skill_${s.id}_desc`)}</div>
          <div class="card-badge">${t('badge_skill')}</div>
        </div>`).join('');
    const el = this.makeOverlay(`
      <div class="panel modal">
        <h2 class="upgrade-title">☯ ${t('pick_skill', { n: this.game.level })}</h2>
        <div class="upgrade-sub">${t('pick_skill_sub')}</div>
        <div class="card-row">${cards}</div>
      </div>
    `);
    el.querySelectorAll<HTMLElement>('.upgrade-card').forEach((c) => {
      c.addEventListener('click', () => {
        this.game.applySkill(c.dataset.skill as SkillKind);
        this.game.uiClick();
      });
    });
  }

  hideHud(): void {
    this.hud?.remove();
    this.hud = null;
  }

  updateHud(s: HudSnapshot, dashFraction: number): void {
    if (!this.hud) return;
    // 10Hz throttle: every style/text write is a paint on mobile WebView.
    const nowMs = performance.now();
    if (nowMs - this.lastHudMs < 100) return;
    this.lastHudMs = nowMs;
    const hpFrac = Math.max(0, s.hp / s.maxHp);
    this.hpFill.style.transform = `scaleX(${hpFrac})`;
    this.hpBar.classList.toggle('low', hpFrac < 0.32);
    const hpLabel = this.hud.querySelector('[data-hp-label]') as HTMLElement;
    hpLabel.textContent = `${Math.ceil(s.hp)}`;
    this.xpFill.style.transform = `scaleX(${Math.min(1, s.xp / s.xpNeeded)})`;
    this.harmonyFill.style.transform = `scaleX(${Math.min(1, s.harmony / 100)})`;
    this.harmonyBar.classList.toggle('full', s.harmony >= 100);

    this.waveLabel.textContent = s.wave > 0 ? t('hud_wave', { n: s.wave }) : '—';
    const m = Math.floor(s.time / 60);
    const sec = Math.floor(s.time % 60);
    this.timerLabel.textContent = `${m}:${String(sec).padStart(2, '0')}`;
    this.phaseLabel.textContent = t(PHASE_KEYS[s.phaseKey] ?? s.phaseKey);
    this.phaseLabel.classList.toggle('chase', s.phaseKey === 'chase');

    if (s.score !== this.lastScore) {
      this.scoreLabel.textContent = String(s.score);
      if (s.score > this.lastScore) {
        this.scoreLabel.classList.remove('bump');
        void this.scoreLabel.offsetWidth;
        this.scoreLabel.classList.add('bump');
      }
      this.lastScore = s.score;
    }
    if (s.combo >= 2) {
      this.comboLabel.textContent = `x${s.combo} COMBO`;
      this.comboLabel.classList.add('show');
      if (s.combo !== this.lastCombo) {
        this.comboLabel.classList.remove('bump');
        void this.comboLabel.offsetWidth;
        this.comboLabel.classList.add('bump');
      }
    } else {
      this.comboLabel.classList.remove('show');
    }
    this.lastCombo = s.combo;
    this.orangeLabel.textContent = t('oranges', { n: s.runOranges });
    this.game.input.setDashCooldown(dashFraction);

    // Dash recharge indicator (HUD, mirrors the touch button).
    const ready = dashFraction <= 0;
    this.dashFill.style.transform = `scaleX(${1 - dashFraction})`;
    this.dashWrap.classList.toggle('charging', !ready);
    if (ready !== this.dashReady) {
      this.dashReady = ready;
      this.dashLabel.classList.toggle('ready', ready);
      if (ready) {
        this.dashLabel.classList.remove('bump');
        void this.dashLabel.offsetWidth;
        this.dashLabel.classList.add('bump');
      }
    }
  }

  showBanner(text: string, danger = false): void {
    this.banner?.remove();
    const el = document.createElement('div');
    el.className = `wave-banner${danger ? ' danger' : ''}`;
    el.textContent = text;
    document.getElementById('app')!.appendChild(el);
    this.banner = el;
    // Restart animation.
    void el.offsetWidth;
    el.classList.add('show');
    setTimeout(() => { if (this.banner === el) { el.remove(); this.banner = null; } }, 2300);
  }

  // ================= OVERLAYS =================

  private clearOverlay(): void {
    this.overlay?.remove();
    this.overlay = null;
  }

  private makeOverlay(inner: string): HTMLElement {
    this.clearOverlay();
    const el = document.createElement('div');
    el.className = 'screen-overlay';
    el.innerHTML = inner;
    this.uiRoot.appendChild(el);
    this.overlay = el;
    return el;
  }

  showUpgrade(choices: UpgradeDef[], level: number): void {
    const cards = choices.map((u) => {
      const isSkill = u.kind === 'skill';
      const sid = isSkill ? u.id.split(':')[1] : u.id;
      const lvlShown = isSkill ? parseInt(u.id.split(':')[2], 10) : (this.game.upgradeLevels[u.id] ?? 0) + 1;
      const name = t(isSkill ? `skill_${sid}_name` : `up_${u.id}_name`);
      const desc = t(isSkill ? `skill_${sid}_desc` : `up_${u.id}_desc`);
      const badge = u.kind === 'mechanic' ? t('badge_mech') : isSkill ? t('badge_skill') : '';
      return `
        <div class="upgrade-card tag-${u.tag}" data-up="${u.id}">
          <span class="icon">${u.icon}</span>
          <div class="name">${name}</div>
          <div class="desc">${desc}</div>
          <div class="lvl">${t('upgrade_lv', { n: lvlShown })}</div>
          ${badge ? `<div class="card-badge">${badge}</div>` : ''}
        </div>`;
    }).join('');
    const el = this.makeOverlay(`
      <div class="panel modal">
        <h2 class="upgrade-title">☯ ${t('lvlup', { n: level })}</h2>
        <div class="upgrade-sub">${t('pick_upgrade')}</div>
        <div class="card-row">${cards}</div>
      </div>
    `);
    el.querySelectorAll<HTMLElement>('.upgrade-card').forEach((c) => {
      c.addEventListener('click', () => {
        this.game.applyUpgrade(c.dataset.up!);
        this.game.uiClick();
      });
    });
  }

  // ================= hint cards =================

  /** Blocking lore/mechanics card with an explicit «ОК»; caller decides
   *  what happens next (queued cards show one after another). */
  showBlockingHint(id: string, onOk: () => void): void {
    const el = this.makeOverlay(`
      <div class="panel modal hint-modal">
        <div class="hint-title big">${t(`hint_${id}_title`)}</div>
        <div class="hint-desc">${t(`hint_${id}_desc`)}</div>
        <div class="btn-row"><button class="btn" data-act="hintok" data-k="hint_ok"></button></div>
      </div>
    `);
    el.querySelector('[data-act="hintok"]')?.addEventListener('click', () => {
      this.game.uiClick();
      this.clearOverlay();
      onOk();
    });
    this.refreshTexts(el);
  }

  /** Blocking one-at-a-time tutorial (first run only). */
  showTutorial(ids: string[], onDone: () => void): void {
    let i = 0;
    const render = (): void => {
      const id = ids[i];
      const last = i === ids.length - 1;
      const el = this.makeOverlay(`
        <div class="panel modal hint-modal">
          <div class="hint-title big">${t(`hint_${id}_title`)}</div>
          <div class="hint-desc">${t(`hint_${id}_desc`)}</div>
          <div class="btn-row"><button class="btn" data-act="next" data-k="${last ? 'hint_go' : 'hint_next'}"></button></div>
        </div>
      `);
      el.querySelector('[data-act="next"]')?.addEventListener('click', () => {
        this.game.uiClick();
        i++;
        if (i < ids.length) render();
        else { this.clearOverlay(); onDone(); }
      });
      this.refreshTexts(el);
    };
    render();
  }

  showSettings(): void {
    const s = this.game.save.settings;
    const el = this.makeOverlay(`
      <div class="panel modal">
        <h2 data-k="set_title"></h2>
        <div class="setting-row"><span data-k="set_sfx"></span><button class="toggle ${s.sfx ? 'on' : ''}" data-t="sfx"></button></div>
        <div class="setting-row"><span data-k="set_music"></span><button class="toggle ${s.music ? 'on' : ''}" data-t="music"></button></div>
        <div class="setting-row"><span data-k="set_haptics"></span><button class="toggle ${s.haptics ? 'on' : ''}" data-t="haptics"></button></div>
        <div class="setting-row"><span data-k="set_lang"></span>
          <span>
            <button class="lang-btn ${getLang() === 'ru' ? 'active' : ''}" data-lang="ru">RU</button>
            <button class="lang-btn ${getLang() === 'en' ? 'active' : ''}" data-lang="en">EN</button>
          </span>
        </div>
        <div class="btn-row">
          <button class="btn secondary" data-act="stickrot" id="stickrot-btn"></button>
          <button class="btn secondary" data-act="debug" data-k="set_debug"></button>
        </div>
        <div class="btn-row">
          <button class="btn secondary" data-act="reset_hints" data-k="set_reset_hints"></button>
          <button class="btn" data-act="close" data-k="close"></button>
        </div>
      </div>
    `);
    const rotBtn = el.querySelector<HTMLButtonElement>('[data-act="stickrot"]')!;
    const rotLabel = (): void => {
      rotBtn.textContent = `${t('set_stickrot')}: ${((this.game.save.settings.stickRot ?? 0) * 90)}°`;
    };
    rotLabel();
    rotBtn.addEventListener('click', () => {
      this.game.cycleStickRot();
      this.game.uiClick();
      rotLabel();
    });
    el.querySelector('[data-act="debug"]')?.addEventListener('click', () => {
      this.game.toggleDebug();
      this.game.uiClick();
    });
    el.querySelector('[data-act="reset_hints"]')?.addEventListener('click', () => {
      this.game.resetHints();
      this.clearOverlay();
      this.showSettings();
    });
    el.querySelectorAll<HTMLButtonElement>('.toggle').forEach((b) => {
      b.addEventListener('click', () => {
        const key = b.dataset.t as 'sfx' | 'music' | 'haptics';
        const cur = this.game.save.settings[key];
        this.game.save.settings[key] = !cur;
        b.classList.toggle('on');
        this.game.applySettings();
        void this.game.persist();
        this.game.uiClick();
      });
    });
    el.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
      b.addEventListener('click', () => {
        setLang(b.dataset.lang as 'ru' | 'en');
        this.game.save.settings.lang = getLang();
        void this.game.persist();
        this.game.uiClick();
        this.showSettings(); // rebuild to refresh
      });
    });
    el.querySelector('[data-act="close"]')?.addEventListener('click', () => {
      this.game.uiClick();
      this.clearOverlay();
      if (this.game.state === 'menu') this.showMenu();
    });
    this.refreshTexts(el);
  }

  showSkins(): void {
    const save = this.game.save;
    const skinCards = SKINS.map((sk) => {
      const owned = save.ownedSkins.includes(sk.id);
      const equipped = save.equippedSkin === sk.id;
      return `
        <div class="skin-card ${equipped ? 'equipped' : ''} ${owned ? '' : 'locked'}" data-skin="${sk.id}">
          <span class="preview">${sk.icon}</span>
          <div class="name">${t(`skin_${sk.id}`)}</div>
          <div class="price ${owned ? 'free' : ''}">
            ${equipped ? t('skin_equipped') : owned ? t('skin_equip') : `${sk.price} 🍊`}
          </div>
        </div>`;
    }).join('');
    const perkCards = PERKS.map((p) => {
      const owned = save.ownedPerks.includes(p.id);
      return `
        <div class="skin-card ${owned ? 'equipped' : 'locked'}" data-perk="${p.id}">
          <span class="preview">${p.icon}</span>
          <div class="name">${t(`${p.id}_name`)}</div>
          <div class="desc" style="font-size:11px;color:var(--text-dim);margin-top:4px">${t(`${p.id}_desc`)}</div>
          <div class="price ${owned ? 'free' : ''}">${owned ? t('skin_owned') : `${p.price} 🍊`}</div>
        </div>`;
    }).join('');
    const skillCards = SKILLS.filter((s) => s.shop).map((s) => {
      const owned = save.ownedSkills.includes(s.id);
      return `
        <div class="skin-card ${owned ? 'equipped' : 'locked'}" data-skillbuy="${s.id}">
          <span class="preview">${s.icon}</span>
          <div class="name">${t(`skill_${s.id}_name`)}</div>
          <div class="desc" style="font-size:11px;color:var(--text-dim);margin-top:4px">${t(`skill_${s.id}_desc`)}</div>
          <div class="price ${owned ? 'free' : ''}">${owned ? t('skin_owned') : `${s.shop} 🍊`}</div>
        </div>`;
    }).join('');
    const el = this.makeOverlay(`
      <div class="panel modal">
        <h2 data-k="skins_title"></h2>
        <div class="menu-oranges" style="text-align:center;margin-bottom:12px">${t('oranges', { n: save.oranges })}</div>
        <div class="skin-grid">${skinCards}</div>
        <h2 style="margin-top:18px" data-k="perks_title"></h2>
        <div class="skin-grid">${perkCards}</div>
        <h2 style="margin-top:18px" data-k="shop_skills"></h2>
        <div class="skin-grid">${skillCards}</div>
        <div class="btn-row"><button class="btn" data-act="close" data-k="close"></button></div>
      </div>
    `);
    el.querySelectorAll<HTMLElement>('[data-skin]').forEach((c) => {
      c.addEventListener('click', () => { this.game.handleSkinClick(c.dataset.skin!); });
    });
    el.querySelectorAll<HTMLElement>('[data-perk]').forEach((c) => {
      c.addEventListener('click', () => { this.game.handlePerkClick(c.dataset.perk!); });
    });
    el.querySelectorAll<HTMLElement>('[data-skillbuy]').forEach((c) => {
      c.addEventListener('click', () => { this.game.buySkill(c.dataset.skillbuy as SkillKind); });
    });
    el.querySelector('[data-act="close"]')?.addEventListener('click', () => {
      this.game.uiClick();
      this.clearOverlay();
      if (this.game.state === 'menu') this.showMenu();
    });
    this.refreshTexts(el);
  }

  showPause(): void {
    // Build recap: what this run's build looks like right now.
    const g = this.game;
    const chips: string[] = [];
    for (const [id, n] of Object.entries(g.upgradeLevels)) {
      if (id.startsWith('skill:')) continue;
      const def = UPGRADES.find((u) => u.id === id);
      if (def) chips.push(`<span class="hud-chip" title="${t(`up_${id}_name`)}">${def.icon}${n > 1 ? `<span class="lv">Lv${n}</span>` : ''}</span>`);
    }
    if (g.runSkill) {
      chips.push(`<span class="hud-chip" title="${t(`skill_${g.runSkill}_name`)}">${skillById(g.runSkill).icon}<span class="lv">Lv${g.skillLevel}</span></span>`);
    }
    const el = this.makeOverlay(`
      <div class="panel modal" style="max-width:380px">
        <h2 data-k="pause_title"></h2>
        ${chips.length ? `<div class="upgrade-sub" data-k="pause_build"></div><div class="hud-chips" style="justify-content:center;max-width:none">${chips.join('')}</div>` : ''}
        <div class="btn-row" style="flex-direction:column;align-items:stretch">
          <button class="btn" data-act="resume" data-k="pause_resume"></button>
          <button class="btn secondary" data-act="restart" data-k="pause_restart"></button>
          <button class="btn secondary" data-act="fs" data-k="pause_fs"></button>
          <button class="btn secondary" data-act="menu" data-k="pause_menu"></button>
        </div>
      </div>
    `);
    el.querySelector('[data-act="resume"]')?.addEventListener('click', () => { this.game.togglePause(); });
    el.querySelector('[data-act="fs"]')?.addEventListener('click', () => { this.game.toggleFullscreen(); });
    el.querySelector('[data-act="restart"]')?.addEventListener('click', () => { this.game.bankRunOranges(); this.game.startRun(); });
    el.querySelector('[data-act="menu"]')?.addEventListener('click', () => { this.game.bankRunOranges(); this.game.goToMenu(); });
    this.refreshTexts(el);
  }

  hideOverlay(): void { this.clearOverlay(); }

  private tutorialEl!: HTMLElement;

  /** First-run objective strip (practice, not just cards). */
  setTutorialStep(key: string | null): void {
    if (!this.tutorialEl) return;
    if (!key) { this.tutorialEl.textContent = ''; this.tutorialEl.style.display = 'none'; }
    else { this.tutorialEl.textContent = '🎯 ' + t(key); this.tutorialEl.style.display = ''; }
  }

  showGameOver(sum: RunSummary): void {
    const fmtTime = `${Math.floor(sum.time / 60)}:${String(Math.floor(sum.time % 60)).padStart(2, '0')}`;
    const el = this.makeOverlay(`
      <div class="panel modal" style="max-width:460px">
        <h2 data-k="go_title"></h2>
        <div class="upgrade-sub" data-k="go_subtitle" style="margin-bottom:8px"></div>
        ${sum.newRecord ? `<div class="go-newrecord" data-k="go_newrecord"></div>` : ''}
        ${sum.daily ? `<div class="go-newrecord" style="${sum.dailyNew ? '' : 'opacity:0.75'}">${sum.dailyNew ? t('daily_new') : t('daily_record', { n: sum.dailyBest ?? sum.score })}</div>` : ''}
        ${sum.daily && (sum.dailyStreak ?? 0) > 1 ? `<div class="go-newrecord" style="opacity:0.85">${t('daily_streak', { n: sum.dailyStreak! })}</div>` : ''}
        ${sum.tip ? `<div class="upgrade-sub" style="margin-bottom:8px">${sum.tip}</div>` : ''}
        ${this.buildChipsHtml()}
        <div class="go-score-final">${sum.score}</div>
        <div class="upgrade-sub" style="margin-bottom:2px" data-k="go_score"></div>
        <div class="go-stats">
          <div class="go-stat"><span data-k="go_time"></span><span class="v">${fmtTime}</span></div>
          <div class="go-stat"><span data-k="go_wave"></span><span class="v">${sum.wave}</span></div>
          <div class="go-stat"><span data-k="go_fruits"></span><span class="v">${sum.fruits}</span></div>
          <div class="go-stat"><span data-k="go_kills"></span><span class="v">${sum.kills}</span></div>
          <div class="go-stat"><span data-k="go_combo"></span><span class="v">x${sum.maxCombo}</span></div>
          <div class="go-stat"><span>${t('oranges', { n: this.game.save.oranges })}</span></div>
        </div>
        <div class="go-earned">${t('go_earned', { n: sum.orangesEarned })}</div>
        <div class="btn-row">
          <button class="btn" data-act="retry" data-k="go_retry"></button>
          <button class="btn secondary" data-act="share" data-k="go_share"></button>
          <button class="btn secondary" data-act="menu" data-k="go_menu"></button>
        </div>
      </div>
    `);
    el.querySelector('[data-act="retry"]')?.addEventListener('click', () => { this.game.startRun(); });
    el.querySelector('[data-act="share"]')?.addEventListener('click', () => { void this.game.shareRun(); });
    el.querySelector('[data-act="menu"]')?.addEventListener('click', () => { this.game.goToMenu(); });
    this.refreshTexts(el);
  }

  toast(msg: string): void {
    this.toastEl?.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.getElementById('app')!.appendChild(el);
    this.toastEl = el;
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { el.remove(); if (this.toastEl === el) this.toastEl = null; }, 1800);
  }

  // ================= i18n refresh =================

  refreshTexts(root?: HTMLElement): void {
    const scope = root ?? document;
    scope.querySelectorAll<HTMLElement>('[data-k]').forEach((el) => {
      el.textContent = t(el.dataset.k!);
    });
    if (this.hud) {
      const hpLabel = this.hud.querySelector('[data-hp-label]');
      if (hpLabel) hpLabel.textContent = `${Math.ceil(this.game.capybara?.hp ?? 0)}`;
      this.phaseLabel.textContent = t(PHASE_KEYS[this.game.phaseKey] ?? this.game.phaseKey);
      if (this.hintEl) {
        const touch = window.matchMedia?.('(pointer: coarse)').matches;
        this.hintEl.textContent = touch ? t('hint_mobile') : t('hint_move');
      }
    }
    if (this.menu) {
      const bestEl = this.menu.querySelector('[data-k-best]') as HTMLElement;
      const orangeEl = this.menu.querySelector('[data-k-oranges]') as HTMLElement;
      const best = this.game.save.bestScore;
      bestEl.textContent = best > 0 ? t('best', { score: best, wave: this.game.save.bestWave }) : t('best_none');
      orangeEl.textContent = t('oranges', { n: this.game.save.oranges });
      this.menu.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.lang === getLang());
      });
    }
  }
}

// Keep tree-shaking honest about used exports.
void UPGRADES;
