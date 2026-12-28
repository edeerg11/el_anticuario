// CONTROLADOR DE ADMIN DE PIEZAS
// Lógica de cada ruta del panel de administración: listar, ver, crear, editar y borrar piezas.

import Piece from "../models/Piece.js";

// Campos que el admin puede enviar. Cualquier otro campo del body se ignora
// (por ejemplo, el admin no puede cambiar el id ni el origenId).
const CAMPOS_EDITABLES = [
    "titulo", "tipo", "descripcion", "historia", "epoca", "material",
    "fotos", "precio", "modo", "estado", "precioSalida", "cierreSubasta"
];

// Se queda solo con los campos permitidos del body
function filtrarCampos(body) {
    const datos = {};
    for (const campo of CAMPOS_EDITABLES) {
        if (body[campo] !== undefined) {
            datos[campo] = body[campo];
        }
    }
    return datos;
}

// Si el error es de validación (por ejemplo, falta el título), devuelve 400 con el motivo.
// Si es otro error, devuelve 500.
function responderError(res, error) {
    if (error.name === "SequelizeValidationError" || error.name === "SequelizeDatabaseError") {
        return res.status(400).json({ message: "Datos no válidos", detalle: error.message });
    }
    console.error(error);
    return res.status(500).json({ message: "Error del servidor" });
}

// GET /api/admin/pieces → todas las piezas, ordenadas por id
export async function listarPiezas(req, res) {
    try {
        const piezas = await Piece.findAll({ order: [["id", "ASC"]] });
        res.json(piezas);
    } catch (error) {
        responderError(res, error);
    }
}

// GET /api/admin/pieces/:id → una pieza
export async function obtenerPieza(req, res) {
    try {
        const pieza = await Piece.findByPk(req.params.id);
        if (!pieza) {
            return res.status(404).json({ message: "Pieza no encontrada" });
        }
        res.json(pieza);
    } catch (error) {
        responderError(res, error);
    }
}

// POST /api/admin/pieces → crea una pieza con los datos del body
export async function crearPieza(req, res) {
    try {
        const pieza = await Piece.create(filtrarCampos(req.body));
        res.status(201).json(pieza); // 201 = creado
    } catch (error) {
        responderError(res, error);
    }
}

// PUT /api/admin/pieces/:id → edita una pieza con los datos del body
export async function editarPieza(req, res) {
    try {
        const pieza = await Piece.findByPk(req.params.id);
        if (!pieza) {
            return res.status(404).json({ message: "Pieza no encontrada" });
        }
        await pieza.update(filtrarCampos(req.body));
        res.json(pieza);
    } catch (error) {
        responderError(res, error);
    }
}

// DELETE /api/admin/pieces/:id → borra una pieza
export async function borrarPieza(req, res) {
    try {
        const pieza = await Piece.findByPk(req.params.id);
        if (!pieza) {
            return res.status(404).json({ message: "Pieza no encontrada" });
        }
        await pieza.destroy();
        res.status(204).end(); // 204 = borrado, sin contenido que devolver
    } catch (error) {
        responderError(res, error);
    }
}