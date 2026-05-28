import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './app';
import { APP_TITLE_FALLBACK } from './api/app-title';

function mockFetchAppTitle({
  ok,
  title,
}: {
  ok: boolean;
  title?: string;
}) {
  return vi.spyOn(global, 'fetch').mockImplementation((input) => {
    const url = input.toString();

    if (url.includes('/api/app-title')) {
      return Promise.resolve({
        ok,
        json: () => Promise.resolve({ title }),
      } as Response);
    }

    if (url.includes('/api/products')) {
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as Response);
    }

    return Promise.reject(new Error(`Unexpected request: ${url}`));
  });
}

describe('App', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    document.title = '';
  });

  it('uses the backend-provided app title in the navbar and document title', async () => {
    const fetchMock = mockFetchAppTitle({
      ok: true,
      title: 'Backend Shop',
    });

    render(<App />);

    expect(screen.getByTestId('navbar-title').textContent).toBe(
      APP_TITLE_FALLBACK
    );

    await waitFor(() => {
      expect(screen.getByTestId('navbar-title').textContent).toBe(
        'Backend Shop'
      );
      expect(document.title).toBe('Backend Shop');
    });

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/api/app-title')
    );
  });

  it('keeps the fallback app title when the title request fails', async () => {
    const fetchMock = mockFetchAppTitle({ ok: false });

    render(<App />);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/api/app-title')
      );
    });

    expect(screen.getByTestId('navbar-title').textContent).toBe(
      APP_TITLE_FALLBACK
    );
    expect(document.title).toBe(APP_TITLE_FALLBACK);
  });
});
