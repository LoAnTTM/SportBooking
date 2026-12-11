import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import Mapbox from '@rnmapbox/maps';
import SplashScreen from 'react-native-splash-screen';

import App from '../src/app';

jest.mock('@rnmapbox/maps', () => ({ setAccessToken: jest.fn() }));
jest.mock('react-native-splash-screen', () => ({ hide: jest.fn() }));
jest.mock('@env', () => ({ MAPBOX_ACCESS_TOKEN: 'test-token' }), {
  virtual: true,
});
jest.mock('@/hooks/useLocationTracking', () => ({
  useLocationTracking: jest.fn(),
}));
jest.mock('@/providers', () => ({ children }) => children);
jest.mock('@/screens', () => () => null);
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }) => children,
}));
jest.mock('@/zustand', () => {
  const startup = {
    checkIsLoggedIn: jest.fn(),
    loadPreviousAddress: jest.fn(),
    initializeLanguage: jest.fn(),
  };
  const useStore = selector => selector(startup);
  return {
    useAuthStore: useStore,
    useLanguageStore: useStore,
    useLocationStore: useStore,
  };
});

test('initializes Mapbox and hides the splash screen on startup', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });

  expect(Mapbox.setAccessToken).toHaveBeenCalledWith('test-token');
  expect(SplashScreen.hide).toHaveBeenCalledTimes(1);
});
