const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Connection = sequelize.define('Connection', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    status: {
        type: DataTypes.ENUM,
        values: ['Pending', 'Accepted', 'Rejected'],
        defaultValue: 'Pending',
        allowNull: false,
    },
});

module.exports = Connection;
