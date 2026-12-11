import { randomUUID } from "node:crypto";
import { IncomingMessage, ServerResponse } from "node:http";
import type { Params } from "nestjs-pino";
import type { DestinationStream } from "pino";
import type { Env } from './env.js';

export const REDACT_PATHS = [
    'authorization',
    'cookie',
    '*.authorization',
    '*.cookie',
    '*.set-cookie',
    'password',
    '*.password',
    '*.passwordHash',
    '*.totp',
    '*.totpcode',
    '*.secret',
    '*.token'
];

type RequestWithId = IncomingMessage & { id?: string, originalUrl?: string };

export function createLoggerParams(
    nodeEnv: Env['NODE_ENV'],
    destination?: DestinationStream
): Params {
    const options: NonNullable<Extract<Params['pinoHttp'], { level?: unknown }>> =
    {
        level:
            nodeEnv === "test"
                ? 'silent' :
                nodeEnv === "development"
                    ? "debug"
                    : "info",

    genReqId: (_req: IncomingMessage, res: ServerResponse) => {
            const id = randomUUID();
            res.setHeader('X-Request-id', id);
            return id
        },

        quietReqLogger: true,

        customLogLevel: (_req, res, error) =>
            error || res.statusCode >= 500
                ? "error" : res.statusCode >= 400
                    ? "warn" :
                    "info",

        serializers: {
            req: (req: RequestWithId)=> ({
                id: req.id,
                method: req.method,
                path: (req.originalUrl ?? req.url ?? '').split('?')[0]
            }),
            res: (res: ServerResponse)=> ({
                statusCode: res.statusCode
            })
        },
        redact: {paths: REDACT_PATHS, censor: '[REDACTED]'},
        transport: 
        nodeEnv === 'development' ? 
        {target: 'pino-pretty', options: {singleLine : true}} :
        undefined
    }
    return { pinoHttp: destination ? [options, destination] : options };
}