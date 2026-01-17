const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Language = sequelize.define('Language', {
    code: {
        type: DataTypes.STRING,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

module.exports = Language;
