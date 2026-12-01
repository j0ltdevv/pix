import { afterAll, afterEach, beforeAll, beforeEach, describe, it } from 'vitest';

// Vitest runs with `globals: false`: we inject only the globals the suite actually relies
// on, so that `expect` always resolves to the chai import present in the test file and can
// never silently fall back to Vitest's own `expect`.
//
// `context` is Mocha's alias for `describe`, kept because rewriting its 5299 call sites would
// bury the change that matters under an unreviewable diff.
//
// Keep in sync with ./vitest-globals.d.ts.
Object.assign(globalThis, {
  describe,
  context: describe,
  it,
  beforeEach,
  afterEach,
  beforeAll,
  afterAll,
});
