const User = require('../models/userModel');
const bcrypt = require('bcrypt');

const authController = {
    register: async (req, res) => {
        try {
            const { name, email, password } = req.body;

            const userExists = await User.findOne({ email });
            if (userExists) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Email is already registered' 
                });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newUser = new User({
                name,
                email,
                password: hashedPassword
            });

            await newUser.save();

            res.status(201).json({ 
                success: true, 
                message: 'User registered successfully!' 
            });

        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: 'Server error', 
                error: error.message 
            });
        }
    }
};

module.exports = authController;