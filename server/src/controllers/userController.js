const { User, Language, UserLanguage } = require('../models');

exports.getProfile = async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password_hash'] },
            include: {
                model: Language,
                through: { attributes: ['proficiency', 'type'] },
            },
        });

        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { full_name, bio, avatar_url } = req.body;

        // Build update object
        const updateFields = {};
        if (full_name) updateFields.full_name = full_name;
        if (bio) updateFields.bio = bio;
        if (avatar_url) updateFields.avatar_url = avatar_url;

        // Update User
        await User.update(updateFields, { where: { id: req.user.id } });

        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password_hash'] }
        });

        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.addLanguage = async (req, res) => {
    try {
        const { language_code, proficiency, type } = req.body;

        // Find or create Language (Assuming seed data exists, but we can auto-create for now)
        // Usually Language table is pre-populated. Here allows dynamic create.
        let language = await Language.findByPk(language_code);
        if (!language) {
            // For simplicity, create if strictly code doesn't exist? 
            // Or rely on user sending valid code.
            // We'll create simple placeholder if name provided, else error?
            // Assuming only code sent:
            language = await Language.create({ code: language_code, name: language_code });
        }

        const user = await User.findByPk(req.user.id);

        await user.addLanguage(language, { through: { proficiency, type } });

        res.json({ msg: 'Language added to profile' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
