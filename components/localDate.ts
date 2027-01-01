import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** Today as YYYY-MM-DD in the visitor's own time zone. */
export function localToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Empty while server rendering, so prerendered HTML never holds a stale date. */
export function useLocalToday(): string {
  return useSyncExternalStore(subscribe, localToday, () => '');
}
