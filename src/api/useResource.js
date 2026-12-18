import { useEffect, useState } from 'react';

export function useResource(load, key) {
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    async function run() {
      try {
        const data = await load(key, controller.signal);
        if (!controller.signal.aborted) setResponse({ key, attempt, data });
      } catch {
        if (!controller.signal.aborted) setResponse({ key, attempt, error: true });
      }
    }
    run();
    return () => controller.abort();
  }, [load, key, attempt]);
  const current = response?.key === key && response?.attempt === attempt ? response : null;
  return { data: current?.data, error: current?.error, loading: current === null, retry: () => setAttempt(value => value + 1) };
}
