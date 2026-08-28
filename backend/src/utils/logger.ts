import winston from 'winston';
import expressWinston from 'express-winston';
import path from 'path';
import fs from 'fs';

const jsonFormat = winston.format.json();

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp(),
  winston.format.printf(({
    timestamp, level, message, ...meta
  }) => `${timestamp} [${level}]: ${message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}`),
);

export const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '../../logs/request.log'),
      format: jsonFormat,
    }),
    new winston.transports.Console({
      format: consoleFormat,
    }),
  ],
  format: jsonFormat,
  meta: true,
  msg: 'HTTP {{req.method}} {{req.url}}',
  expressFormat: true,
  colorize: false,
  ignoreRoute: (_req, _res) => _req.url.startsWith('/images/'),
});

export const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '../../logs/error.log'),
      format: jsonFormat,
    }),
    new winston.transports.Console({
      format: consoleFormat,
    }),
  ],
  format: jsonFormat,
  meta: true,
  msg: 'Error: {{err.message}}',
});

const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

export const logger = winston.createLogger({
  level: 'info',
  format: jsonFormat,
  transports: [
    new winston.transports.File({
      filename: path.join(__dirname, '../../logs/app.log'),
      format: jsonFormat,
    }),
    new winston.transports.Console({
      format: consoleFormat,
    }),
  ],
});
