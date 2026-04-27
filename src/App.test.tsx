import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

test('renders login screen', () => {
  render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
  const screenText = screen.getByText(/checking authentication|healthcare platform/i);
  expect(screenText).toBeInTheDocument();
});
