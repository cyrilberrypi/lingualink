const { User, Connection, Language } = require('../models');
const { Op } = require('sequelize');

exports.getPotentalMatches = async (req, res) => {
    try {
        // Logic to find users who teach languages current user wants to learn?
        // For simplicity: Return all users except self for now.
        const users = await User.findAll({
            where: {
                id: { [Op.ne]: req.user.id }
            },
            attributes: { exclude: ['password_hash'] }
        });
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.sendRequest = async (req, res) => {
    try {
        const { receiverId } = req.body;

        // Check if connection exists
        const existing = await Connection.findOne({
            where: {
                [Op.or]: [
                    { requesterId: req.user.id, receiverId: receiverId },
                    { requesterId: receiverId, receiverId: req.user.id }
                ]
            }
        });

        if (existing) {
            return res.status(400).json({ msg: 'Connection request already exists' });
        }

        const newConnection = await Connection.create({
            requesterId: req.user.id,
            receiverId: receiverId,
            status: 'Pending'
        });

        res.json(newConnection);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.acceptRequest = async (req, res) => {
    try {
        const { connectionId } = req.body;

        const connection = await Connection.findByPk(connectionId);

        if (!connection) {
            return res.status(404).json({ msg: 'Connection not found' });
        }

        // Verify receiver is the current user
        if (connection.receiverId !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        connection.status = 'Accepted';
        await connection.save();

        res.json(connection);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.getConnections = async (req, res) => {
    try {
        const connections = await Connection.findAll({
            where: {
                [Op.or]: [
                    { requesterId: req.user.id },
                    { receiverId: req.user.id }
                ],
                status: 'Accepted'
            },
            include: [
                { model: User, as: 'Requester', attributes: ['id', 'full_name'] },
                { model: User, as: 'Receiver', attributes: ['id', 'full_name'] }
            ]
        });
        res.json(connections);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
