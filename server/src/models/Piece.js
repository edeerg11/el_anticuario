import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Piece = sequelize.define("Piece", {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
      // "antiguedad" (nuestro JSON) y "articulo" (DummyJSON)
    tipo: {
        type: DataTypes.ENUM("antiguedad", "articulo"),
        allowNull: false,
        defaultValue: "antiguedad"
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    historia: {
        type: DataTypes.TEXT
    },
    epoca: {
        type: DataTypes.STRING
    },
    material: {
        type: DataTypes.STRING
    },
    fotos: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: []
    },
    precio: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: { min: 0 }
    },
    modo: {
        type: DataTypes.ENUM("directa", "subasta"),
        allowNull: false,
        defaultValue: "directa"
    },
    estado: {
        type: DataTypes.ENUM("disponible", "vendida"),
        allowNull: false,
        defaultValue: "disponible"
    },
    precioSalida: {
        type: DataTypes.INTEGER
    },
    cierreSubasta: {
        type: DataTypes.DATE
    },
    origenId: {
        type: DataTypes.STRING,
        unique: true
    }
}, {
    tableName: "pieces"
});

export default Piece;