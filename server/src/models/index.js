const User = require('./User');
const Language = require('./Language');
const UserLanguage = require('./UserLanguage');
const Connection = require('./Connection');

// Associations
User.belongsToMany(Language, { through: UserLanguage, foreignKey: 'userId' });
Language.belongsToMany(User, { through: UserLanguage, foreignKey: 'languageCode' });

User.belongsToMany(User, {
    as: 'Connections',
    through: Connection,
    foreignKey: 'requesterId',
    otherKey: 'receiverId'
});

// Explicit associations for simpler querying if needed
Connection.belongsTo(User, { as: 'Requester', foreignKey: 'requesterId' });
Connection.belongsTo(User, { as: 'Receiver', foreignKey: 'receiverId' });

Connection.hasMany(Message, { foreignKey: 'connectionId' });
Message.belongsTo(Connection, { foreignKey: 'connectionId' });
User.hasMany(Message, { foreignKey: 'senderId' });
Message.belongsTo(User, { as: 'Sender', foreignKey: 'senderId' });

module.exports = {
    User,
    Language,
    UserLanguage,
    Connection,
    Message,
};
