# Sylva — план презентации

## Слайд 1. Процедурные деревья для 2D

Каталог L-системных деревьев, генерация сидами, настройка параметров и экспорт прозрачных PNG спрайтов.

## Слайд 2. Пользовательский поток

Главная → каталог или создание пресета → редактор → PNG экспорт. Сохранённые пресеты доступны через «Мой пак».

## Слайд 3. Компоненты и маршруты

```mermaid
flowchart LR
  Home --> Editor
  Catalog --> Editor
  Create --> Catalog
  Saved --> Editor
  subgraph UI
    Pages --> Context
    Pages --> Hooks
  end
  Editor --> TreeCanvas --> Turtle --> Renderer
  Catalog --> API[json-server]
  Create --> API
```

Маршруты: `/`, `/presets`, `/tree/:id`, `/saved`, `/create`, `* → 404`.

## Слайд 4. Модель и слои

`id` идентифицирует запись, `seed` детерминирует генерацию. `expandLSystem` разворачивает правила, `domain/turtle` возвращает координаты сегментов без DOM, `infra/canvasRenderer` рисует геометрию.

## Слайд 5. Состояние и паттерны

`useState` хранит локальные значения страниц; Context — тему, избранное и визуальные настройки. `Inspector.Section` демонстрирует compound component, `useAsync` отвечает за состояния API и abort.

## Слайд 6. Производительность и качество

`useMemo` для L-строки, `React.memo` для карточки, lazy загрузка редактора и debounce поиска. Завершить презентацию фактическими результатами `npm test`, `npm run build` и `npm run lint`.
