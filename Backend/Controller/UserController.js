const User = require('../Models/UserModel');
const { generateToken } = require('../Midleware/AuthMilderware');

const CreateUser = async (req, res) => {
    try {
        const { name, email, mobile, password, address, city, state, pincode } = req.body;
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        // Validation
        if (!email || !mobile || !password) {
            return res.status(400).json({ error: 'Email, mobile and password are required' });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ 
            where: { 
                [require('sequelize').Op.or]: [{ mobile }, { email }]
            } 
        });
        
        if (existingUser) {
            return res.status(409).json({ error: 'User with this email or mobile already exists' });
        }

        // Create new user
        const newUser = await User.create({
            name,
            email,
            mobile,
            password, // In production, use bcrypt to hash passwords
            image: imagePath,
            address,
            city,
            state,
            pincode,
        });

        const token = generateToken(newUser);

        res.status(201).json({ 
            message: 'User created successfully', 
            user: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                mobile: newUser.mobile,
            }, 
            token 
        });
    }
    catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ error: error.message });
    }
}


const GetAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: { exclude: ['password'] }
        });
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }   
};

const DeleteUser = async (req, res) => {
    try{
        const user = await User.findByPk(req.params.id);
        if(user){
            await user.destroy();
            res.status(200).json({message: 'User deleted successfully'});
        }
        else{
            res.status(404).json({error: 'User not found'});
        }
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
};


const LoginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required' });
        }

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        else if (user.password !== password) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        else{
            const token = generateToken(user);
            res.status(200).json({ 
                message: 'Login successful', 
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    mobile: user.mobile,
                },
                token 
            });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = { CreateUser, GetAllUsers, DeleteUser, LoginUser };

