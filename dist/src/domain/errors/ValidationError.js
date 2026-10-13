"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_error_1 = require("./app-error");
class ValidationError extends app_error_1.AppError {
    constructor(message) {
        super(message, 404);
    }
}
exports.default = ValidationError;
