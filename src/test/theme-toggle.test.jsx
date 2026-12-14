import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import Header from '../components/layout/Header';
import { AppProvider } from '../context/AppProvider';

function renderHeader() {
  return render(
    <MemoryRouter>
      <AppProvider>
        <Header />
      </AppProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  document.documentElement.classList.remove('dark');
});

describe('theme toggle', () => {
  it('toggles the existing theme state and restores it after remount', async () => {
    const firstRender = renderHeader();
    const toggle = screen.getByRole('button', { name: 'Toggle color theme' });

    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => {
      expect(document.documentElement).toHaveClass('dark');
    });

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await waitFor(() => {
      expect(window.localStorage.getItem('seedbranch_theme')).toBe('"light"');
      expect(document.documentElement).not.toHaveClass('dark');
    });

    firstRender.unmount();
    renderHeader();

    expect(screen.getByRole('button', { name: 'Toggle color theme' }))
      .toHaveAttribute('aria-pressed', 'false');
    await waitFor(() => {
      expect(document.documentElement).not.toHaveClass('dark');
    });
  });
});
