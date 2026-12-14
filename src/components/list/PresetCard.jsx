import React from 'react'
import './PresetCard.css'

export const PresetCard = React.memo(function PresetCard({
  preset,
  onOpen,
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
    <article className="preset-card" aria-labelledby={`preset-title-${id}`}>
      <div className="preset-card__heading">
        <div className="preset-card__title-group">
          <h2 className="preset-card__title" id={`preset-title-${id}`}>
            {displayName}
          </h2>
          <span className="preset-card__biome">
            {biome || 'Без биома'}
          </span>
        </div>

        <button
          className={`preset-card__favorite${isFavorite ? ' is-favorite' : ''}`}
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

      <dl className="preset-card__stats" aria-label="Параметры пресета">
        <div className="preset-card__stat">
          <dt>Итерации</dt>
          <dd>{iterations ?? '—'}</dd>
        </div>
        <div className="preset-card__stat">
          <dt>Угол</dt>
          <dd>{angle != null ? `${angle}°` : '—'}</dd>
        </div>
        <div className="preset-card__stat">
          <dt>Длина</dt>
          <dd>{length ?? '—'}</dd>
        </div>
        <div className="preset-card__stat preset-card__likes">
          <dt>Лайки</dt>
          <dd>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
            </svg>
            {likes ?? 0}
          </dd>
        </div>
      </dl>

      <div className="preset-card__colors" role="group" aria-label="Цвета дерева">
        <span className="preset-card__color">
          <span
            className="preset-card__swatch"
            style={{ backgroundColor: trunkColor || '#5c4033' }}
            aria-hidden="true"
          />
          Ствол
          <span className="preset-card__color-value">
            {trunkColor || '—'}
          </span>
        </span>

        <span className="preset-card__color">
          <span
            className="preset-card__swatch"
            style={{ backgroundColor: leafColor || '#2d6a4f' }}
            aria-hidden="true"
          />
          Листья
          <span className="preset-card__color-value">
            {leafColor || '—'}
          </span>
        </span>
      </div>

      <button
        className="preset-card__open"
        type="button"
        aria-label={`Открыть пресет «${displayName}»`}
        onClick={() => onOpen?.(preset)}
      >
        Открыть пресет
      </button>
    </article>
  )
})
