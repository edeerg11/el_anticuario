import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { publicUser } from "../utils/publicUser.js";

export async function authenticate(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Token no proporcionado"
        });
    }

    const token = authorization.split(" ")[1];

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET no está configurado");

        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, {
            algorithms: ["HS256"]
        });
    } catch (error) {
        return res.status(401).json({
            message: "Token inválido o caducado"
        });
    }

    if (!Number.isInteger(decoded?.userId) ||
        decoded.userId <= 0 ||
        !Number.isInteger(decoded?.exp)) {
        return res.status(401).json({
            message: "Token inválido"
        });
    }

    try {
        const user = await User.findByPk(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: "Usuario no encontrado"
            });
        }

        req.user = publicUser(user);

        return next();

    } catch (error) {
        console.error("Error de autenticación:", error.name);

        return res.status(500).json({
            message: "Error interno del servidor"
        });
    }
}