const UserModel = require("../models/user.model");
const userModel = require("../models/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = (async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        res.status(400)
        throw new Error("All fields are mandtory")
    }
    const userAvailable = await userModel.findOne({ email })
    if (userAvailable) {
        res.status(400)
        throw new Error("User already register")
    }
    //  hash password
    const hashedPassword = await bcrypt.hash(password, 10)
    console.log("____", hashedPassword)
    const user = await UserModel.create({
        username,
        email,
        password: hashedPassword
    })
    console.log(`user created ${user}`)
    if (user) {
        res.status(200).json({ _id: user.id, email: user.email })
    } else {
        res.status(400);
        throw new Error("User data us not valid")
    }
    res.json({
        message: "Register the user"
    })
})

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const user = await userModel.findOne({ email });

    // compare password with hashedPassword
    if (user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign(
            {
                user: {
                    username: user.username,
                    email: user.email,
                    id: user.id,
                },
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: "1m" }
        );

        return res.status(200).json({
            message: "User login successful",
            accessToken,
        });
    } else {
        res.status(401);
        throw new Error("Invalid email or password");
    }
};


const current = (async (req, res) => {
    res.json({
        message: "current the information"
    })
})

module.exports = {
    registerUser,
    loginUser,
    current
}