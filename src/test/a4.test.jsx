import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { ParameterSlider } from '../components/tree/ParameterSlider';
import { SearchInput } from '../components/common/SearchInput';
import Header from '../components/layout/Header';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppProvider';
import { ExportModal } from '../components/modal/ExportModal';

afterEach(() => cleanup());

describe('A4 keyboard focus', () => {
  it('provides visible focus treatment while tabbing through navigation', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppProvider>
          <Header />
        </AppProvider>
      </MemoryRouter>,
    );

    const brandLink = screen.getByRole('link', { name: 'Sylva home' });
    await user.tab();
    expect(brandLink).toHaveFocus();
    expect(brandLink.className).toContain('focus-visible:outline-2');

    const homeLink = screen.getByRole('link', { name: 'Home' });
    await user.tab();
    expect(homeLink).toHaveFocus();
    expect(homeLink.className).toContain('focus-visible:outline-2');
  });

  it('activates the theme button with native Enter and Space keys', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AppProvider>
          <Header />
        </AppProvider>
      </MemoryRouter>,
    );

    const themeButton = screen.getByRole('button', { name: 'Toggle color theme' });
    const initialState = themeButton.getAttribute('aria-pressed');
    for (let index = 0; index < 6; index += 1) {
      await user.tab();
    }

    expect(themeButton).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(themeButton.getAttribute('aria-pressed')).not.toBe(initialState);
    await user.keyboard(' ');
    expect(themeButton).toHaveAttribute('aria-pressed', initialState);
  });

  it('keeps search input keyboard-focusable with its visible focus treatment', async () => {
    const user = userEvent.setup();
    render(<SearchInput value="" onChange={vi.fn()} />);

    const input = screen.getByRole('searchbox');
    await user.tab();

    expect(input).toHaveFocus();
    expect(input.parentElement).toHaveClass('focus-within:border-[var(--accent)]');
    expect(input.parentElement).toHaveClass('focus-within:shadow-[0_0_0_3px_var(--accent-bg)]');
  });
});

describe('A4 ParameterSlider accessible values', () => {
  it.each([
    { label: 'Angle', value: 25, unit: '°', expected: '25 градусов' },
    { label: 'Iterations', value: 10, unit: '', expected: '10 итераций' },
    { label: 'Length', value: 5, unit: 'px', expected: '5 пикселей' },
  ])('announces $expected', ({ label, value, unit, expected }) => {
    render(
      <ParameterSlider
        label={label}
        value={value}
        min={1}
        max={100}
        unit={unit}
        onChange={vi.fn()}
      />,
    );

    expect(screen.getByRole('slider', { name: label })).toHaveAttribute(
      'aria-valuetext',
      expected,
    );
  });
});

describe('existing export modal dismissal', () => {
  it('renders while open and calls onClose from its close control', async () => {
    const onClose = vi.fn();
    render(<ExportModal isOpen onClose={onClose} config={{}} pixelArt={false} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('dialog').querySelector('button'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose on Escape', () => {
    const onClose = vi.fn();
    render(<ExportModal isOpen onClose={onClose} config={{}} pixelArt={false} />);

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
