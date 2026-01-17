const { Message, Connection, User } = require('../models');

exports.sendMessage = async (req, res) => {
    try {
        const { connectionId, content } = req.body;

        // Verify connection exists and user is part of it
        const connection = await Connection.findByPk(connectionId);
        if (!connection) {
            return res.status(404).json({ msg: 'Connection not found' });
        }

        if (connection.requesterId !== req.user.id && connection.receiverId !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const message = await Message.create({
            connectionId,
            senderId: req.user.id,
            content
        });

        // Populate sender info for return
        const fullMessage = await Message.findByPk(message.id, {
            include: [{ model: User, as: 'Sender', attributes: ['id', 'full_name'] }]
        });

        res.json(fullMessage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getMessages = async (req, res) => {
    try {
        const { connectionId } = req.params;

        // Verify connection exists and user is part of it
        const connection = await Connection.findByPk(connectionId);
        if (!connection) {
            return res.status(404).json({ msg: 'Connection not found' });
        }

        if (connection.requesterId !== req.user.id && connection.receiverId !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const messages = await Message.findAll({
            where: { connectionId },
            order: [['createdAt', 'ASC']],
            include: [{ model: User, as: 'Sender', attributes: ['id', 'full_name'] }]
        });

        res.json(messages);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
