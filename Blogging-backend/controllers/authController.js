const User = require('../models/User');
const bcrypt = require('bcryptjs');

const RegisterUser = async (req , res) =>{
    try{
         const {name,email,password} = req.body;

         const exists = await User.findOne({ email })

         if(exists){
            return res.status(400).json({
                mesasge: "User already exists"
            })
         }

         const hashedPassword = await bcrypt.hash(password,10);

         const user = await User.create({

             name,
             email,
             password:hashedPassword,
            }
            )
            return res.status(201).json(user)
    }
    catch(error){
        res.status(500).json(error);
    }
}
module.exports = {RegisterUser};