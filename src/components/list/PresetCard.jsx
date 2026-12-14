import React from 'react'
import { Link } from 'react-router-dom'

export const PresetCard = React.memo(function PresetCard({
  preset,
  onToggleFavorite,
  isFavorite = false,
}) {
  if (!preset) return null

  const {
    id,
    name,
    biome,
    angle,
    iterations,
    length,
    likes,
    trunkColor,
    leafColor,
  } = preset

  const displayName = name || 'Без названия'

  return (
    <article className="preset-card flex min-w-0 flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-[22px] text-left text-[var(--text)] shadow-[var(--shadow)] transition-[border-color,box-shadow,transform] hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-[var(--shadow)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 max-[480px]:gap-4 max-[480px]:rounded-[13px] max-[480px]:p-[18px]" aria-labelledby={`preset-title-${id}`}>
      <div className="preset-card__heading flex items-start justify-between gap-4">
        <div className="preset-card__title-group flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="preset-card__title m-0 break-words text-xl leading-[1.25] font-[650] text-[var(--text-h)] max-[480px]:text-lg" id={`preset-title-${id}`}>
            {displayName}
          </h2>
          <span className="preset-card__biome rounded-full border border-[var(--border)] px-[9px] py-1 text-xs leading-[1.4] text-[var(--text)]">
            {biome || 'Без биома'}
          </span>
        </div>

        <button
          className={`preset-card__favorite grid size-10 shrink-0 place-items-center rounded-full border p-0 transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-border)] [&>svg]:size-[18px] [&>svg]:stroke-current [&>svg]:stroke-[1.8] [&>svg]:stroke-linecap-round [&>svg]:stroke-linejoin-round ${
            isFavorite
              ? 'is-favorite border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)] [&>svg]:fill-current'
              : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text)] [&>svg]:fill-none'
          }`}
          type="button"
          aria-label={
            isFavorite
              ? 'Убрать из избранного'
              : 'Добавить в избранное'
          }
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite?.(id)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </button>
      </div>

      <dl className="preset-card__stats m-0 grid grid-cols-4 gap-3 border-y border-[var(--border)] py-4 max-[480px]:grid-cols-2 max-[480px]:gap-y-3" aria-label="Параметры пресета">
        <div className="preset-card__stat flex min-w-0 flex-col gap-1">
          <dt className="text-xs text-[var(--text)]">Итерации</dt>
          <dd className="m-0 flex items-center gap-1.5 text-[15px] font-semibold text-[var(--text-h)]">{iterations ?? '—'}</dd>
        </div>
        <div className="preset-card__stat flex min-w-0 flex-col gap-1">
          <dt className="text-xs text-[var(--text)]">Угол</dt>
          <dd className="m-0 flex items-center gap-1.5 text-[15px] font-semibold text-[var(--text-h)]">{angle != null ? `${angle}°` : '—'}</dd>
        </div>
        <div className="preset-card__stat flex min-w-0 flex-col gap-1">
          <dt className="text-xs text-[var(--text)]">Длина</dt>
          <dd className="m-0 flex items-center gap-1.5 text-[15px] font-semibold text-[var(--text-h)]">{length ?? '—'}</dd>
        </div>
        <div className="preset-card__stat preset-card__likes flex min-w-0 flex-col gap-1 [&>dd]:text-[var(--accent)] [&>dd>svg]:size-[15px] [&>dd>svg]:fill-current [&>dd>svg]:stroke-current [&>dd>svg]:stroke-[1.8] [&>dd>svg]:stroke-linecap-round [&>dd>svg]:stroke-linejoin-round">
          <dt className="text-xs text-[var(--text)]">Лайки</dt>
          <dd className="m-0 flex items-center gap-1.5 text-[15px] font-semibold text-[var(--text-h)]">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            {likes ?? 0}
          </dd>
        </div>
      </dl>

      <div className="preset-card__colors flex flex-wrap gap-x-[22px] gap-y-3" role="group" aria-label="Цвета дерева">
        <span className="preset-card__color inline-flex items-center gap-[7px] text-[13px] text-[var(--text)]">
          <span
            className="preset-card__swatch size-4 shrink-0 rounded-full border border-[var(--border)]"
            style={{ backgroundColor: trunkColor || '#5c4033' }}
            aria-hidden="true"
          />
          Ствол
          <span className="preset-card__color-value font-mono text-[11px] text-[var(--text-h)]">
            {trunkColor || '—'}
          </span>
        </span>

        <span className="preset-card__color inline-flex items-center gap-[7px] text-[13px] text-[var(--text)]">
          <span
            className="preset-card__swatch size-4 shrink-0 rounded-full border border-[var(--border)]"
            style={{ backgroundColor: leafColor || '#2d6a4f' }}
            aria-hidden="true"
          />
          Листья
          <span className="preset-card__color-value font-mono text-[11px] text-[var(--text-h)]">
            {leafColor || '—'}
          </span>
        </span>
      </div>

      <Link
        className="preset-card__open inline-flex min-h-[42px] w-full items-center justify-center rounded-[9px] border border-[var(--accent)] bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white no-underline transition-[filter,box-shadow] hover:brightness-95 hover:shadow-[var(--shadow)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-border)] motion-reduce:transition-none"
        to={`/tree/${id}`}
        aria-label={'Open preset ' + displayName}
      >
        Open preset
      </Link>
    </article>
  )
})
