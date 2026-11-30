import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Contact from './components/sections/Contact/Contact';
import { db } from './firebase';

jest.mock('./firebase', () => ({ db: { collection: jest.fn() } }));

beforeEach(() => jest.clearAllMocks());

test('contact form identifies missing fields without writing to Firebase', () => {
  render(<Contact />);
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  expect(screen.getAllByRole('alert')).toHaveLength(4);
  expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  expect(db.collection).not.toHaveBeenCalled();
});

const fillForm = () => {
  fireEvent.change(screen.getByLabelText('First Name'), { target: { value: 'Alex' } });
  fireEvent.change(screen.getByLabelText('Last Name'), { target: { value: 'Shah' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'I would like to discuss a dashboard project.' } });
};

test('contact form confirms a successful submission and clears fields', async () => {
  const add = jest.fn().mockResolvedValue({ id: 'test' });
  db.collection.mockReturnValue({ add });
  render(<Contact />);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Message sent successfully'));
  expect(db.collection).toHaveBeenCalledWith('contact_details');
  expect(add).toHaveBeenCalledTimes(1);
  expect(screen.getByLabelText('First Name')).toHaveValue('');
});

test('contact form preserves the message after a failed submission', async () => {
  db.collection.mockReturnValue({ add: jest.fn().mockRejectedValue(new Error('Offline')) });
  render(<Contact />);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
  await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Message could not be sent'));
  expect(screen.getByLabelText('Message')).toHaveValue('I would like to discuss a dashboard project.');
  expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled();
});
