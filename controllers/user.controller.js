import { User } from "../models/user.model.js";


export const addUser = async (req, res) => {
    const {  first_name, last_name, email, password, age, date_of_birth,gender } = req.body;

    // const existingUser = await User.findOne({ email });

    // if (existingUser) {
    //     return res.status(400).json({ message: "User with this email already exists" })
    // }
    if (age < 18) {
        return res.status(400).json({ message: "User must be at least 18 year old" })
    }
    if (password.length < 8) {
        return res.status(400).json({ message: "password must be at least 8 characters long" })
    }

    const newUser = new User({
        first_name,
        last_name,
        email,
        password,
        age,
        date_of_birth
    });

    try {
        // await newUser.save();
        res.status(201).json({ message: "User created successfully" })
    } catch (error) {
        res.status(500).json({ message: "error creating user" })
    }
}