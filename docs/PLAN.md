# Capybara Zen — План и текущее состояние

> Хроника сделанного, открытые вопросы, риски. Roadmap вперёд — в [ROADMAP.md](ROADMAP.md),
> техдони — [ARCHITECTURE.md](ARCHITECTURE.md), цифры — [GAME_DESIGN.md](GAME_DESIGN.md).
> Конвенция: `[DONE:n]` — шаги исходного плана.

---

## 1. Исходный план: шаги 1–14 ✅

- [DONE:1] Скаффолд (Vite+TS+Three), платформенный слой, core-движок.
- [DONE:2] Мир: арена, трава-инстансы, деревья, облака, пруд.
- [DONE:3] Контроллер капибары (WASD/джойстик, дэш).
- [DONE:4] Survivor-ядро: волны, спавн, XP/апгрейды.
- [DONE:5] Chill/Chase-гибрид: фазы, крок-босс Гром.
- [DONE:6] Juice-пасс: частицы, hit-stop, shake, squash&stretch, float-text.
- [DONE:7] Процедурный звук: Sfx-синтез + генеративная музыка.
- [DONE:8] Мета: апельсины, перки, скины, сейв.
- [DONE:9] Мобильный UI: HUD, пауза, экраны.
- [DONE:10] Адаптивный перф: quality-тиры.
- [DONE:11] RU/EN i18n + авто-детект TG language_code.
- [DONE:12] Telegram-платформа: SDK async, share, storage.
- [DONE:13] Полное экранные-состояния (меню/магазин/настройки/gameover).
- [DONE:14] Деплой-пайплайн GitHub Pages (worktree gh-pages).

---

## 2. Итерации после плана (хроника)

### Баги-монстры
- [x] 40× speed bug в `TimeControl.ts`.
- [x] TG boot-hang: блокирующий SDK-script удалён из head; async+timeout 2.5s.
- [x] Критический мобильный тач: `pointer-events` правило для `#ui-root > *:not(.hud)`.
- [x] «Невозможные» баги: массив shots, HP-бары-спрайты (depthTest:false +
      контр-ротация), крок HP 560→380, «башни» → враждебные тотемы хаоса.
- [x] Мыло на телефонах: `applyQualityTier()` не звался при boot → pixelRatio 1x.
      Лестница `[pr, pr, 1.5, 1]` — разрешение жертвуется последним.

### Мобильный/TG-опыт
- [x] Fullscreen: F-кнопка + ⛶, платформенные адаптеры.
- [x] Форс-ландшафт: `#rotate-overlay`, авто-пауза на портрете.
- [x] Виртуальный ландшафт для TG-портрета: `body.rotated`, CCW-поворот
      (кнопка TG-«Закрыть» справа у юзера).
- [x] Zoom камеры на телефонах 0.78.
- [x] Pause-кнопка: left → right `calc(72px+safe)` за TG-чипом.
- [x] Меню-ротация: JS px-геометрия, `%`-max-height, safe-центр, `--lw/--lh`.
- [x] Аудио в TG: один общий AudioContext, resume-поверхы (visibility/focus/2s).
- [x] Share: robust t.me-линк + фолбэки; **из TG шлём `https://t.me/capydzen_game_bot/game`**.
- [x] OG-картинка `public/og.png` (1200×630, `test/ogshot.mjs`) + meta-теги.
- [x] `lockOrientation('landscape')` **с аргументом** (голый вызов = no-op) +
      иммерсивный fullscreen — если TG поддерживает, ротационный костыль выключается сам.
- [x] Меню-резильентность: явный px-бокс `#ui-root`, кламп `--chrome-right`
      ≤96px, компактное меню **без скролла** в ротации, `touch-action: pan-y`.
- [x] Диагностика: кнопка в настройках + **зажатие за заголовок ~1s** →
      зелёная плашка с геометрией (источник правды с устройства).

### Геймплей/баланс
- [x] Волны по таймеру (напряжение): `WAVE_TIME_MAX=50`, chill фикс 11s,
      баннер `banner_urgent`; кап тотемов 8.
- [x] Три новых врага: снаппер (отражение 35%), оса (dive-detonate AoE 3.2),
      пиявка (lifesteal+splits); гейты волн; 18% батчей-сквадов.
- [x] Нерфы: гусиный пернатый range 30→13; крок 380; таймер босса 60s.
- [x] Пруд лечит; «+»-искры; аура-кап 9.375; тотем-инвул-механики и range 20.
- [x] Дэш-апгрейды (dashDamage 30, dashRange 1), дэш-таран врагов.
- [x] Бесконечная сложность; waveCleared +wave×20 и +5 апельсинов.
- [x] Осы не улетают с карты (snapTimer + abort >45 → возврат в walk).
- [x] Банкинг ран-апельсинов в паузе («Заново»/«В меню»).
- [x] **Волна 1 = тотем-спотлайт** (бюджет 0) + карточка «🗼»; волна 2 =
      комары; честный конец волны требует «все тотемы поднялись и снесены».

### UX-итерации по фидбеку юзера
- [x] Хинты: блокирующие, по одной, с «ОК», очередь; freeze до проверки паузы.
- [x] Джойстик: плавающий под пальцем; самокалибровка матрицей; `stickRot`-дial
      в настройках; баг «с отступом» = потерянный `translate(-50%,-50%)` у базы.
- [x] Пауза-кнопка за чипом TG; HUD-top до 128px.

---

## 3. Открыто / ждёт

| # | Пункт | Статус |
|---|---|---|
| 1 | Меню на реальном устройстве (после резильент-деплоя `b764567`) | ⏳ ждёт юзера |
| 2 | Направление стика на устройстве → возможный новый дефолт `stickRot` | ⏳ ждёт юзера |
| 3 | Реакция TG на `lockOrientation('landscape')` (настоящий ландшафт?) | ⏳ ждёт юзера |
| 4 | Аура vs ядра тотемов | кандидат M1 (ROADMAP 1.3) |
| 5 | Баланс волны 1 | кандидат M1 (ROADMAP 1.4) |
| 6 | Нативная share-карточка (Worker) | M3, по желанию |

---

## 4. Риски

1. **Chromium-webview квирки** не воспроизводимы в Firefox-headless →
   только диагностика + фидбек юзера; все платформенные значения клампить.
2. **TG-политики аудио/орыентации** меняются между версиями клиентов →
   фолбэки на каждый внешний вызов.
3. **localStorage/CloudStorage** может быть недоступен (private mode) →
   зеркало + try/catch уже есть; при будущем бэкенде — миграция сейва.
4. **sha256-git** — случайный `git init`/clone без флага сломает пуш.

---

## 5. Runbook быстрой итерации (памятка)

```bash
npx tsc --noEmit && npx vite build          # сборка
npx vite preview --port 4173 --strictPort --host   # локальный прогон
node test/<script>.mjs                      # e2e (Firefox, route-guard, TG-стаб)
# деплой:
git add -A && git commit -q -m "..." && git push origin main
git worktree add /tmp/capydzen-ghp gh-pages
cd /tmp/capydzen-ghp && rm -rf assets index.html og.png && cp -r ../game_vibecoded/dist/* .
git add -A && git commit -q -m "Deploy: ..." && git push origin gh-pages
git worktree remove /tmp/capydzen-ghp && git worktree prune
```