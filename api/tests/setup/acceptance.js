import nock from 'nock';
import { afterAll, beforeAll } from 'vitest';

import { flushSpans, isOpenTelemetryEnabled, otlpExporterHost } from './open-telemetry.js';

// Runs after ./integration.js, whose `beforeAll` disables network connections.
if (isOpenTelemetryEnabled) {
  beforeAll(() => {
    nock.enableNetConnect(otlpExporterHost);
  });

  // With `isolate: false` this runs after every test file: spans are flushed file by file.
  afterAll(flushSpans);
}
