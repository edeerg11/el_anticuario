// GUARDADO: mete las piezas en la tabla "pieces" de PostgreSQL.
// Usa origenId para saber si una pieza ya existe: si existe la actualiza, si no la crea.
// Así el seed se puede repetir sin crear duplicados.
import Piece from "../models/Piece.js";

export async function guardarPiezas(piezas) {
    let creadas = 0;
    let actualizadas = 0;

    for (const pieza of piezas) {
        //¿ya existe una pieza con este origenId?
        const existente = await Piece.findOne({ where: { origenId: pieza.origenId } });

        if (existente) {
            await existente.update(pieza);
            actualizadas++;
        } else {
            await Piece.create(pieza);
            creadas++;
        }
    }
    console.log(`Piezas creadas: ${creadas} · actualizadas: ${actualizadas}`);
}