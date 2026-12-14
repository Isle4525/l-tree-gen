import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import { CreatePage } from '../pages/CreatePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { createPreset } from '../api/presetsApi';

vi.mock('../api/presetsApi', () => ({
  createPreset: vi.fn(),
}));

function EditorDestination() {
  const { id } = useParams();
  return <p>Editor preset {id}</p>;
}

function renderCreatePage() {
  return render(
    <MemoryRouter initialEntries={['/create']}>
      <Routes>
        <Route path="/create" element={<CreatePage />} />
        <Route path="/tree/:id" element={<EditorDestination />} />
        <Route path="/presets" element={<p>Preset catalog</p>} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('CreatePage', () => {
  it('validates values and does not submit an invalid preset', () => {
    renderCreatePage();

    fireEvent.change(screen.getByLabelText('Length / strength'), {
      target: { value: '15' },
    });

    expect(screen.getByText('Length must be a whole number from 2 to 14.'))
      .toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Create preset' })).toBeDisabled();
    expect(createPreset).not.toHaveBeenCalled();
  });


  it('enables submit only after the required form fields are valid', () => {
    renderCreatePage();
    const submitButton = screen.getByRole('button', { name: 'Create preset' });

    expect(submitButton).toBeDisabled();
    fireEvent.change(screen.getByLabelText('Preset name'), {
      target: { value: 'Silver birch' },
    });
    fireEvent.change(screen.getByLabelText('Biome'), {
      target: { value: 'Taiga' },
    });

    expect(submitButton).toBeEnabled();
  });

  it('posts the preset, shows success, and navigates to its editor', async () => {
    vi.useFakeTimers();
    createPreset.mockResolvedValue({ id: 'tree-12' });
    renderCreatePage();

    fireEvent.change(screen.getByLabelText('Preset name'), {
      target: { value: 'Silver birch' },
    });
    fireEvent.change(screen.getByLabelText('Biome'), {
      target: { value: 'Temperate' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create preset' }));

    await act(async () => {
      await Promise.resolve();
    });

    expect(screen.getByRole('status')).toHaveTextContent('Preset created successfully');
    expect(createPreset).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Silver birch',
        biome: 'Temperate',
        axiom: 'X',
        length: 6,
        angle: 25,
        iterations: 5,
        likes: 0,
      }),
    );

    await act(async () => {
      vi.advanceTimersByTime(1200);
    });
    expect(screen.getByText('Editor preset tree-12')).toBeInTheDocument();
  });

  it('shows a server error when preset creation fails', async () => {
    createPreset.mockRejectedValue(new Error('Preset API request failed (500)'));
    renderCreatePage();

    fireEvent.change(screen.getByLabelText('Preset name'), {
      target: { value: 'Silver birch' },
    });
    fireEvent.change(screen.getByLabelText('Biome'), {
      target: { value: 'Temperate' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Create preset' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Preset API request failed (500)',
    );
  });
});

describe('NotFoundPage', () => {
  it('shows the 404 heading and links back to the home route', () => {
    render(
      <MemoryRouter initialEntries={['/missing']}>
        <Routes>
          <Route path="/missing" element={<NotFoundPage />} />
          <Route path="/" element={<p>Home page</p>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: '404 — Page Not Found' }))
      .toBeInTheDocument();
    fireEvent.click(screen.getByRole('link', { name: 'Return to home' }));
    expect(screen.getByText('Home page')).toBeInTheDocument();
  });
});
