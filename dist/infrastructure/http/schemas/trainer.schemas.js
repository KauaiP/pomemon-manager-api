"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTrainerBodySchema = exports.createTrainerBodySchema = exports.listTrainersQuerySchema = exports.trainerIdParamSchema = void 0;
const zod_1 = require("zod");
exports.trainerIdParamSchema = zod_1.z.object({
    id: zod_1.z.string().uuid('id deve ser um UUID válido'),
});
exports.listTrainersQuerySchema = zod_1.z.object({
    city: zod_1.z.string().trim().min(1).max(100).optional(),
});
const name = zod_1.z.string().trim().min(1, 'name é obrigatório').max(150);
const email = zod_1.z.string().trim().toLowerCase().max(255).email('e-mail inválido');
const city = zod_1.z.string().trim().min(1, 'city é obrigatório').max(100);
exports.createTrainerBodySchema = zod_1.z.object({ name, email, city });
exports.updateTrainerBodySchema = zod_1.z
    .object({ name, email, city })
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo: name, email ou city',
});
