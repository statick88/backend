import { Controller, ForbiddenException, Get, Header, Req } from '@nestjs/common';

import { RequiresAccess } from './access-policy';
import type { AuthContext, AuthContextRequest } from './auth-context';

@Controller('api/auth')
export class AuthContextController {
  @Get('context')
  @RequiresAccess('query')
  @Header('Cache-Control', 'no-store')
  context(@Req() request: AuthContextRequest): AuthContext {
    if (!request.authContext) {
      throw new ForbiddenException();
    }
    return request.authContext;
  }
}
