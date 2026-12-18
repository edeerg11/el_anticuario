import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const User = sequelize.define("User", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },

    externalId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        unique: true
    },

    name: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },

    email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },

    passwordHash: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    role: {
        type: DataTypes.ENUM("customer", "admin"),
        allowNull: false,
        defaultValue: "customer"
    },

    avatar: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: "users",
    timestamps: true,

    defaultScope: {
        attributes: {
            exclude: ["passwordHash"]
        }
    }
});

export default User;