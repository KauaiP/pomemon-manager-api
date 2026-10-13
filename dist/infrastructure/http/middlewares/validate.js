"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const app_error_1 = require("@domain/errors/app-error");
/**
 * Valida body, params e query com Zod antes de chegar ao controller.
 * Erros viram AppError 400 e seguem para o errorHandler global.
 */
const validate = (schemas) => (req, _res, next) => {
    const problems = [];
    for (const part of ['params', 'query', 'body']) {
        const schema = schemas[part];
        if (!schema)
            continue;
        const result = schema.safeParse(req[part]);
        if (!result.success) {
            for (const issue of result.error.issues) {
                const path = issue.path.length ? `.${issue.path.join('.')}` : '';
                problems.push(`${part}${path}: ${issue.message}`);
            }
            continue;
        }
        // No Express 5, req.query é somente leitura: só o body é substituído
        // pelo valor já validado/normalizado (trim, defaults, coerções).
        if (part === 'body')
            req.body = result.data;
    }
    if (problems.length > 0) {
        throw new app_error_1.AppError(`Dados inválidos - ${problems.join('; ')}`, 400);
    }
    next();
};
exports.validate = validate;
