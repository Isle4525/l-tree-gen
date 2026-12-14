import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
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

function EditorRoute() {
  const { id } = useParams();
  return <h1>Editor preset {id}</h1>;
}

function renderCard() {
  return render(
    <MemoryRouter initialEntries={['/presets']}>
      <Routes>
        <Route
          path="/presets"
          element={<PresetCard preset={preset} onToggleFavorite={() => {}} />}
        />
        <Route path="/tree/:id" element={<EditorRoute />} />
      </Routes>
    </MemoryRouter>,
  );
}

afterEach(() => cleanup());

describe('PresetCard behavior', () => {
  it('displays preset details and tree colors', () => {
    renderCard();

    expect(screen.getByRole('heading', { name: 'Pine Tree' })).toBeInTheDocument();
    expect(screen.getByText('Taiga')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('25°')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('#5c4033')).toBeInTheDocument();
    expect(screen.getByText('#2d6a4f')).toBeInTheDocument();
  });

  it('links to and opens the editor route for its preset id', async () => {
    const user = userEvent.setup();
    renderCard();

    const openLink = screen.getByRole('link', { name: 'Open preset Pine Tree' });
    expect(openLink).toHaveAttribute('href', '/tree/f9-preset');

    await user.click(openLink);
    expect(screen.getByRole('heading', { name: 'Editor preset f9-preset' }))
      .toBeInTheDocument();
  });
});