import { vi } from 'vitest';

// Mock SvelteKit runtime modules
vi.mock('$app/environment', () => ({
  browser: false,
  building: false,
  version: 'any'
}));

vi.mock('$app/stores', () => ({
  getStores: () => {},
  page: { subscribe: () => {} },
  navigating: { subscribe: () => {} },
  updated: { subscribe: () => {} }
}));

vi.mock('$app/navigation', () => ({
  afterNavigate: () => {},
  beforeNavigate: () => {},
  goto: () => Promise.resolve(),
  invalidate: () => Promise.resolve(),
  invalidateAll: () => Promise.resolve(),
  preloadCode: () => Promise.resolve(),
  preloadData: () => Promise.resolve()
}));