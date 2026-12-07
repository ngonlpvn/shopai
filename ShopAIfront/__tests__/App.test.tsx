/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  jest.useFakeTimers();
  let app: ReturnType<typeof ReactTestRenderer.create> | undefined;
  try {
    await ReactTestRenderer.act(() => {
      app = ReactTestRenderer.create(<App />);
    });
    await ReactTestRenderer.act(() => {
      jest.runOnlyPendingTimers();
    });
    expect(JSON.stringify(app?.toJSON())).toContain('iPhone 16 Pro Max');
  } finally {
    await ReactTestRenderer.act(() => {
      app?.unmount();
    });
    jest.useRealTimers();
  }
});
