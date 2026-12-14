import { useEffect, useState } from 'react';

export function useAsync(fn, deps = []) {
  const key = JSON.stringify(deps);
  const [state, setState] = useState({ key: null, loading: true, error: null, data: null });
  useEffect(() => {
    const controller = new AbortController();
    let request;
    try { request = Promise.resolve(fn(controller.signal)); }
    catch (error) { request = Promise.reject(error); }
    request.then(
      (data) => {
        if (!controller.signal.aborted) setState({ key, loading: false, error: null, data });
      },
      (error) => {
        if (!controller.signal.aborted) setState({ key, loading: false, error, data: null });
      },
    );
    return () => controller.abort();
    // fn is expected to be stable for the lifetime of deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, ...deps]);
  return state.key === key ? state : { loading: true, error: null, data: null };
}
