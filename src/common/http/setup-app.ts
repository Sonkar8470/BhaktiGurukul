import { ValidationPipe } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import type { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { resolve } from 'path';
import { getAllowedOrigins, getUploadDir } from '../config/env';

const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS'];

/** Shared by main.ts and the e2e tests, so tests run the real HTTP setup. */
export function setupApp(app: NestExpressApplication) {
  const allowedOrigins = getAllowedOrigins();

  // One proxy (Render) sits in front, so req.ip is the real client address.
  app.set('trust proxy', 1);
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(compression());
  app.use(cookieParser());
  app.useBodyParser('json', { limit: '1mb' });

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Login cookies are SameSite=None, so writes from unknown websites are refused.
  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;
    if (
      SAFE_METHODS.includes(req.method) ||
      !origin ||
      allowedOrigins.includes(origin)
    ) {
      return next();
    }
    res.status(403).json({ statusCode: 403, message: 'Origin not allowed' });
  });

  app.useStaticAssets(resolve(getUploadDir()), {
    prefix: '/uploads/',
    index: false,
    dotfiles: 'deny',
    maxAge: '7d',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
