import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import adminPiecesRoutes from "./routes/adminPieces.routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
    origin: process.env.CLIENT_ORIGIN
}));

app.use(express.json());
app.use("/api/auth", authRouter);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "El Anticuario API funcionando"
    });
});

// Rutas del panel de administración de piezas
app.use("/api/admin/pieces", adminPiecesRoutes);

async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("Conexión con PostgreSQL realizada correctamente");

        app.listen(PORT, (error) => {
            // En Express 5, si el puerto está ocupado, el error llega aquí
            if (error) {
                console.error(`No se pudo arrancar en el puerto ${PORT}:`, error.message);
                process.exit(1);
            }
            console.log(`Servidor escuchando en el puerto ${PORT}`);
        });

    } catch (error) {
        console.error("Error al iniciar el servidor:", error);
        process.exit(1);
    }
}

startServer();