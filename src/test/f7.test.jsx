import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { PresetsPage } from '../pages/PresetsPage';
import { fetchPresets } from '../api/presetsApi';

vi.mock('../api/presetsApi', () => ({
  fetchPresets: vi.fn(),
}));

const PRESETS = [
  {
    id: 'f7-pine',
    name: 'Pine Grove',
    biome: 'Taiga',
    axiom: 'F',
    rules: { F: 'FF' },
    angle: 30,
    iterations: 4,
    length: 7,
    likes: 12,
    trunkColor: '#5c4033',
    leafColor: '#2d6a4f',
    createdAt: '2026-12-10',
  },
];

function renderPresetsPage() {
  const contextValue = {
    toggleSaved: vi.fn(),
    isSaved: () => false,
  };

  return render(
    <MemoryRouter>
      <AppContext.Provider value={contextValue}>
        <PresetsPage />
      </AppContext.Provider>
    </MemoryRouter>,
  );
}

afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});

describe('PresetsPage F7 API states', () => {
  it('shows Loading while the presets request is pending', () => {
    fetchPresets.mockReturnValue(new Promise(() => {}));

    renderPresetsPage();

    expect(screen.getByRole('status')).toHaveTextContent('Loading presets');
    expect(fetchPresets).toHaveBeenCalledTimes(1);
    expect(fetchPresets.mock.calls[0][0]).toBeInstanceOf(AbortSignal);
  });

  it('displays presets after the API request succeeds', async () => {
    fetchPresets.mockResolvedValue(PRESETS);

    renderPresetsPage();

    expect(await screen.findByText('Pine Grove')).toBeInTheDocument();
    expect(
      screen.getByText('Taiga', { selector: '.preset-card__biome' }),
    ).toBeInTheDocument();
    expect(screen.queryByText('Loading presets')).not.toBeInTheDocument();
  });

  it('shows the API error when the request fails', async () => {
    fetchPresets.mockRejectedValue(new Error('Network error'));

    renderPresetsPage();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load presets.',
    );
    expect(screen.queryByText('Loading presets')).not.toBeInTheDocument();
  });

  it('shows the empty state when the API returns no presets', async () => {
    fetchPresets.mockResolvedValue([]);

    renderPresetsPage();

    expect(
      await screen.findByText('No presets match your search and filters.'),
    ).toBeInTheDocument();
    expect(screen.queryByText('Loading presets')).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
