import { afterEach, describe, expect, it } from 'vitest';
import userEvent from '@testing-library/user-event';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import { AppProvider } from '../context/AppProvider';

const START_ROUTES = [
  '/',
  '/presets',
  '/saved',
  '/create',
  '/tree/test-seed',
];

function RouteContent({ title }) {
  return <h1>{title}</h1>;
}

function renderApplication(initialPath) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<RouteContent title="Home route" />} />
            <Route path="presets" element={<RouteContent title="Presets route" />} />
            <Route path="saved" element={<RouteContent title="Saved route" />} />
            <Route path="create" element={<RouteContent title="Create route" />} />
            <Route path="tree/:id" element={<RouteContent title="Editor route" />} />
          </Route>
        </Routes>
      </AppProvider>
    </MemoryRouter>,
  );
}

afterEach(() => cleanup());

describe('A1 site navigation', () => {
  it.each(START_ROUTES)('offers navigation from %s', (initialPath) => {
    renderApplication(initialPath);

    const navigation = within(
      screen.getByRole('navigation', { name: 'Main navigation' }),
    );

    expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(navigation.getByRole('link', { name: 'Presets' })).toHaveAttribute(
      'href',
      '/presets',
    );
    expect(navigation.getByRole('link', { name: 'Saved' })).toHaveAttribute(
      'href',
      '/saved',
    );
    expect(navigation.getByRole('link', { name: 'Create' })).toHaveAttribute(
      'href',
      '/create',
    );

    fireEvent.click(navigation.getByRole('link', { name: 'Presets' }));
    expect(screen.getByRole('heading', { name: 'Presets route' })).toBeInTheDocument();
    expect(navigation.getByRole('link', { name: 'Presets' }))
      .toHaveAttribute('aria-current', 'page');
    expect(navigation.getByRole('link', { name: 'Presets' }))
      .toHaveClass('is-active');

    fireEvent.click(navigation.getByRole('link', { name: 'Saved' }));
    expect(screen.getByRole('heading', { name: 'Saved route' })).toBeInTheDocument();

    fireEvent.click(navigation.getByRole('link', { name: 'Create' }));
    expect(screen.getByRole('heading', { name: 'Create route' })).toBeInTheDocument();

    fireEvent.click(navigation.getByRole('link', { name: 'Home' }));
    expect(screen.getByRole('heading', { name: 'Home route' })).toBeInTheDocument();
    expect(navigation.getByRole('link', { name: 'Home' }))
      .toHaveAttribute('aria-current', 'page');
  });

  it('navigates with the keyboard through the active NavLink', async () => {
    const user = userEvent.setup();
    renderApplication('/');

    for (let index = 0; index < 4; index += 1) {
      await user.tab();
    }

    const presetsLink = screen.getByRole('link', { name: 'Presets' });
    expect(presetsLink).toHaveFocus();
    await user.keyboard('{Enter}');

    expect(screen.getByRole('heading', { name: 'Presets route' })).toBeInTheDocument();
    expect(presetsLink).toHaveAttribute('aria-current', 'page');
  });
  it('provides a skip link to the focusable main content', () => {
    renderApplication('/');

    expect(screen.getByRole('link', { name: 'Перейти к содержимому' }))
      .toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main'))
      .toHaveAttribute('id', 'main-content');
    expect(screen.getByRole('main'))
      .toHaveAttribute('tabindex', '-1');
  });
});
