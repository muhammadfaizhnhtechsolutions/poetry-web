import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './context/StoreContext';

test('renders home hero title', () => {
  render(
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  );

  expect(
    screen.getByRole('heading', { name: /Elevated essentials for intentional living/i })
  ).toBeInTheDocument();
});
