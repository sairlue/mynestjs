import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // DTO ထဲမှာ မပါတဲ့ properties တွေကို ဖယ်ထုတ်ပစ်မယ်
    forbidNonWhitelisted: true, // DTO မှာ မပါတာ ပါလာရင် error ပေးမယ်
    transform: true, // ဝင်လာတဲ့ data ကို သတ်မှတ်ထားတဲ့ type ပြောင်းပေးမယ်
  }));

  try {
    const { SwaggerModule, DocumentBuilder } = require('@nestjs/swagger');
    const swaggerConfig = new DocumentBuilder()
      .setTitle('API')
      .setDescription('API documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api', app, document);
  } catch {
    // @nestjs/swagger is not installed; skip Swagger setup
  }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
