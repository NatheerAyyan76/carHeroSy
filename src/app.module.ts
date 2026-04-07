import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';

// Config
import { appConfig, databaseConfig, jwtConfig } from './core/config';

// Modules
import { DatabaseModule } from './core/database/database.module';
import { WhatsAppModule } from './modules/whatsapp/whatsapp.module'; // إضافة
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';

// Guards, Interceptors, Filters
import { JwtAuthGuard } from './core/guards';
import {
  ResponseInterceptor,
  LoggingInterceptor,
  TimeoutInterceptor,
} from './core/interceptors';
import { HttpExceptionFilter, AllExceptionsFilter } from './core/filters';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig, databaseConfig, jwtConfig],
      envFilePath: '.env',
    }),

    // Rate Limiting
    ThrottlerModule.forRoot([{ 
      ttl: 60000, 
      limit: 10 
    }]),

    // Database
    DatabaseModule,

    // WhatsApp Module
    WhatsAppModule, 

    // Feature Modules
    AuthModule,
    UsersModule,
  ],

  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: TimeoutInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
  ],
})
export class AppModule {}