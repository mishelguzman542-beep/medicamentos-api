const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Medicamento = sequelize.define(
    'Medicamento',
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        descripcion: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        
        precio: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false
        },
        stock: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        fechaCaducidad: {
            type: DataTypes.DATEONLY,
            allowNull: false
        }
    },
    {
        tableName: 'medicamentos',
        timestamps: false
    }
);

module.exports = Medicamento;