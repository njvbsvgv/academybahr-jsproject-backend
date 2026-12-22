import { IsEmailOrPhoneValidator } from './is-email-or-phone.validator.js';

describe('IsEmailOrPhoneValidator', () => {
  it('should be defined', () => {
    expect(new IsEmailOrPhoneValidator()).toBeDefined();
  });
});
