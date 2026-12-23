// FUENTE 1: antigüedades de nuestro propio archivo JSON.
//Lee src/data/antiguedades.json y convierte cada antigüedad al formato del modelo
import { readFile } from "node:fs/promises";

// Ruta del JSON, relativa a este archivo
const RUTA_ANTIGUEDADES = new URL("../data/antiguedades.json", import.meta.url);
const UN_DIA = 24 * 60 * 60 * 1000; // en milisegundos

// Convierte una antigüedad del JSON en una pieza para la base de datos
export function adaptarAntiguedad(antiguedad){
    const pieza = {
        titulo: antiguedad.titulo,
        tipo: "antiguedad",
        descripcion: antiguedad.descripcion,
        historia: antiguedad.historia,
        epoca: antiguedad.epoca,
        material: antiguedad.material,
        fotos: antiguedad.fotos || [],
        precio: antiguedad.precio,
        modo: "directa",
        precioSalida: null,
        cierreSalida: null,
        origenId: `json-${antiguedad.id}` //identifica la pieza para no duplicarla

    };
  // Si en el JSON trae datos de subasta, la pieza sale a subasta.
  // El cierre se calcula desde hoy para que nunca esté caducada.
    if (antiguedad.subasta) {
        pieza.modo = "subasta";
        pieza.precioSalida = antiguedad.subasta.precioSalida;
        pieza.cierresubasta = new Date(Date.now() + antiguedad.subasta.diasHastaCierre * UN_DIA);

    }

    return pieza;
}

//Lee el archivo JSON y devuelve la lista de piezas ya adaptadas
export async function leerAntiguedades() {
    try{
        const texto = await readFile(RUTA_ANTIGUEDADES, "utf-8");
        const datos = JSON.parse(texto);

        // Acepta una lista [ ... ] o el formato de json-server { "antiguedades": [ ... ] }
        const lista = Array.isArray(datos) ? datos : datos.antiguedades;

        console.log(`Antigüedades leídas del JSON: ${lista.length}`);
        return lista.map(adaptarAntiguedad);
    } catch(error) {
        // Si el archivo no existe, seguimos solo con DummyJSON
        if (error.code === "ENOENT") {
            console.log("Aviso: no existe src/data/antiguedades.json. Se importa solo DummyJSON.");
            return [];
        }
        // Cualquier otro error (por ejemplo, JSON mal escrito) detiene el seed
        throw error;
    }
}

