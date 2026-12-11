import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersController } from './users/users.controller.js';
import { LoggerModule } from 'nestjs-pino';
import { createLoggerParams } from './common/Logger.js';
import  { type Env, validateEnv  } from './common/env.js';
import {ConfigModule} from '@nestjs/config'
export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot(
     { isGlobal: true, validate: validateEnv }
    ),
    LoggerModule.forRoot(
      createLoggerParams(
        (process.env.NODE_ENV as 'development' | 'test' | 'production' | undefined) ??
          'development',
      ),
    ),
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'nest-learning',
    }),
  ],
  controllers: [AppController, UsersController],
  providers: [AppService],
})
export class AppModule {}
