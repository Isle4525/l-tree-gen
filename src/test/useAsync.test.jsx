import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { useAsync } from '../hooks/useAsync';

function Probe({ loader }) {
  const { loading, error, data } = useAsync(loader, [loader]);
  if (loading) return <p role="status">Loading</p>;
  if (error) return <p role="alert">Failed</p>;
  return <p>{data}</p>;
}

afterEach(cleanup);

describe('useAsync', () => {
  it('loads data and passes an abort signal to the request', async () => {
    let receivedSignal;
    const loader = (signal) => {
      receivedSignal = signal;
      return Promise.resolve('ready');
    };
    render(<Probe loader={loader} />);
    expect(await screen.findByText('ready')).toBeInTheDocument();
    expect(receivedSignal).toBeInstanceOf(AbortSignal);
  });
});
