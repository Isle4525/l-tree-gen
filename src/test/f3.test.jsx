import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { PresetsPage } from '../pages/PresetsPage';
import { useDebounce } from '../hooks/useDebounce';
import { fetchPresets } from '../api/presetsApi';

vi.mock('../api/presetsApi', () => ({
  fetchPresets: vi.fn(),
}));

const TEST_PRESETS = [
  {
    id: '1',
    name: 'Oak Tree',
    biome: 'Oak',
    axiom: 'F+F',
    createdAt: '2026-12-10',
    likes: 4,
  },
  {
    id: '2',
    name: 'Birch Tree',
    biome: 'Birch',
    axiom: 'X',
    createdAt: '2026-12-09',
    likes: 2,
  },
];

function renderCatalog() {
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

function DebouncedValue({ value }) {
  const debouncedValue = useDebounce(value, 300);
  return <output>{debouncedValue}</output>;
}

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('F3 catalog loading and debounce', () => {
  it('clears the previous timer when the value changes and when unmounted', () => {
    vi.useFakeTimers();
    const { rerender, unmount } = render(<DebouncedValue value="first" />);

    rerender(<DebouncedValue value="second" />);
    rerender(<DebouncedValue value="third" />);

    act(() => vi.advanceTimersByTime(299));
    expect(screen.getByText('first')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText('third')).toBeInTheDocument();

    rerender(<DebouncedValue value="fourth" />);
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('loads presets automatically and shows the loading state until they arrive', async () => {
    let resolveRequest;
    fetchPresets.mockReturnValue(
      new Promise((resolve) => {
        resolveRequest = resolve;
      }),
    );

    renderCatalog();

    expect(screen.getByRole('status')).toHaveTextContent('Loading presets');
    expect(fetchPresets).toHaveBeenCalledTimes(1);
    expect(fetchPresets.mock.calls[0][0]).toBeInstanceOf(AbortSignal);

    await act(async () => {
      resolveRequest(TEST_PRESETS);
    });

    expect(await screen.findByText('Oak Tree')).toBeInTheDocument();
    expect(screen.queryByText('Loading presets')).not.toBeInTheDocument();
  });

  it('shows an error and ends loading when the preset request fails', async () => {
    fetchPresets.mockRejectedValue(new Error('Network error'));

    renderCatalog();

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load presets.',
    );
    expect(screen.queryByText('Loading presets')).not.toBeInTheDocument();
    expect(screen.queryByText('No presets match your search and filters.'))
      .not.toBeInTheDocument();
  });

  it('aborts the pending preset request when the catalog unmounts', () => {
    fetchPresets.mockReturnValue(new Promise(() => {}));

    const { unmount } = renderCatalog();
    const requestSignal = fetchPresets.mock.calls[0][0];

    expect(requestSignal.aborted).toBe(false);
    unmount();
    expect(requestSignal.aborted).toBe(true);
  });

  it('filters by the debounced search value', async () => {
    vi.useFakeTimers();
    fetchPresets.mockResolvedValue(TEST_PRESETS);

    renderCatalog();
    await act(async () => {
      await Promise.resolve();
    });

    const searchInput = screen.getByRole('searchbox');
    expect(screen.getByText('Oak Tree')).toBeInTheDocument();
    expect(screen.getByText('Birch Tree')).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'oak' } });
    expect(screen.getByText('Birch Tree')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(249));
    expect(screen.getByText('Birch Tree')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText('Oak Tree')).toBeInTheDocument();
    expect(screen.queryByText('Birch Tree')).not.toBeInTheDocument();
  });
});
