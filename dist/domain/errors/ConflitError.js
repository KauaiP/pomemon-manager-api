"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_error_1 = require("./app-error");
class ConflitError extends app_error_1.AppError {
    constructor(message) {
        super(message, 409);
    }
}
exports.default = ConflitError;
