'use strict';

describe(`Function 'checkPassword':`, () => {
  const checkPassword = require('./checkPassword');

  it('should be declared', () => {
    expect(checkPassword).toBeInstanceOf(Function);
  });

  it('should return boolean', () => {
    expect(typeof checkPassword('Password1!')).toBe('boolean');
  });

  it('should return true for a valid password', () => {
    expect(checkPassword('Password1!')).toBe(true);
  });

  it('should accept a password with 8 characters', () => {
    expect(checkPassword('Passw1!a')).toBe(true);
  });

  it('should accept a password with 16 characters', () => {
    expect(checkPassword('Password123456!A')).toBe(true);
  });

  it('should return false for a password without a digit', () => {
    expect(checkPassword('Password!')).toBe(false);
  });

  it('should return false for a password without an uppercase letter', () => {
    expect(checkPassword('password1!')).toBe(false);
  });

  it('should return false for a password without a special character', () => {
    expect(checkPassword('Password1')).toBe(false);
  });

  it('should return false for a password with Cyrillic letters', () => {
    expect(checkPassword('Пароль1!')).toBe(false);
  });

  it('should return false for a password with spaces', () => {
    expect(checkPassword('Pass word1!')).toBe(false);
  });

  it('should return false for a password shorter than 8 characters', () => {
    expect(checkPassword('Pass1!a')).toBe(false);
  });

  it('should return false for a password longer than 16 characters', () => {
    expect(checkPassword('Password123456!AB')).toBe(false);
  });
});
