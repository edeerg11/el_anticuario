// RUTAS DE ADMIN DE PIEZAS
// Conecta cada URL con su función del controlador.
// Todas cuelgan de /api/admin/pieces (se configura en index.js).

import { Router } from "express";
import {
    listarPiezas,
    obtenerPieza,
    crearPieza,
    editarPieza,
    borrarPieza
} from "../controllers/adminPieces.controller.js";

const router = Router();

router.get("/", listarPiezas);       // GET    /api/admin/pieces
router.get("/:id", obtenerPieza);    // GET    /api/admin/pieces/5
router.post("/", crearPieza);        // POST   /api/admin/pieces
router.put("/:id", editarPieza);     // PUT    /api/admin/pieces/5
router.delete("/:id", borrarPieza);  // DELETE /api/admin/pieces/5

export default router;
