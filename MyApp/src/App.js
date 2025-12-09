/**
 * MarryMantra Partner Portal App
 * React Native Application
 *
 * @format
 */

import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './navigation/AppNavigator';

function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#1a2332" />
      <AppNavigator />
    </>
  );
}

export default App;