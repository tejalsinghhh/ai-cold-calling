import User from "../models/user.model.js";

/*
REGISTER USER
POST /api/v1/auth/register
*/

export const register = async (req, res) => {

try {

const { name, email, password } = req.body;

if(!name || !email || !password){
return res.status(400).json({
message: "All fields are required"
});
}

const existingUser = await User.findOne({ email });

if(existingUser){
return res.status(400).json({
message: "User already exists"
});
}

const user = await User.create({
name,
email,
password
});

res.status(201).json({
message: "User registered successfully",
user
});

} catch (error) {

res.status(500).json({
error: error.message
});

}

};


/*
LOGIN USER
POST /api/v1/auth/login
*/

export const login = async (req, res) => {

try {

const { email, password } = req.body;

if(!email || !password){
return res.status(400).json({
message: "Email and password required"
});
}

const user = await User.findOne({ email });

if(!user){
return res.status(404).json({
message: "User not found"
});
}

if(user.password !== password){
return res.status(400).json({
message: "Invalid credentials"
});
}

res.status(200).json({
message: "Login successful",
user
});

} catch (error) {

res.status(500).json({
error: error.message
});

}

};