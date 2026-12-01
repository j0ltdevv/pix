import Hapi from '@hapi/hapi';
import { context, SpanKind, trace } from '@opentelemetry/api';

import { initializeOpenTelemetry } from '../../src/shared/infrastructure/open-telemetry/initialize-open-telemetry.js';

// Opt-in tracing of the acceptance suite (`OTEL_TESTS=true`): every `server.inject()` becomes
// a SERVER span exported to the OTLP endpoint.
//
// This is a plain module, not a setup file, so that it is evaluated once per worker: a setup
// file is re-executed before every test file, which would re-initialize the SDK and wrap
// `inject` once more each time.
export const isOpenTelemetryEnabled = process.env.OTEL_TESTS === 'true';

export const otlpExporterHost = new URL(process.env.OTEL_EXPORTER_OTLP_ENDPOINT ?? 'http://localhost:4318').host;

export async function flushSpans() {
  await trace.getTracerProvider().getDelegate().forceFlush();
}

if (isOpenTelemetryEnabled) {
  initializeOpenTelemetry('pix-api-test', { forceDataExport: true });

  const tracer = trace.getTracer('pix-api-test');

  const serverPrototype = Object.getPrototypeOf(Hapi.server());
  const originalInject = serverPrototype.inject;

  serverPrototype.inject = async function (options) {
    const { method = 'GET', url } = typeof options === 'string' ? { url: options } : options;
    const span = tracer.startSpan(`${method.toUpperCase()} ${url}`, { kind: SpanKind.SERVER });
    try {
      const response = await context.with(trace.setSpan(context.active(), span), () =>
        originalInject.call(this, options),
      );
      span.setAttribute('http.response.status_code', response.statusCode);
      return response;
    } finally {
      span.end();
    }
  };
}
