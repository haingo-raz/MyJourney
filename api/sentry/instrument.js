import * as Sentry from '@sentry/node'

Sentry.init({
    dsn: 'https://7a8ccbbb2b2f824c0f124ab502a7d54a@o1250639.ingest.us.sentry.io/4512561416634368',
    environment: process.env.NODE_ENV ?? 'development',
    tracesSampleRate: 1.0,
})
