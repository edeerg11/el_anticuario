import bcrypt from "bcrypt";
import { UniqueConstraintError, ValidationError } from "sequelize";
import User from "../models/user.model.js";
import { validateRegister } from "../utils/validateRegister.js";

export async function register(req, res) {
    const validationError = validateRegister(req.body);

    if (validationError) {
        return res.status(400).json({
            message: validationError
        });
    }

    const { name, email, password } = req.body;

    try {
        const passwordHash = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            passwordHash,
            role: "customer"
        });

        return res.status(201).json({
            message: "Usuario registrado correctamente",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        });

    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).json({
                message: "El correo electrónico ya está registrado"
            });
        }

        if (error instanceof ValidationError) {
            return res.status(400).json({
                message: "Los datos del usuario no son válidos"
            });
        }

        console.error("Error en el registro:", error.name);

        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}