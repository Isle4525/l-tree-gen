import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { MemoryRouter } from 'react-router-dom';
import Header from '../components/layout/Header';
import { AppProvider } from '../context/AppProvider';
import userEvent from '@testing-library/user-event';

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

describe('theme keyboard control', () => {
  it('toggles the theme with Enter and Space on the focused button', async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole('button', { name: 'Toggle color theme' });
    const initialValue = toggle.getAttribute('aria-pressed');

    for (let index = 0; index < 6; index += 1) {
      await user.tab();
    }

    expect(toggle).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(toggle.getAttribute('aria-pressed')).not.toBe(initialValue);
    await user.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-pressed', initialValue);
  });
});