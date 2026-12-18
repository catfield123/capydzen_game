# Capybara Zen — Архитектура

> Техническая документация проекта «Капибара: Дзен» (Capybara Zen).
> Стек: **Vanilla TypeScript + Three.js + Vite**. Без React, без внешних ассетов
> (всё процедурное: меши, текстуры-цвета, звук через WebAudio-синтез).
> UI — DOM поверх канваса. Цели: обычный браузер + Telegram Mini App.

Соседние документы: [GAME_DESIGN.md](GAME_DESIGN.md) — геймдизайн и цифры,
[PLAN.md](PLAN.md) — что сделано и что открыто, [ROADMAP.md](ROADMAP.md) — куда движемся.

---

## 1. Дерево проекта

```
src/
  main.ts              — точка входа: boot(), выбор платформы, запуск Game
  Game.ts              — ядро: gameState, фазы волны, спавн, апгрейды,
                         quality-тиры, виртуальный ландшафт, share, диагностика
  core/
    EventBus.ts        — минимальная шина событий (uiClick, pickups, fx-хуки)
    Input.ts           — клавиатура + pointer; плавающий джойстик;
                         маппинг координат через инверсию CSS-трансформа #app
    TimeControl.ts     — hit-stop, slow-mo, масштаб времени (баг 40xspeed починен тут)
    CameraRig.ts       — изометрическая follow-камера, setZoom (0.78 на телефонах)
  entities/
    Capybara.ts        — игрок: stats (shared-mutable, один объект с Game.stats),
                         дэш, аура, контактный инвул, реген, пруд-хил
    Enemy.ts           — 6 типов врагов + конечные автоматы (walk/dive/...),
                         гусиный дальнобой, осины dive-detonate, пиявки split
    Tower.ts           — «тотем хаоса»: враг-строение, стреляет ядрами
    Pickup.ts          — апельсины (магнит, сбор)
    World.ts           — арена, трава (InstancedMesh ~1700 blades), деревья,
                         облака, пруд, blob-тени
  juice/
    ParticleSystem.ts  — частицы (искры, брызги, «+» поверхушек)
    FloatText.ts       — всплывающий текст урона/очков
    ScreenFx.ts        — screen shake, flash, hit-stop хуки
  audio/
    Sfx.ts             — весь SFX синтез на WebAudio; ЕДИНЫЙ общий AudioContext
                         (get context() / get noiseBuffer()) — критично для TG
    Music.ts           — генеративная музыка поверх того же контекста
  models/ModelFactory.ts — процедурные low-poly меши (MeshLambertMaterial,
                         flatShading:true)
  platform/
    types.ts           — интерфейсы Platform/SaveAdapter, SaveData, DEFAULT_SAVE
    browser.ts         — адаптер браузера: fullscreen API, storage
    telegram.ts        — адаптер TG: асинхронная загрузка SDK (timeout 2500ms),
                         looksLikeTelegram(), lockOrientation('landscape'),
                         requestFullscreen({immersive}), safeAreaInset, share()
    save.ts            — LocalSaveAdapter (localStorage) + CloudSaveAdapter
                         (TG CloudStorage, зеркало в localStorage), merge()
                         с Array.isArray-гардами для массивов
  ui/
    UiManager.ts       — экраны (меню/магазин/настройки/пауза/gameover), HUD,
                         блокирующие hint-карточки, bankRunOranges()
    i18n.ts            — RU/EN словари, авто-детект через TG language_code
    styles.css         — весь UI-CSS, включая виртуальный ландшафт и safe-area
  data/upgrades.ts     — рановые апгрейды, перки и скины ( Shop )
public/og.png          — OG-картинка 1200×630 (генерится test/ogshot.mjs)
index.html             — OG-meta, viewport-fit=cover, Telegram SDK НЕ в head
test/*.mjs             — Playwright-тесты (Firefox headless)
```

---

## 2. Загрузка и boot-flow

1. `main.ts` → `looksLikeTelegram()` (эвристика по `window.Telegram` /referrer/ UA).
2. Если TG — асинхронный `<script>` SDK с **timeout 2.5s** (блокирующий script
   в head когда-то вешал boot — так больше нельзя).
3. `Game.boot()`:
   - `this.resize()` → **`applyQualityTier()`** (важно: раньше tier применялся
     только даунгрейдом и `pixelRatio` оставался 1x — мыло на телефонах);
   - построение сцены меню-сцены, UI, Input, платформенный `init()`.
4. `platform.init()` (telegram.ts): `ready()`, `expand()`,
   `disableVerticalSwipes()`, `requestFullscreen({immersive:true})` → затем
   **`lockOrientation('landscape')`** (аргумент обязателен, голый вызов —
   no-op; на части клиентов лок работает только в fullscreen — поэтому лок
   повторяется после промиса fullscreen и на `fullscreenChanged`).

### Виртуальный ландшафт (`OrientationManager`)
TG форсит портрет, поэтому в TG-режиме на портрете приложение рисуется
ландшафтом и крутится CSS-трансформом:

- `src/platform/orientation.ts` (`OrientationManager`) создаётся в `main.ts`
  **до** ожидания Telegram SDK — загрузочный экран поворачивается сразу;
  в `index.html` есть такой же инлайн-скрипт для первого кадра до бандла;
- класс `body.rotated`; направление поворота зависит от того, каким боком
  держат телефон: `side='left'` (верхний край телефона слева, gamma < 0) →
  `translate(W,0) rotate(90deg)`, `side='right'` (верхний край справа,
  gamma > 0) → `translate(0,H) rotate(-90deg)` (legacy-дефолт). Сторона
  берётся из `deviceorientation` gamma с порогом 40° и дебаунсом 120 мс;
  смена стороны перестраивает геометрию и инвалидирует кэш матрицы Input;
- `#app` и `#ui-root` получают **явные inline px** (`width=innerHeight px;
  height=innerWidth px`, `transformOrigin 0 0`). Явные px — принципиально:
  stretch/`inset:0`/`vh` внутри повёрнутого fixed-контейнера рассинхронятся
  в части webview (меню обрезало «половину» — корень там);
- CSS-переменные `--lw/--lh` (логические px) для clamp-шрифтов и размеров;
- `--chrome-right` / `--chrome-left`: полоса нативного чипа TG поверх
  физического верха. При `rotate(-90deg)` физический верх → логический
  правый край, при `rotate(+90deg)` → логический левый. Значение
  `clamp(56..96, safeAreaInset.top)` — **кламп обязателен**: мусорный inset
  в сотни px резал меню по центру экрана;
- `Input.refreshInvMatrix()`: читает `getComputedStyle(#app).transform` →
  `DOMMatrix.inverse()` → `transformPoint(clientX, clientY)` —
  **самокалибровка**: маппинг точки пальца выводится из фактической
  трансформации (работает для обоих ±90°);
- фолбэк без матрицы: `{x: innerHeight - clientY, y: clientX}`.

Если `lockOrientation('landscape')` сработал на устройстве — viewport
становится настоящим ландшафтом, `innerWidth > innerHeight`, и вся
ротационная ветка сама отключается (логика живёт на живых размерах).

### Компактное меню без скролла (`body.landscape-compact`)
`OrientationManager` добавляет класс, когда логическая высота ландшафта
≤ 520px (и телефонная ротация, и настоящий ландшафт). Меню становится
двухколоночным: слева `.menu-info` (заголовок/подзаголовок/апельсины/рекорд),
справа `.menu-buttons` сеткой 2×N; `overflow: hidden` — прокрутка не нужна.
Учитываются `--safe-*` и chrome-полоса текущей стороны.

---

## 3. Игровой цикл и фазы

`Game.updatePlaying(dt)` порядок проверок (важен!):

```
if (tutorialHold || hintHold) return;      // блокирующие карточки морозят мир
if (input.consumePause()) showPause()      // пауза НЕ может съедать карточки
...
```

Машина состояний фаз (`phaseKey`):

```
intro (7s) → chill (фикс 11s) → warning (2.3s) → wave (кап 50s, WAVE_TIME_MAX)
                    ↑____________________________________|
wave каждые 3-й → chase (босс-крок Гром, кап 60s)
```

- Волна идёт **по часам** (напряжение): leftovers перетекают в следующую волну,
  но принудительный конец волны с баннером `banner_urgent`.
- `waveBudget = wave === 1 ? 0 : 10 + wave * 6` — **волна 1 = тотем-спотлайт**
  (только тотем, без врагов), волна 2 = только комары, дальше микс по гейтам.
- Честное завершение волны: `waveSpawned >= waveBudget && alive === 0 &&
  waveTowersSpawned >= towersWanted() && towers.length === 0` — все тотемы
  волны должны подняться И пасть (иначе бюджет-0 волна «само-зачистилась»
  раньше появления тотема). Плюс форс-таймаут 50с.
- `towersWanted() = min(5, 1 + floor((wave-1)/2))`; кап на поле тотемов — 8
  (против runaway-накопления при перетекающих волнах).
- `pickWaveEnemy()`: волна 2 → `mosquito`; гейты: гуси `wave >= 2`,
  снапперы/осы/пиявки — позже (см. GAME_DESIGN).

---

## 4. Платформенный слой

`platform/types.ts` — адаптеры: `Platform` (share, lockOrientation, haptic,
storage-адаптер, isTelegram) и `SaveAdapter {load, save}`.

- **telegram.ts**: `TG_APP_LINK = 'https://t.me/capydzen_game_bot/game'` —
  share из TG шлёт именно эту ссылку (браузерный фолбэк — github-pages URL);
  `shareMessage` нативно НЕ используется — требует `PreparedInlineMessage`
  с сервера (savePreparedInlineMessage + bot token) — см. ROADMAP M3.
- **save.ts**: ключ `capyzen_save_v1`; CloudSaveAdapter зеркалирует данные в
  localStorage; `merge()` с `Array.isArray`-гардами для
  `ownedSkins/ownedPerks/seenHints` (старые сейвы не ломают новые поля).
- Аудио: **один общий AudioContext** для Sfx и Music (иначе TG-политика
  оставляет второй контекст suspended = тишина). Resume на
  visibilitychange/focus/каждые 2с.

---

## 5. Производительность

- Blob-тени вместо shadow maps; инстанс-трава; облака;
- 4 quality-тира; лестница пиксель-рейatio: `const pr = min(2, dpr);
  tiers = [pr, pr, 1.5, 1]` — **разрешение жертвуется последним**;
- `applyQualityTier()` вызывается при boot и при просадках.

---

## 6. UI-система

- `UiManager` рисует экраны в `#ui-root`; pointer-events: auto только на
  не-HUD детях (`#ui-root > *:not(.hud)`) — починен критический баг тача.
- **Hint-карточки**: блокирующие, по одной, с «ОК»; очередь `Game.hintQueue`,
  `pumpHints()`, мороз `hintHold`; `seenHints` в сейве. Триггеры: интро-карточки
  и первое появление вида (`enemy_*`) и тотема (`tower`).
- **Пауза** кнопка справа (`right: calc(72px + safe)`) — за TG-чипом;
  «Заново»/«В меню» сначала `bankRunOranges()` (иначе ран-апельсины терялись).
- Настройки: язык, звук, качество, **поворот стика 0/90/180/270**
  (`Input.stickRot`, `bootStickRot()`), сброс подсказок, диагностика.
- **Диагностика**: кнопка в настройках + скрытый жест — **зажатие за заголовок
  ~1с** (`toggleDebug()`) — зелёная плашка с inner/vv/transform/rect'ами.
  Нужна как источник правды с реальных устройств.
- Меню в ротации: компактное, **влезает без скролла** (профиль 392×852:
  scrollHeight == clientHeight); `touch-action: pan-y` как страховка.

---

## 7. Ввод

- Desktop: WASD/стрелки, Space/Shift дэш, P/Esc пауза, F fullscreen.
- Touch: **плавающий джойстик под пальцем** (не фиксированный геймпад),
  дэш-кнопка. База джойстика центрируется `translate(-50%,-50%)` (потеря
  этого transform когда-то давала «сдвиг от пальца»).
- Направление стика на реальном устройстве может отличаться на четверть
  оборота — страховка `stickRot` в настройках; кандидат в дефолт после
  отчёта пользователя.

---

## 8. Сборка и деплой (runbook)

- `npx tsc --noEmit && npx vite build` → `dist/` (~600 kB, gzip ~160 kB).
- Git remote `git@catfield123-github:catfield123/capydzen_game.git`;
  **формат объектов sha256** (`--object-format=sha256`; sha1-пуш падает).
- Деплой = push `dist/` в `gh-pages` через worktree:
  ```bash
  git add -A && git commit -q -m "..." && git push origin main
  git worktree add /tmp/capydzen-ghp gh-pages
  cd /tmp/capydzen-ghp && rm -rf assets index.html og.png
  cp -r <repo>/dist/* . && git add -A && git commit -q -m "Deploy: ..."
  git push origin gh-pages
  cd <repo> && git worktree remove /tmp/capydzen-ghp && git worktree prune
  ```
  (`og.png` удалять тоже — иначе stale.)
- Live: `https://catfield123.github.io/capydzen_game/`
  (он же Mini App URL в BotFather; `og:image` = `…/og.png`).
- Локально: `npx vite preview --port 4173 --strictPort --host`.

---

## 9. Тесты (Playwright, headless **Firefox**)

- Пользовательское правило: **только Firefox**, не Chromium.
- Скрипты живут в `test/*.mjs` (вне папки — `ERR_MODULE_NOT_FOUND`).
- Во всех тестах route-guard: abort всего, кроме `localhost`/`data:`.
- `isMobile` в Firefox не поддерживается → `{viewport, hasTouch:true}`;
  DPR через `deviceScaleFactor`.
- TG эмулируется `addInitScript`-стабом `window.Telegram.WebApp`
  (ready/expand/onEvent/lockOrientation/requestFullscreen/safeAreaInset/
  initDataUnsafe.language_code).
- Ключевые сценарные тесты: `smoke`, `hints`, `fixes` (оса+банкинг),
  `wavetimeout`, `waveorder` (волна 1 тотем / волна 2 комары), `menfit`
  (меню влезает без скролла в 392×852), `sharp` (DPR), `vland*` (поворот),
  `stickmap/stickdbg` (маппинг), `chrome` (TG-чип), `ogshot` (OG-картинка).
- `getBoundingClientRect()` на повёрнутом элементе возвращает **свопнутый**
  hull — не путать с локальной геометрией.
- Реальные устройства — источник правды по тачу/направлению/чипу; headless
  Firefox не воспроизводит webview-квирки Chromium.

---

## 10. Известные грабли (шпаргалка)

| Грабля | Последствие | Правило |
|---|---|---|
| Блокирующий `<script>` TG SDK | boot виснет | асинхронно + timeout 2.5s |
| Два AudioContext | тишина в TG | один общий, resume по всем поводам |
| `pixelRatio` не применяется при boot | мыло на телефонах | `applyQualityTier()` в boot |
| `lockOrientation()` без аргумента | no-op | всегда `'landscape'` |
| stretch/inset/vh внутри повёрнутого fixed | обрезанные UI на webview | явные inline px + `--lw/--lh` |
| `safeAreaInset` без клампа | padding режет экран пополам | `clamp(56..96)` |
| `transform: translate(-50%,-50%)` у джойстика | «сдвиг от пальца» | не снимать |
| sha1 push в sha256-репо | пуш падает | `--object-format=sha256` |
| `overflow-x` без pan-y | скролл мёртв в ротации | `touch-action: pan-y` |