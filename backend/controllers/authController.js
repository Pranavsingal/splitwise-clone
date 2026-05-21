const User = require("../models/User.js");
const jwt = require("jsonwebtoken");

// GENERATE TOKEN

const generateToken = (id) => {

    return jwt.sign(

        { id },

        process.env.JWT_SECRET,

        {
            expiresIn: "7d"
        }
    );
};

// REGISTER

const registerUser = async (
    req,
    res
) => {

    try {

        const {
            name,
            email,
            userId
        } = req.body;

        // CHECK USER

        const existingUser =
            await User.findOne({
                $or: [{ email }, { userId }]
            });

        if (existingUser) {

            return res.status(400).json({

                message:
                    "Email or User ID already exists"
            });
        }

        // CREATE USER

        const user =
            await User.create({

                name,
                email,
                userId
            });

        // TOKEN

        const token =
            generateToken(user._id);

        res.status(201).json({

            _id: user._id,

            name: user.name,

            email: user.email,

            userId: user.userId,

            token
        });

    } catch (error) {

        res.status(500).json({

            message: error.message
        });
    }
};

// LOGIN

const loginUser = async (
    req,
    res
) => {

    try {

        const { identifier } = req.body;

        // FIND USER BY EMAIL OR USER ID

        const query =
            identifier.includes("@")
                ? { email: identifier }
                : { userId: identifier };

        const user =
            await User.findOne(query);

        if (!user) {

            return res.status(400).json({

                message:
                    "User not found"
            });
        }

        // TOKEN

        const token =
            generateToken(user._id);

        res.status(200).json({

            _id: user._id,

            name: user.name,

            email: user.email,

            userId: user.userId,

            token
        });

    } catch (error) {

        res.status(500).json({

            message: error.message
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};