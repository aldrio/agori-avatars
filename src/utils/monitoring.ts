import * as Sentry from "@sentry/react";

if (import.meta.env.PROD && import.meta.env.SSR === false) {
  Sentry.init({
    dsn: "https://c47363f039f078c9bf34dd36b7bb775e@o555244.ingest.us.sentry.io/4507589906661376",
    integrations: [],
    replaysSessionSampleRate: 0.0,
    replaysOnErrorSampleRate: 1.0,
  });
}
