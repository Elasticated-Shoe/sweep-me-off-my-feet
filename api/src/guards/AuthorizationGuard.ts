
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, Role } from './roles/role';
import { ConfigService } from '@nestjs/config';
import { TAuthOptions } from 'src/config/configuration';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly disableAuth;
  
  constructor(
    configService: ConfigService,
    private reflector: Reflector
  ) {
    this.disableAuth = configService.get<TAuthOptions>("auth").disable;
  }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles || this.disableAuth) {
      return true;
    }
    //test
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.permissions?.includes(role));
  }
}