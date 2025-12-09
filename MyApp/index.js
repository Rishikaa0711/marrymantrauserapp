/**
 * @format
 */

// Enable React DevTools in development
// NOTE: This must be called BEFORE React packages are imported
if (__DEV__) {
  const { connectToDevTools } = require('react-devtools-core');
  connectToDevTools({
    host: 'localhost',
    port: 8097,
  });
}

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
