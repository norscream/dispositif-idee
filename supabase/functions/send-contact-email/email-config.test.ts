import { describe, expect, test } from 'bun:test';
import { assertEmailAccepted, getEmailConfig } from './email-config';

describe('Contact email delivery', () => {
  test('delivers to the requested contact mailbox by default', () => {
    expect(getEmailConfig(() => undefined).to).toEqual(['contact@dispositif-idee.fr']);
  });
  test('uses the site domain instead of the restricted test sender', () => {
    expect(getEmailConfig(() => undefined).from).toBe('IDÉE Contact <contact@dispositif-idee.fr>');
  });
  test('allows the administrator to change the recipient without rebuilding OVH', () => {
    expect(getEmailConfig(name => name === 'CONTACT_EMAIL_TO' ? 'alternate@example.org' : undefined).to)
      .toEqual(['alternate@example.org']);
  });
  test('allows an administrator to configure a verified sender', () => {
    expect(getEmailConfig(name => name === 'CONTACT_EMAIL_FROM' ? 'IDÉE <form@example.org>' : undefined).from)
      .toBe('IDÉE <form@example.org>');
  });
  test('does not treat a rejected email as successful', () => {
    expect(() => assertEmailAccepted({ data: null, error: { message: 'Domain not verified' } })).toThrow();
  });
  test('accepts a provider delivery ID', () => {
    expect(() => assertEmailAccepted({ data: { id: 'delivery-id' }, error: null })).not.toThrow();
  });
});