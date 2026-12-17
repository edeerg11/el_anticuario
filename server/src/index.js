import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
    origin: process.env.CLIENT_ORIGIN
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        message: "El Anticuario API funcionando"
    });
});

async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("Conexión con PostgreSQL realizada correctamente");

        app.listen(PORT, () => {
            console.log(`Servidor escuchando en el puerto ${PORT}`);
        });

    } catch (error) {
        console.error("Error al iniciar el servidor:", error);
        process.exit(1);
    }
}

startServer();