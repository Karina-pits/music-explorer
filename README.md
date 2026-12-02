# ♪ Music Explorer

Фінальний проєкт курсу (лабораторна №12, варіант 10). SPA для пошуку музики: каталог треків,
пошук і жанри, детальні сторінки треку та виконавця, обране й власні плейлисти.

 

## Предметна область

Music Explorer: користувач шукає треки в публічному каталозі iTunes, фільтрує за жанром,
сортує, відкриває сторінки треку та виконавця, слухає 30-секундні превʼю, додає треки в
обране та створює власні плейлисти.

## Стек

React 19 · TypeScript · Vite · React Router 8 · TanStack Query 5 · Zustand 5 ·
React Hook Form + Zod · SCSS + BEM.

## Запуск

```bash
node -v                      # >= 22.22
cp .env.example .env         # Windows: copy .env.example .env
npm install
npm run dev
npm run lint
npm run build
```

## Дані (API)

[iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/)
(без ключа). Використовуються ресурси `search` та `lookup`:

| Server-side сутність | Endpoint | Де використовується |
|---|---|---|
| Треки (пошук / жанр) | `search?entity=song` | `/search` |
| Трек | `lookup?id=<trackId>` | `/tracks/:trackId` |
| Альбом (треки) | `lookup?id=<albumId>&entity=song` | блок «Інші треки з альбому» |
| Виконавець + альбоми | `lookup?id=<artistId>&entity=album` | `/artists/:artistId` |
| Треки виконавця | `lookup?id=<artistId>&entity=song` | `/artists/:artistId` |

Особливості API (враховані в data-access шарі):
- `fetch` із браузера блокується CORS, офіційний спосіб: **JSONP** (`shared/api/jsonp.ts`, з підтримкою `AbortSignal`);
- API не має `offset`, тому пагінація виконується на клієнті над отриманим набором (до 200 треків);
- ліміт ≈ 20 запитів на хвилину: у `QueryClient` великий `staleTime` та `retry: 1`.

## Маршрути

| Адреса | Сторінка | Параметри |
|---|---|---|
| `/` | redirect на `/search` | |
| `/search` | каталог, пошук, жанри, сортування, пагінація | **query:** `?q=&genre=&sort=&page=` |
| `/tracks/:trackId` | деталі треку | **route param** `trackId` |
| `/artists/:artistId` | виконавець, треки й альбоми | **route param** `artistId` |
| `/favorites` | обране | |
| `/playlists` | мої плейлисти | |
| `/playlists/:playlistId` | вміст плейлиста | **route param** `playlistId` |
| `*` | 404 | |

## Архітектура: feature-first

```
src/
├── app/         оболонка: App, routes (lazy), layout, Header, ThemeSync
├── pages/       сторінки маршрутів (композиція віджетів і features)
├── widgets/     складені UI-блоки: TrackCard, TrackList
├── features/    функціональні модулі
│   ├── catalog/    api (repository, mappers, queries), model (params, sort/filter), ui
│   ├── favorites/  Zustand store + FavoriteButton
│   ├── playlists/  Zustand store, mutations, форми й діалоги
│   ├── player/     Zustand store + PlayerBar / PlayButton
│   ├── theme/      Zustand store + ThemeToggle
│   └── toasts/     Zustand store + ToastViewport
├── domain/      типи домену (Track, Album, Artist, Playlist)
└── shared/      api (jsonp, errors), lib, ui (StateView, Pagination, Dialog, FormField, Artwork…)
```

**Напрямок залежностей:** `app → pages → widgets → features → shared / domain`.
Нижні шари не імпортують верхні. Обрано feature-first, бо кожна функціональність (каталог,
обране, плейлисти, програвач) має власні дані, state та UI й розвивається незалежно.

**Межа UI / data-access.** Весь HTTP/JSONP-код і знання про формат iTunes ізольовані в
`features/catalog/api`:

```
iTunes API → jsonp → musicRepository (DTO) → mappers (domain) → queries (TanStack Query) → pages / widgets
```

UI не імпортує `musicRepository` та `jsonp` (це перевіряє правило ESLint `no-restricted-imports`).

## Server state та client/UI state

| | Де | Що |
|---|---|---|
| **Server state** | TanStack Query (`features/catalog/api/queries.ts`) | пошук треків, трек, треки альбому, виконавець з альбомами, треки виконавця |
| **Client-owned, persisted** | Zustand + `persist` (localStorage) | обране, плейлисти, тема |
| **Client/UI, тимчасовий** | Zustand | що грає в програвачі, toasts |
| **URL state** | React Router (`useSearchParams`) | `q`, `genre`, `sort`, `page` |

Server state не дублюється в Zustand, а client-owned дані не потрапляють у TanStack Query.
Фільтр, сортування й сторінка живуть лише в URL.

**Mutations.** Музичне API не підтримує запис, тому CRUD плейлистів реалізовано для
client-owned сутності (це дозволено завданням). Операції обгорнуто в `useMutation`
(`features/playlists/api/usePlaylistMutations.ts`), щоб мати єдиний механізм pending / error /
retry. Затримка 350 мс (`PLAYLIST_LATENCY_MS`) імітує мережевий запит і потрібна лише для
демонстрації pending state; її можна прибрати в одному місці.

## Обов'язкові вимоги → де в коді

| Вимога | Реалізація |
|---|---|
| ≥ 2 пов'язані server-side сутності | треки, виконавці, альбоми (`musicRepository`) |
| Список і detail page | `/search` → `/tracks/:trackId`, `/artists/:artistId` |
| ≥ 4 маршрути, dynamic route, query params | таблиця маршрутів вище |
| Пошук, фільтрація, сортування | `SearchForm`, `GenreFilter`, `SortSelect` (`model/catalog.ts`) |
| Pagination | `shared/ui/Pagination` + `paginate()` |
| Mutation / CRUD | плейлисти: create / rename / delete, add / remove track |
| ≥ 2 форми, Zod | `SearchForm` (пошук), `PlaylistFormDialog` (create/edit плейлиста) |
| Zustand + persistence | favorites, playlists, theme (`persist`) |
| Repository | `features/catalog/api/musicRepository.ts` |
| ≥ 2 reusable UI | `StateView`, `Pagination`, `Dialog`, `ConfirmDialog`, `FormField`, `Artwork`, `TrackCard` |
| loading / error / empty / success | `StateView` + Toast |
| pending під час mutation | кнопки «Збереження...», «Додаємо...», «Видалення...» |
| повтор невдалої операції | «Спробувати ще» (refetch запитів, повтор мутації в діалозі) |

## Розширення (≥ 2)

1. **Темна тема з persistence:** Zustand + `data-theme` + CSS-змінні.
2. **Lazy routes / code splitting:** кожна сторінка через `React.lazy` + `Suspense`.
3. **Prefetch:** дані виконавця й альбому підвантажуються при наведенні на посилання (`usePrefetchMusic`).
4. **Dependent query:** треки альбому завантажуються після того, як з треку відомий `albumId` (`useAlbumTracks`).
5. **Domain-specific feature:** програвач 30-секундних превʼю (`features/player`).
6. **Accessibility:** нативний `<dialog>` (фокус, Escape), `aria-pressed`, `aria-label`, `role="alert"`.




## Обмеження

- JSONP не повертає HTTP-статусів, тому збої мережі й ліміти API відображаються як загальна помилка з кнопкою повтору;
- текстовий пошук не поєднується з жанром на сервері: жанр у цьому випадку фільтрує вже отриманий список;
- iTunes не віддає зображень виконавців, тому для них показується текстова інформація.


