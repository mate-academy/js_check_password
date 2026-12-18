'use strict';

describe(`Function 'checkPassword':`, () => {
  const checkPassword = require('./checkPassword');

  it(`should be declared`, () => {
    expect(checkPassword).toBeInstanceOf(Function);
  });

  it(`should return boolean`, () => {
    const result = checkPassword('Password1!');

    expect(typeof result).toBe('boolean');
  });

  it(`should return 'true' for the valid password with 8 characters`, () => {
    const result = checkPassword('Abcdef1!');

    expect(result).toBe(true);
  });

  it(`should return 'true' for the valid password with more than 8 characters`, () => {
    const result = checkPassword('Password1!');

    expect(result).toBe(true);
  });

  it(`should return 'true' for the valid password with 16 characters`, () => {
    const result = checkPassword('Abcdefghijk1!lnm');

    expect(result).toBe(true);
  });

  it(`should return 'false' for passwords shorter than 8 characters`, () => {
    const result = checkPassword('qwerty');

    expect(result).toBe(false);
  });

  it(`should return 'false' for passwords longer than 16 characters`, () => {
    const result = checkPassword('Abcdefghijk1!lmnop');

    expect(result).toBe(false);
  });

  it(`should return 'false' when the password has no digit`, () => {
    const result = checkPassword('Abcdefgh!');

    expect(result).toBe(false);
  });

  it(`should return 'false' when the password is too short and has no digit`, () => {
    const result = checkPassword('Str@ng');

    expect(result).toBe(false);
  });

  it(`should return 'false' when the password has no special character`, () => {
    const result = checkPassword('Abcdefg1h');

    expect(result).toBe(false);
  });

  it(`should return 'false' when the password has no uppercase letter`, () => {
    const result = checkPassword('abcdefg1!');

    expect(result).toBe(false);
  });

  it(`should return 'false' when the password contains non-Latin letters`, () => {
    const result = checkPassword('Пароль1!');

    expect(result).toBe(false);
  });
});
