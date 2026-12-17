import { ForbiddenException, Inject, Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { ACCESS_EFFECT, PUBLIC_HEALTH, type AccessEffect } from './access-policy';
import { AUTH_CONFIG, type AuthConfig } from './auth.config';
import { GoogleTokenVerifier } from './google-token.verifier';
import { createAuthContext, type AuthContextRequest } from './auth-context';

interface AccessRequest extends AuthContextRequest {
  method: string;
  path: string;
  headers: { authorization?: unknown };
}

@Injectable()
export class AccessGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly verifier: GoogleTokenVerifier,
    @Inject(AUTH_CONFIG) private readonly config: AuthConfig,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const handler = context.getHandler();
    const request = context.switchToHttp().getRequest<AccessRequest>();
    if (this.reflector.get<boolean>(PUBLIC_HEALTH, handler) === true &&
        request.method === 'GET' && request.path === '/health') {
      return true;
    }

    const authorization = request.headers.authorization;
    const bearer = typeof authorization === 'string' ? /^Bearer ([^\s]+)$/i.exec(authorization) : null;
    if (!bearer) {
      throw new UnauthorizedException();
    }

    let subject: string;
    try {
      subject = await this.verifier.verify(bearer[1]);
    } catch {
      // No upstream exception, token, claims or cause crosses this boundary.
      throw new UnauthorizedException();
    }

    const role = this.config.accounts.get(subject);
    if (role !== 'admin' && role !== 'collaborator') {
      throw new ForbiddenException();
    }
    const effect = this.reflector.get<AccessEffect>(ACCESS_EFFECT, handler);
    if (effect === 'query' || (effect === 'write' && role === 'admin')) {
      request.authContext = createAuthContext(role);
      return true;
    }

    throw new ForbiddenException();
  }
}
