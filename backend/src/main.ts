
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.enableCors();

  // Swagger Configuration
  const config = new DocumentBuilder()
    .setTitle('Calculator API')
    .setDescription('Calculator API Documentation')
    .setVersion('1.0')
    .build();

  // Create Swagger Document
  const document = SwaggerModule.createDocument(app, config);

  // Setup Swagger URL
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}

await bootstrap();