const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validation simple
        if(!username || !email || !password){
            return res.status(400).json({
                message:"All fields are required"
            });
        }

        // Vérifier si email existe déjà
        const existingUser = await User.findOne({email});

        if(existingUser){

            return res.status(400).json({
                message:"Email already exists"
            });

        }

        // Hash du mot de passe
        const hashedPassword = await bcrypt.hash(password,10);

        // Création utilisateur
        const user = await User.create({
            username,
            email,
            password:hashedPassword

        });
        res.status(201).json({
            message:"User registered successfully",
            user:{
                username:user.username,
                email:user.email
            }
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};

// LOGIN
exports.login = async(req,res)=>{

    try{
        const {email,password}=req.body;
        // chercher utilisateur

        const user = await User.findOne({email});
        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }
        // comparer password
        const passwordMatch =
        await bcrypt.compare(password,user.password);
        if(!passwordMatch){
            return res.status(400).json({
                message:"Invalid password"
            });

        }
        // création du token
        const token = jwt.sign({
                id:user._id,
                email:user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"1h"
            });
            
        res.json({
            message:"Login successful",
            token:token
        });
    }catch(error){
        res.status(500).json({
            message:error.message
        });
    }
};