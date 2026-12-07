import { configureStore } from '@reduxjs/toolkit';
import * as Sentry from '@sentry/react';
import userSlice from './reducer/userSlice';
import storage from 'redux-persist/lib/storage';
import { persistReducer, persistStore } from 'redux-persist';
import thunk from 'redux-thunk';

const persistConfig = {
  key: 'root',
  storage,
};

const persistedReducer = persistReducer(persistConfig, userSlice);

const sentryReduxEnhancer = Sentry.createReduxEnhancer();

export const store = configureStore({
  reducer: {
    user: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
        ignoredActionPaths: ['register', 'rehydrate'],
      },
    }).concat(thunk),
  enhancers: [sentryReduxEnhancer],
});

let lastUserId: string | number | null = null;
store.subscribe(() => {
  const { userId, email, isLoggedIn } = store.getState().user;
  const current = isLoggedIn ? userId : null;
  if (current === lastUserId) return;
  lastUserId = current;
  if (isLoggedIn && userId) {
    Sentry.setUser({ id: String(userId), email: email ?? undefined });
  } else {
    Sentry.setUser(null);
  }
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
