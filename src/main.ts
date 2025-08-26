import { NestFactory } from '@nestjs/core';
import { AppModule } from './features/app/app.module';
import { LoggerService } from './core/logger/logger.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new LoggerService();
  app.useLogger(logger);
  await app.listen(process.env.PORT ?? 4563);
}
bootstrap();
