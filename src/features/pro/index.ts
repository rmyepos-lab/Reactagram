import { createStore, useStore } from '../../lib/createStore';

/**
 * Pro removes every ad. Pro keys are dropped for now (Lemon Squeezy is closing and no
 * other payment provider is chosen), so nothing can switch Pro on yet.
 */
type ProState = { key: string | null; active: boolean; validatedAt: string | null };

const store = createStore<ProState>(
  { key: null, active: false, validatedAt: null },
  'hookd.pro.v1',
);

export const useIsPro = () => useStore(store, s => s.active);
