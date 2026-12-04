import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

import { ageOn } from './components/age';

test('counts only completed years', () => {
  const today = new Date(2026, 5, 15);
  expect(ageOn('2000-06-15', today)).toBe(26);
  expect(ageOn('2000-06-16', today)).toBe(25);
  expect(ageOn('2000-12-01', today)).toBe(25);
  expect(ageOn('', today)).toBeNull();
  expect(ageOn('2030-01-01', today)).toBeNull();
});

test('asks for a date when none is given', () => {
  render(<App />);
  fireEvent.click(screen.getByText('Calculate Age'));
  expect(screen.getByText(/valid date/)).toBeInTheDocument();
});
