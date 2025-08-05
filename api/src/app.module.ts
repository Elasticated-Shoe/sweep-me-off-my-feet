import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration, { TAuthOptions } from './config/configuration';
import { ISweepDatabase } from './services/sweeps/ISweepDatabase';
import { SweepDatabaseFactory } from './services/sweeps/SweepDatabaseFactory';
import { Itv7Events } from './services/events/Itv7Events';
import { EventsControler } from './controllers/EventsController';
import { HttpModule } from '@nestjs/axios';
import { SweepsController } from './controllers/SweepsController';
import { APP_GUARD } from '@nestjs/core';
import { AuthenticationGuard } from './guards/AuthenticationGuard';
import { JwtModule } from '@nestjs/jwt';
import { IEntrantDatabase } from './services/entries/IEntrantDatabase';
import { EntrantDatabaseFactory } from './services/entries/EntrantDatabaseFactory';
import { RolesGuard } from './guards/AuthorizationGuard';
import jwksClient, { JwksClient } from 'jwks-rsa';
import { ApiSportsEvents } from './services/events/ApiSportsEvents';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
    }),
    HttpModule,
    JwtModule.register({}),
  ],
  controllers: [
    EventsControler,
    SweepsController
  ],
  providers: [
    {
      provide: JwksClient,
      useFactory: (config: ConfigService) => {
        return jwksClient({
          jwksUri: config.get<TAuthOptions>("auth").jwksUri,
          rateLimit: true,
          jwksRequestsPerMinute: 60,
        });
      },
      inject: [ConfigService],
    },
    {
      provide: APP_GUARD,
      useClass: AuthenticationGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: ISweepDatabase,
      useFactory: (configService: ConfigService) => SweepDatabaseFactory(configService),
      inject: [
        ConfigService
      ]
    },
    {
      provide: IEntrantDatabase,
      useFactory: (configService: ConfigService) => EntrantDatabaseFactory(configService),
      inject: [
        ConfigService
      ]
    },
    Itv7Events,
    ApiSportsEvents
  ],
})

export class AppModule {}
