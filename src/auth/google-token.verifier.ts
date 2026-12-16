import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';

import { AUTH_CONFIG, type AuthConfig } from './auth.config';

@Injectable()
export class GoogleTokenVerifier {
  private readonly client = new OAuth2Client();

  constructor(@Inject(AUTH_CONFIG) private readonly config: AuthConfig) {}

  async verify(idToken: string): Promise<string> {
    try {
      // Google owns signature, issuer and time checks; audience is never optional here.
      const ticket = await this.client.verifyIdToken({ idToken, audience: this.config.audience });
      const subject = ticket.getPayload()?.sub;
      if (!subject || subject.trim() !== subject) {
        throw new UnauthorizedException();
      }
      return subject;
    } catch {
      throw new UnauthorizedException();
    }
  }
}
