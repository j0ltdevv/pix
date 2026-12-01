import nock from 'nock';

import { jobControllers } from '../../jobs.js';
import { learningContentCache } from '../../src/shared/infrastructure/caches/learning-content-redis-cache.js';
import { JobClient } from '../../src/shared/infrastructure/jobs/JobClient.js';
import { databaseBuilder } from '../tooling/databases.js';

let bootstrap;

/**
 * Suite-wide bootstrap, run once per worker.
 *
 * Setup files are re-executed before *every* test file, even with `isolate: false`; only the
 * modules they import are cached. Keeping the memo in this imported module, rather than in
 * the setup file, is what makes it survive from one test file to the next.
 */
export function bootstrapInfrastructureOnce() {
  bootstrap ??= (async () => {
    // Always start tests with a clean database
    await databaseBuilder.emptyDatabase();

    nock.disableNetConnect();
    nock.enableNetConnect('localhost:9090'); // Unmock S3 storage

    await JobClient.instance.initialize({ worker: true, isTestOnly: true, jobControllers });

    await learningContentCache.connect();
  })();
  return bootstrap;
}
