// FUENTE 2: artículos de la API externa DummyJSON.
// Los descarga por categoría y los convierte al formato del modelo Piece.
const DummyJSON_URL = "https://dummyjson.com/products/category";

//Categorias que importamos (se pueden añadir más aqui)
const CATEGORIAS = ["furniture", "home-decoration"];

// Convierte un producto de DummyJSON en una pieza para la base de datos
export function adaptarArticulo(producto) {
    return {
        titulo: producto.title,
        tipo: "articulo",
        descripcion: producto.description,
        historia: null, // DummyJSON no trae historia
        epoca: "Contemporáneo",  // ni época: son artículos modernos
        material: null,
        fotos: producto.images?.length ? producto.images : [producto.thumbnail],
        precio: Math.round(producto.price), // guardamos euros enteros, sin decimales
        modo: "directa",
        precioSalida: null,
        cierreSubasta: null,
        origenId: `dummy-${producto.id}` // identifica la pieza para no duplicarla
    };
}

// Pide los productos de cada categoría y devuelve la lista de piezas ya adaptadas
export async function pedirArticulosDummyJSON() {
    const piezas =  [];
    for (const categoria of CATEGORIAS) {
        const respuesta = await fetch(`${DummyJSON_URL}/${categoria}`);
        // Si la API falla, detenemos el seed con un mensaje claro
        if (!respuesta.ok) {
            throw new Error(`DummyJSON respondió ${respuesta.status} en la categoría ${categoria}`);
        }

        const datos = await respuesta.json();
        console.log(`Artículos de DummyJSON (${categoria}): ${datos.products.length}`);
        piezas.push(...datos.products.map(adaptarArticulo));
    }

    return piezas;
}
