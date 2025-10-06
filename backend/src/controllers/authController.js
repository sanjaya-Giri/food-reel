const userModel=require("../models/userModel")
const foodPartnerModel=require("../models/foodPartnerModel")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")


module.exports.registerUser=async function registerUser(req,res){
    const{fullName,email,password}=req.body;

    const isUserAlreadyExists=await userModel.findOne({email})
    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"user already eists"
        })
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const user=await userModel.create({
        fullName,
        email,
        password:hashedPassword
    })
    const token=jwt.sign({
        id:user._id
    },process.env.JWT_SECRET)
    res.cookie("token",token)
    res.status(201).json({
        message:"user login successfully",
        user:{
            _id:user._id,
            email:user.email,
            fullName:user.fullName
        }
    })
}
module.exports.loginUser=async function loginUser(req,res){
    const {email,password}=req.body;

    const user=await userModel.findOne({email})
    if(!user){
       return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,user.password);

    if(!isPasswordValid){
         res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token=jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)
    res.cookie("token",token)

    res.status(200).json({
        message:"user login successfully"
    })
}
module.exports.logoutUser=async function logoutUser(req,res){
    res.clearCookie('token');
    res.status(200).json({
        message:"user logout successfully"
    })
}
module.exports.registerFoodPartner=async function registerFoodPartner(req,res){
    const{name,email,password,phone,address,contactName}=req.body;
    const isAccountAlreadyExist=await foodPartnerModel.findOne({email})

    if(isAccountAlreadyExist){
       return res.status(400).json({
            message:"food partner account already exists"
        })
    }

    const hashedPassword=await bcrypt.hash(password,10)
    const foodPartner=await foodPartnerModel.create({
        name,
        email,
        password:hashedPassword,
        phone,
        address,
        contactName
    })

    const token=jwt.sign({
        id:foodPartner._id,
    },process.env.JWT_SECRET)
    res.cookie("token",token)
    res.status(201).json({
        message:"foodpartner account created successfully"
    })
}

module.exports.loginFoodPartner=async function loginFoodPartner(req,res){
    const {email,password}=req.body;
    const foodPartner=await foodPartnerModel.findOne({email})

    if(!foodPartner){
        return req.status(400).json({
            message:"Invslid email or password"
        })
    }
    const isPasswordValid=await bcrypt.compare(password,foodPartner.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    const token =jwt.sign({
        id:foodPartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"food partner logged in successfully"
    })
}

module.exports.logoutFoodPartner=async function loginFoodPartner(req,res){
    res.clearCookie("token");
    res.status(200).json({
        message:"user logout successfully"
    })
}