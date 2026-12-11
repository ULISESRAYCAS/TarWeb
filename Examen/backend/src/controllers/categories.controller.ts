
import  type { Request, Response } from "express";
import { Category } from "../models/index.ts";

export class CategoryController {
    public async getCategories(req: Request, res: Response) {
        try {
            const page = Number(req.query.page ?? 1);
            const limit = Number(req.query.limit ?? 10);

            if (!Number.isInteger(page) || page <= 0 || !Number.isInteger(limit) || limit <= 0) {
                return res.status(400).json({ message: "page y limit deben ser enteros mayores que 0" });
            }

            const offset = (page - 1) * limit;
            const categories = await Category.findAll({
                attributes: ["id", "name", "description"],
                limit,
                offset,
                order: [["id", "ASC"]]
            });
            const total = await Category.count();

            res.status(200).json({
                data: categories,
                page, limit, total, totalPages: Math.ceil(total / limit)
            });
        } catch {
            res.status(500).json({ message: "Error al obtener las categorias" });
        }
    }

    public async getCategoryByID(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const category = await Category.findByPk(id, {
                attributes: ["id", "name", "description"]
            });

            if (!category) {
                return res.status(404).json({ message: "Categoria no encontrada" });
            }

            res.status(200).json({ data: category });
        } catch {
            res.status(500).json({ message: "Error al obtener la categoria" });
        }
    }

    public async createCategory(req: Request, res: Response) {
        const { name, description } = req.body;

        if (typeof name !== "string" || typeof description !== "string") {
            return res.status(400).json({ message: "name y description son obligatorios" });
        }

        const trimName = name.trim();
        const trimDescription = description.trim();
        if (!trimName || !trimDescription) {
            return res.status(400).json({ message: "name y description son obligatorios" });
        }

        try {
            const existingCategory = await Category.findOne({
                where: { name: trimName }
            });

            if (existingCategory) {
                return res.status(409).json({ message: "El nombre de la categoria ya existe" });
            }

            const category = await Category.create({
                name: trimName,
                description: trimDescription
            });

            return res.status(201).json({
                id: category.id,
                name: category.name,
                description: category.description
            });
        } catch (error) {
            return res.status(500).json({ message: "Error al crear la categoria" });
        }
    }

}