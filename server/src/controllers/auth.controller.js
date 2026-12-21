import bcrypt from "bcrypt";
import { UniqueConstraintError, ValidationError } from "sequelize";
import User from "../models/user.model.js";
import { validateRegister } from "../utils/validateRegister.js";
import { publicUser } from "../utils/publicUser.js";
import jwt from "jsonwebtoken";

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
            user: publicUser(user)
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

export async function login(req, res) {
    const { email, password } = req.body ?? {};

    if (typeof email !== "string" || !email.trim() ||
        email.trim().length > 255 ||
        typeof password !== "string" || !password ||
        Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            message: "Correo electrónico o contraseña no válidos"
        });
    }

    try {
        const user = await User.unscoped().findOne({
            where: {
                email: email.trim().toLowerCase()
            }
        });

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            return res.status(401).json({
                message: "Credenciales incorrectas"
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: process.env.JWT_EXPIRES_IN || "1h"
            }
        );

        return res.status(200).json({
            message: "Inicio de sesión correcto",
            token,
            user: publicUser(user)
        });

    } catch (error) {
        console.error("Error en el inicio de sesión:", error.name);

        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}

export function getMe(req, res) {
    return res.status(200).json({
        user: req.user
    });
}