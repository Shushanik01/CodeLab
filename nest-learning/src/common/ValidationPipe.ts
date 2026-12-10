import { ValidationPipe } from "@nestjs/common";

export function createValidationPipe(): ValidationPipe {
    return new ValidationPipe(
        {
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            transformOptions: {enableImplicitConversion: false},
            forbidUnknownValues: true,
            errorFormat: "grouped",
            maxErrorMessagesLength: 10_000,
            validationError: {target: false, value: false}
        })
}