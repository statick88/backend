import { UnauthorizedException } from '@nestjs/common';
import { LoginTicket, OAuth2Client } from 'google-auth-library';

import type { AuthConfig } from '../src/auth/auth.config';
import { GoogleTokenVerifier } from '../src/auth/google-token.verifier';

const audience = 'synthetic-client.apps.googleusercontent.com';
const config: AuthConfig = { audience, accounts: new Map([['synthetic-admin', 'admin']]) };
const token = 'synthetic-id-token';
const privateValue = 'SYNTHETIC_PRIVATE_GOOGLE_DETAILS';

function ticket(sub = 'synthetic-admin'): LoginTicket {
  return new LoginTicket(undefined, {
    iss: 'https://accounts.google.com',
    aud: audience,
    sub,
    iat: 1,
    exp: 2,
  });
}

describe('Official Google verifier adapter (SDK mocked, not live Google auth)', () => {
  // The adapter calls the Promise overload, not the SDK callback overload.
  const sdkPrototype: {
    verifyIdToken(options: Parameters<OAuth2Client['verifyIdToken']>[0]): Promise<LoginTicket>;
  } = OAuth2Client.prototype;
  const verify = jest.spyOn(sdkPrototype, 'verifyIdToken');

  beforeEach(() => verify.mockReset());
  afterAll(() => verify.mockRestore());

  it('delegates verification once with the mandatory audience and returns only the verified subject', async () => {
    verify.mockResolvedValue(ticket());
    const result = await new GoogleTokenVerifier(config).verify(token);
    expect(result).toBe('synthetic-admin');
    expect(verify).toHaveBeenCalledTimes(1);
    expect(verify).toHaveBeenCalledWith({ idToken: token, audience });
  });

  it('sanitizes SDK verification failures without retaining their details or cause', async () => {
    verify.mockRejectedValue(new Error(privateValue));
    let error: unknown;
    try {
      await new GoogleTokenVerifier(config).verify(token);
    } catch (caught) {
      error = caught;
    }
    expect(error).toBeInstanceOf(UnauthorizedException);
    expect((error as UnauthorizedException).getStatus()).toBe(401);
    expect(JSON.stringify((error as UnauthorizedException).getResponse())).not.toContain(privateValue);
    expect((error as Error).message).toBe('Unauthorized');
    expect((error as Error & { cause?: unknown }).cause).toBeUndefined();
    expect(verify).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['missing payload', new LoginTicket()],
    ['empty subject', ticket('')],
    ['blank subject', ticket(' ')],
  ])('rejects a verified SDK result with %s', async (_name, result) => {
    verify.mockResolvedValue(result);
    await expect(new GoogleTokenVerifier(config).verify(token)).rejects.toBeInstanceOf(UnauthorizedException);
    expect(verify).toHaveBeenCalledTimes(1);
  });
});
