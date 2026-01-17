const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const UserLanguage = sequelize.define('UserLanguage', {
    proficiency: {
        type: DataTypes.ENUM,
        values: ['Beginner', 'Intermediate', 'Advanced', 'Native'],
        allowNull: false,
    },
    type: {
        type: DataTypes.ENUM,
        values: ['Learner', 'Teacher'],
        allowNull: false,
    },
});

module.exports = UserLanguage;
