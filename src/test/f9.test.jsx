import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { PresetCard } from '../components/list/PresetCard';

const preset = {
  id: 'f9-preset',
  name: 'Pine Tree',
  biome: 'Taiga',
  angle: 25,
  iterations: 5,
  length: 6,
  likes: 3,
  trunkColor: '#5c4033',
  leafColor: '#2d6a4f',
};

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('PresetCard memoization', () => {
  it('does not commit another render when props stay the same', () => {
    expect(PresetCard.$$typeof).toBe(Symbol.for('react.memo'));
    const renderPresetCard = vi.spyOn(PresetCard, 'type');
    const onOpen = vi.fn();
    const onToggleFavorite = vi.fn();
    const props = {
      preset,
      onOpen,
      onToggleFavorite,
      isFavorite: false,
    };
    const { rerender } = render(<PresetCard {...props} />);
    expect(renderPresetCard).toHaveBeenCalledTimes(1);

    rerender(<PresetCard {...props} />);
    expect(renderPresetCard).toHaveBeenCalledTimes(1);
  });

  it('renders again when props change', () => {
    const renderPresetCard = vi.spyOn(PresetCard, 'type');
    const props = {
      preset,
      onOpen: vi.fn(),
      onToggleFavorite: vi.fn(),
      isFavorite: false,
    };
    const { rerender } = render(<PresetCard {...props} />);
    expect(renderPresetCard).toHaveBeenCalledTimes(1);

    rerender(
      <PresetCard
        {...props}
        preset={{ ...preset, name: 'Updated Pine Tree' }}
        isFavorite
      />,
    );

    expect(renderPresetCard).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('heading', { name: 'Updated Pine Tree' }))
      .toBeInTheDocument();
    expect(document.querySelector('.preset-card__favorite'))
      .toHaveAttribute('aria-pressed', 'true');
  });
});
