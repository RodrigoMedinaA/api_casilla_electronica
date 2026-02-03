// src/common/middleware/logger.middleware.ts
import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const userAgent = req.get('user-agent') || '';
    const start = Date.now();

    res.on('finish', () => {
      const { statusCode } = res;
      const duration = Date.now() - start;

      // Registrar la solicitud HTTP con detalles de la solicitud y la respuesta
      this.logger.log(
        `Middleware HTTP: ${method} ${originalUrl} ${statusCode} ${duration}ms - IP: ${ip} [${userAgent}]`,
      );
    });

    next(); 
  }
}