// import { NestFactory } from '@nestjs/core';
// import { AppModule, ObserveInstrument } from './app.module.js';
// import passport from 'passport';
// import sessions from 'express-session';
// import { ConfigService } from '@nestjs/config';
// import { ValidationPipe } from '@nestjs/common';

// // async function bootstrap() {
// //   const app = await NestFactory.create(AppModule, {
// //     instrument: ObserveInstrument,
// //   });

// //   app.useGlobalPipes(
// //     new ValidationPipe({
// //       whitelist: true,
// //       forbidNonWhitelisted: true,
// //       transform: true,
// //     }),
// //   );

// //   const configService = app.get(ConfigService);

// //   app.setGlobalPrefix(configService.get<string>("GLOBAL_PREFIX") as string)

// //   app.use(
// //     sessions({
// //       secret: configService.get<string>('JWT_TOKEN_SECRET_KEY') ?? '',
// //     }),
// //   );

// //   app.use(passport.initialize());
// //   app.use(passport.session());

// //   app.enableCors({
// //     origin: configService.get<string>("SERVER_PUBLIC_URL"),
// //     methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
// //     allowedHeaders: ['Content-Type', 'Authorization'],
// //   });

// //   await app.listen(process.env.PORT ?? 3000);
// // }
// // await bootstrap();



// async function bootstrap() {
//   try {
//     const app = await NestFactory.create(AppModule, {
//       instrument: ObserveInstrument,
//     });

//     app.useGlobalPipes(
//       new ValidationPipe({
//         whitelist: true,
//         forbidNonWhitelisted: true,
//         transform: true,
//       }),
//     );

//     const configService = app.get(ConfigService);

//     app.setGlobalPrefix(configService.get<string>("GLOBAL_PREFIX") as string)

//     const sessionSecret = configService.get<string>(
//       'JWT_TOKEN_SECRET_KEY',
//     );

//     console.log("sessionSecret ==>", sessionSecret)

//     if (!sessionSecret) {
//       throw new Error('JWT_TOKEN_SECRET_KEY is missing');
//     }

//     app.use(
//       sessions({
//         secret: sessionSecret,
//         resave: false,
//         saveUninitialized: false,
//       }),
//     );

//     app.use(passport.initialize());
//     app.use(passport.session());

//     app.enableCors({
//       // origin: [
//       //   'http://localhost:3000',
//       //   'http://127.0.0.1:5501/#/',
//       //   configService.get<string>('SERVER_PUBLIC_URL')
//       // ],
//       origin: "*",
//       methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
//       allowedHeaders: ['Content-Type', 'Authorization'],
//     });

//     await app.listen(process.env.PORT ?? 3000);

//     console.log('Application is running!');
//   } catch (error) {
//     console.error('Bootstrap Error:', error);
//     process.exit(1);
//   }
// }

// bootstrap();



import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import passport from 'passport';
import sessions from 'express-session';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const configService = app.get(ConfigService);

  const prefix = configService.get<string>('GLOBAL_PREFIX');

  if (prefix) {
    app.setGlobalPrefix(prefix);
  }

  const sessionSecret = configService.get<string>(
    'JWT_TOKEN_SECRET_KEY',
  );

  if (!sessionSecret) {
    throw new Error('JWT_TOKEN_SECRET_KEY is missing');
  }

  app.use(
    sessions({
      secret: sessionSecret,
      resave: false,
      saveUninitialized: false,
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  app.enableCors({
    origin: configService.get<string>('SERVER_PUBLIC_URL'),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.listen(process.env.PORT ?? 3000);

  console.log('Application is running!');
}

bootstrap().catch((error) => {
  console.error('Bootstrap Error:', error);
});
