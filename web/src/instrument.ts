import React from 'react';
import * as Sentry from '@sentry/react';
import {
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';

Sentry.init({
  dsn: 'https://7a8ccbbb2b2f824c0f124ab502a7d54a@o1250639.ingest.us.sentry.io/4512561416634368',
  tunnel: `${process.env.REACT_APP_API_URL ?? ''}/monitoring`,
  environment: process.env.NODE_ENV,
  integrations: [
    Sentry.reactRouterV6BrowserTracingIntegration({
      useEffect: React.useEffect,
      useLocation,
      useNavigationType,
      createRoutesFromChildren,
      matchRoutes,
    }),
    Sentry.replayIntegration(),
    Sentry.feedbackIntegration({
      colorScheme: 'system',
    }),
  ],
  tracesSampleRate: 1.0,
  tracePropagationTargets: [/^\//, /^http:\/\/localhost:8080\/?/],
  replaysSessionSampleRate: 0.1,
  replaysOnErrorSampleRate: 1.0,
});
