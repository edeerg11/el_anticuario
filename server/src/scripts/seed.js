// SEED: llena la base de datos con las piezas iniciales.
// Uso: npm run seed (desde la carpeta server, con Docker en marcha).
// Se puede ejecutar varias veces: no duplica piezas, las actualiza.
import sequelize from "../config/db.js";
import Piece from "../models/Piece.js";
import { leerAntiguedades } from "../seed/antiguedades.js";
import { pedirArticulosDummyJSON } from "../seed/dummyjson.js";
import { guardarPiezas } from "../seed/guardarPiezas.js";

async function seed() {
    try {
        // 1. Conectar con PostgreSQL
        await sequelize.authenticate();
        console.log("Conectando a PostgreSQL");

        // 2. Crear la tabla "pieces" si todavía no existe
        await Piece.sync();

        // 3. Recoger las piezas de las dos fuentes
        const antiguedades = await leerAntiguedades();
        const articulos = await pedirArticulosDummyJSON();

        // 4. Guardarlas todas en la base de datos
        await guardarPiezas([...antiguedades, ...articulos]);

        console.log("Seed completado ✔");

    }catch(error) {
        console.error("Error en el seed:", error.message);
        process.exitCode = 1; // indica que el script terminó con error

    } finally {
        //Cerrar la conexión siempre haya ido todo bien o mal
        await sequelize.close();
    }
}

seed();



