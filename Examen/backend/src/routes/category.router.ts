import { Router } from "express";
import { CategoryController } from "../controllers/categories.controller.ts";
import { paginationValidator } from "../validators/pagination.ts";
import { validate } from "../middlewares/validateData.ts";
import { createCategoryValidator } from "../validators/categories.ts";

export class CategoryRoutes {
    static get router(): Router {
        const router = Router();
        const categoryController = new CategoryController();

        router.get('/', paginationValidator, validate, categoryController.getCategories);
        router.get('/id', paginationValidator, validate, categoryController.getCategories);
        router.post('/', createCategoryValidator, validate, categoryController.createCategory);
        return router;
    }
}
