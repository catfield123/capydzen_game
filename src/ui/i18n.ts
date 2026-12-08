export type Lang = 'ru' | 'en';

type Dict = Record<string, string>;

const ru: Dict = {
  'loading': 'Загружаем дзен…',
  'title': 'CAPYBARA',
  'title2': 'ZEN',
  'subtitle': 'Капибара не воюет с хаосом. Капибара его… не замечает. Собирай апельсины, излучай дзен и переживи волны крокодилов.',
  'play': 'ИГРАТЬ',
  'settings': 'Настройки',
  'skins': 'Капибара',
  'best': 'Рекорд: {score} · волна {wave}',
  'best_none': 'Рекордов пока нет',
  'oranges': '🍊 {n}',
  'addHome': 'На главный экран',

  'hud_wave': 'ВОЛНА {n}',
  'hud_wavename': 'Волна {n}',
  'phase_intro': 'ЗНАКОМСТВО',
  'phase_chill': 'ДИТЯ',
  'phase_warning': 'ХАОС…',
  'phase_wave': 'ХАОС',
  'phase_chase': 'ПОГОНЯ!',
  'hint_move': 'WASD / стик — движение · Пробел / 💨 — дэш',
  'hint_mobile': 'Стик слева — движение · 💨 — рывок',

  'banner_wave': 'ХАОС ПРИБЛИЖАЕТСЯ',
  'banner_chase': 'ЯРОСТЬ ГРОМА',
  'banner_croc_dead': 'ГРОМ ПОВЕРЖЕН!',
  'banner_zenburst': 'ВСЕЛЕНСКИЙ ДЗЕН!',
  'banner_wave_cleared': 'ВОЛНА ОТБИТА',
  'max_aura': '🌀 Аура уже на максимуме — это 1.25× пруда',
  'banner_grom_close': 'ГРОМ БЛИЗКО…',
  'banner_tower': 'ДЗЕН-БАШНЯ ВОЗВЕДЕНА',
  'banner_pond': 'ПУДУХА ЦЕБИТ ДЗЕН',

  'lvlup': 'УРОВЕНЬ ДЗЕНА {n}',
  'pick_upgrade': 'Выбери просветление',
  'upgrade_lv': 'ур. {n}',

  'set_title': 'Настройки',
  'set_sfx': 'Звуки',
  'set_music': 'Музыка',
  'set_haptics': 'Вибрация',
  'set_lang': 'Язык',
  'close': 'Закрыть',

  'skins_title': 'Гардероб',
  'skin_equipped': 'Надето',
  'skin_equip': 'Надеть',
  'skin_buy': 'Купить',
  'skin_owned': 'Куплено',
  'perks_title': 'Наследие предков',
  'not_enough': 'Не хватает апельсинов!',
  'bought': 'Куплено! 🍊',
  'equipped': 'Надето!',

  'go_title': 'ХАОС ПОБЕДИЛ…',
  'go_subtitle': '…но дзен остаётся. Попробуй ещё раз!',
  'go_score': 'ОЧКИ',
  'go_time': 'Время',
  'go_wave': 'Волна',
  'go_fruits': 'Фрукты',
  'go_kills': 'Отбито хаоса',
  'go_combo': 'Макс. комбо',
  'go_newrecord': 'НОВЫЙ РЕКОРД!',
  'go_earned': '+{n} 🍊 в копилку',
  'go_retry': 'ЕЩЁ РАЗ',
  'go_menu': 'В меню',
  'go_share': 'Поделиться',
  'share_text': '🍊 Капибара: Дзен — мой счёт {score}, волна {wave}! Сможешь больше?',

  'pause_title': 'Пауза',
  'pause_resume': 'Продолжить',
  'pause_restart': 'Заново',
  'pause_fs': '⛶ На весь экран',
  'pause_menu': 'В меню',

  'up_auraRadius_name': 'Широкий дзен',
  'up_auraRadius_desc': 'Радиус ауры покоя +22%',
  'up_auraDamage_name': 'Крепкий покой',
  'up_auraDamage_desc': 'Сила ауры +30%',
  'up_auraSpeed_name': 'Быстрый пульс',
  'up_auraSpeed_desc': 'Аура пульсирует на 15% быстрее',
  'up_moveSpeed_name': 'Лёгкие лапы',
  'up_moveSpeed_desc': 'Скорость бега +10%',
  'up_dashCd_name': 'Скользкий побег',
  'up_dashCd_desc': 'Перезарядка рывка −20%',
  'up_dashDamage_name': 'Таранный рывок',
  'up_dashDamage_desc': 'Урон рывка +35%',
  'up_dashRange_name': 'Длинный полёт',
  'up_dashRange_desc': 'Дальность рывка +25%',
  'up_magnet_name': 'Фруктовый магнит',
  'up_magnet_desc': 'Радиус собирали +40%',
  'up_maxHp_name': 'Густая шерсть',
  'up_maxHp_desc': '+25 к макс. здоровью и лечение',
  'up_fruitValue_name': 'Сладкоежка',
  'up_fruitValue_desc': 'Ценность фруктов +1',
  'up_regen_name': 'Внутреннее спокойствие',
  'up_regen_desc': 'Регенерирует 1 HP каждые 4с',

  'skin_classic': 'Классика',
  'skin_orange': 'Апельсин на голове',
  'skin_towel': 'Онсэн-полотенце',
  'skin_crown': 'Корона дзен',
  'skin_rocker': 'Рокер',
  'perk_speed': 'Быстрые лапы',
  'perk_speed_desc': '+8% скорости навсегда',
  'perk_magnet': 'Магнит души',
  'perk_magnet_desc': '+30% радиус сбора',
  'perk_hp': 'Мудрость предков',
  'perk_hp_desc': '+25 к здоровью',
  'perk_harvest': 'Щедрый урожай',
  'perk_harvest_desc': '+1 ценность фруктов',
  'perk_aura': 'Дзен крови',
  'perk_aura_desc': '+25% сила ауры',
  'perk_dashDamage': 'Удар кометы',
  'perk_dashDamage_desc': '+30% урона рывка навсегда',
  'perk_dashRange': 'Прыжок через реку',
  'perk_dashRange_desc': '+20% дальности рывка навсегда',
};

const en: Dict = {
  'loading': 'Loading zen…',
  'title': 'CAPYBARA',
  'title2': 'ZEN',
  'subtitle': 'A capybara never fights chaos. It simply… declines to notice it. Collect oranges, radiate zen and survive the crocodile waves.',
  'play': 'PLAY',
  'settings': 'Settings',
  'skins': 'Capybara',
  'best': 'Best: {score} · wave {wave}',
  'best_none': 'No records yet',
  'oranges': '🍊 {n}',
  'addHome': 'Add to home screen',

  'hud_wave': 'WAVE {n}',
  'hud_wavename': 'Wave {n}',
  'phase_intro': 'HELLO',
  'phase_chill': 'CHILL',
  'phase_warning': 'CHAOS…',
  'phase_wave': 'CHAOS',
  'phase_chase': 'CHASE!',
  'hint_move': 'WASD / stick — move · Space / 💨 — dash',
  'hint_mobile': 'Left stick — move · 💨 — dash',

  'banner_wave': 'CHAOS APPROACHES',
  'banner_chase': "GROM'S RAGE",
  'banner_croc_dead': 'GROM DEFEATED!',
  'banner_zenburst': 'COSMIC ZEN!',
  'banner_wave_cleared': 'WAVE CLEARED',
  'max_aura': '🌀 Aura is maxed — that is 1.25x the pond',
  'banner_grom_close': 'GROM IS CLOSE…',
  'banner_tower': 'ZEN TOWER RAISED',
  'banner_pond': 'THE KOI FEED YOUR ZEN',

  'lvlup': 'ZEN LEVEL {n}',
  'pick_upgrade': 'Choose your enlightenment',
  'upgrade_lv': 'lv {n}',

  'set_title': 'Settings',
  'set_sfx': 'Sound FX',
  'set_music': 'Music',
  'set_haptics': 'Vibration',
  'set_lang': 'Language',
  'close': 'Close',

  'skins_title': 'Wardrobe',
  'skin_equipped': 'Equipped',
  'skin_equip': 'Equip',
  'skin_buy': 'Buy',
  'skin_owned': 'Owned',
  'perks_title': 'Ancestral legacy',
  'not_enough': 'Not enough oranges!',
  'bought': 'Purchased! 🍊',
  'equipped': 'Equipped!',

  'go_title': 'CHAOS WON…',
  'go_subtitle': '…but zen remains. Try again!',
  'go_score': 'SCORE',
  'go_time': 'Time',
  'go_wave': 'Wave',
  'go_fruits': 'Fruits',
  'go_kills': 'Chaos repelled',
  'go_combo': 'Max combo',
  'go_newrecord': 'NEW RECORD!',
  'go_earned': '+{n} 🍊 to your stash',
  'go_retry': 'AGAIN',
  'go_menu': 'Menu',
  'go_share': 'Share',
  'share_text': '🍊 Capybara Zen — my score is {score}, wave {wave}! Can you beat it?',

  'pause_title': 'Paused',
  'pause_resume': 'Resume',
  'pause_restart': 'Restart',
  'pause_fs': '⛶ Fullscreen',
  'pause_menu': 'Menu',

  'up_auraRadius_name': 'Wide Zen',
  'up_auraRadius_desc': 'Peace aura radius +22%',
  'up_auraDamage_name': 'Solid Peace',
  'up_auraDamage_desc': 'Aura power +30%',
  'up_auraSpeed_name': 'Quick Pulse',
  'up_auraSpeed_desc': 'Aura pulses 15% faster',
  'up_moveSpeed_name': 'Light Paws',
  'up_moveSpeed_desc': 'Run speed +10%',
  'up_dashCd_name': 'Slippery Escape',
  'up_dashCd_desc': 'Dash cooldown −20%',
  'up_dashDamage_name': 'Ramming Dash',
  'up_dashDamage_desc': 'Dash damage +35%',
  'up_dashRange_name': 'Long Flight',
  'up_dashRange_desc': 'Dash range +25%',
  'up_magnet_name': 'Fruit Magnet',
  'up_magnet_desc': 'Pickup radius +40%',
  'up_maxHp_name': 'Thick Fur',
  'up_maxHp_desc': '+25 max HP and a heal',
  'up_fruitValue_name': 'Sweet Tooth',
  'up_fruitValue_desc': 'Fruit value +1',
  'up_regen_name': 'Inner Calm',
  'up_regen_desc': 'Regenerate 1 HP every 4s',

  'skin_classic': 'Classic',
  'skin_orange': 'Orange on Head',
  'skin_towel': 'Onsen Towel',
  'skin_crown': 'Zen Crown',
  'skin_rocker': 'Rocker',
  'perk_speed': 'Swift Paws',
  'perk_speed_desc': '+8% speed forever',
  'perk_magnet': 'Soul Magnet',
  'perk_magnet_desc': '+30% pickup radius',
  'perk_hp': 'Ancestral Wisdom',
  'perk_hp_desc': '+25 HP',
  'perk_harvest': 'Generous Harvest',
  'perk_harvest_desc': '+1 fruit value',
  'perk_aura': 'Zen Blood',
  'perk_aura_desc': '+25% aura power',
  'perk_dashDamage': 'Comet Strike',
  'perk_dashDamage_desc': '+30% dash damage forever',
  'perk_dashRange': 'River Leap',
  'perk_dashRange_desc': '+20% dash range forever',
};

const dicts: Record<Lang, Dict> = { ru, en };

let current: Lang = 'ru';
const listeners: Array<() => void> = [];

export function setLang(lang: Lang): void {
  current = lang;
  for (const fn of listeners) fn();
}

export function getLang(): Lang { return current; }

export function onLangChange(fn: () => void): () => void {
  listeners.push(fn);
  return () => {
    const i = listeners.indexOf(fn);
    if (i >= 0) listeners.splice(i, 1);
  };
}

export function t(key: string, vars?: Record<string, string | number>): string {
  let s = dicts[current][key] ?? dicts.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = s.replaceAll(`{${k}}`, String(v));
    }
  }
  return s;
}
