import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Every test uses the fake menu of `src/api/products/__mocks__`, not Supabase.
vi.mock('./api/products/products');

afterEach(() => {
  cleanup();
  localStorage.clear();
});
