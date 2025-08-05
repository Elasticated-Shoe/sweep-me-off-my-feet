import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { JwtService } from "@nestjs/jwt";
import { IS_PUBLIC_KEY } from "./Public";
import { ConfigService } from "@nestjs/config";
import { TAuthOptions } from "src/config/configuration";
import { JwksClient } from "jwks-rsa";

@Injectable()
export class AuthenticationGuard implements CanActivate {
  private readonly disableAuth;

  public constructor(
    configService: ConfigService,
    private readonly  jwtService: JwtService,
    private readonly reflector: Reflector,
    private readonly jwksClient: JwksClient
  ) {
    this.disableAuth = configService.get<TAuthOptions>("auth").disable;
  }

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    const shouldVerify = this.disableAuth || !isPublic;

    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);
    
    if (shouldVerify && !token) {
      throw new UnauthorizedException();
    } else if (!shouldVerify && !token) {
      return true
    }
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        algorithms: ["RS256"],
        publicKey: await this.getPublicKey(token)
      });

      request['user'] = payload;
    } catch(error) {
      console.log(error);

      if (shouldVerify) {
        throw new UnauthorizedException();
      }
    };

    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    // @ts-ignore
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }

  private async getPublicKey(token: string): Promise<string> {
    const kid = JSON.parse(atob(token.split(".")[0])).kid

    const signingKey = await this.jwksClient.getSigningKey(kid);
    return signingKey.getPublicKey();
  }
}