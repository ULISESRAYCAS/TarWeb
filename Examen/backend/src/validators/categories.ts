import { query } from "express-validator";

export const createCategoryValidator = [
    query('name').isString().notEmpty({ ignore_whitespace: true }).withMessage('name is required'),
    query('description').isString().notEmpty({ ignore_whitespace: true }).withMessage('description is required')
];  

