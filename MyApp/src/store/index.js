/**
 * Redux Store Configuration
 * Includes Redux DevTools integration for development
 */

import { configureStore } from '@reduxjs/toolkit';

// Import your reducers here when you create them
// import exampleReducer from './slices/exampleSlice';

const store = configureStore({
  reducer: {
    // Add your reducers here
    // example: exampleReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: [],
        // Ignore these field paths in all actions
        ignoredActionPaths: ['meta.arg', 'payload.timestamp'],
        // Ignore these paths in the state
        ignoredPaths: ['items.dates'],
      },
    }),
  // Enable Redux DevTools in development
  devTools: __DEV__,
});

export default store;

