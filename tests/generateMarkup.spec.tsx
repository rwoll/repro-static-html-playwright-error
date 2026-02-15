import { test, expect } from '@playwright/test';
import { generateMarkup } from '../src/lib/generateMarkup.js';

test('renders a simple div to static HTML', () => {
  const result = generateMarkup(<div>Hello world</div>);
  expect(result).toBe('<div>Hello world</div>');
});

test('renders nested elements to static HTML', () => {
  const result = generateMarkup(<div>hi <strong>rwoll</strong></div>);
  expect(result).toBe('<div>hi <strong>rwoll</strong></div>');
});

test('renders an element with attributes', () => {
  const result = generateMarkup(<a href="https://example.com">link</a>);
  expect(result).toBe('<a href="https://example.com">link</a>');
});

test('renders null to an empty string', () => {
  const result = generateMarkup(null);
  expect(result).toBe('');
});
