# Development Tools Guide

This project includes several development tools to help you debug and develop your React Native application.

## React DevTools

React DevTools allows you to inspect the React component tree, view props and state, and debug React components.

### Setup

1. Install React DevTools globally (if not already installed):
   ```bash
   npm install -g react-devtools
   ```

2. Start React DevTools:
   ```bash
   npm run devtools
   ```
   Or run directly:
   ```bash
   react-devtools
   ```

3. The app will automatically connect to React DevTools when running in development mode.

### Usage

- Open React DevTools in a separate terminal
- Your app will automatically connect on port 8097
- Inspect components, view props, state, and hooks
- Use the profiler to analyze performance

## Redux DevTools

Redux DevTools is integrated into the Redux store configuration. When you set up your Redux store using the provided `src/store/index.js`, Redux DevTools will be automatically enabled in development mode.

### Setup

1. Install Redux DevTools Extension (for browser-based debugging):
   - Chrome: [Redux DevTools Extension](https://chrome.google.com/webstore/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd)
   - Firefox: [Redux DevTools Extension](https://addons.mozilla.org/en-US/firefox/addon/reduxdevtools/)

2. For React Native, you can use:
   - [React Native Debugger](https://github.com/jhen0409/react-native-debugger) (includes Redux DevTools)
   - Or use the Redux DevTools remote connection

### Usage

- The Redux store is configured with DevTools enabled in `__DEV__` mode
- Connect your Redux DevTools client to view actions, state changes, and time-travel debugging
- All Redux actions and state changes will be visible in the DevTools

## React Native Debugger

For a comprehensive debugging experience, consider using React Native Debugger, which includes:
- React DevTools
- Redux DevTools
- Network Inspector
- Console logs

### Installation

1. Download from: https://github.com/jhen0409/react-native-debugger/releases
2. Install and open React Native Debugger
3. Enable remote debugging in your app (shake device or Cmd+D in simulator)
4. Select "Debug" from the menu

## Metro Bundler

The Metro bundler is the JavaScript bundler for React Native. It's started with:

```bash
npm start
```

### Useful Metro Commands

- `r` - Reload the app
- `d` - Open developer menu
- `i` - Open iOS simulator
- `a` - Open Android emulator
- `j` - Open debugger

## Tips

1. **Always run Metro bundler** before starting your app
2. **Use React DevTools** to inspect component hierarchy and debug rendering issues
3. **Use Redux DevTools** to track state changes and debug Redux actions
4. **Enable remote debugging** for advanced debugging scenarios
5. **Use console.log** strategically - logs appear in Metro bundler terminal

## Troubleshooting

### React DevTools not connecting

- Ensure React DevTools is running (`npm run devtools`)
- Check that your app is running in development mode (`__DEV__ === true`)
- Verify port 8097 is not blocked by firewall

### Redux DevTools not showing

- Ensure you're using the store from `src/store/index.js`
- Check that `__DEV__` is true
- Verify Redux DevTools extension is installed (for browser debugging)

