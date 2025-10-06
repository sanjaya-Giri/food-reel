const foodModel=require("../models/foodModel");
const { create } = require("../models/foodPartnerModel");
const storageService=require("../services/storageService")
const likeModel=require("../models/likesModel")
const saveModel=require("../models/saveModel")
const{v4:uuid}=require("uuid")


async function createFood(req, res) {
    try {
        

        if (!req.file || !req.file.buffer) {
           
            return res.status(400).json({ error: "No video file uploaded" });
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuid());

        

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPartner: req.foodPartner._id,
        });

      
        res.status(201).json({
            message: "Food created successfully",
            food: foodItem,
        });
    } catch (error) {
       
        res.status(500).json({ error: error.message || "Internal server error" });
    }
}

async function getFoodItem(req,res){
    const foodItems=await foodModel.find({})
    res.status(200).json({
        message:"food items fetched successfully",
        foodItems
    })
}

async function likeFood(req,res){
    const {foodId}=req.body;
    const userId=req.user;
    const isAlreadyLiked=await likeModel.findOne({user:user._id,food:foodId})

    if(isAlreadyLiked){
        await likeModel.deleteOne({user:user._id,food:foodId})

        await foodModel.findByIdAndUpdate(foodId,{$inc:{likeCount:-1}})

        return res.status(200).json({
            message:"food unliked successfully"
        })
    }

    const like=await likeModel.create({
        user:user._id,
        food:foodId
    })
    await foodModel.findByIdAndUpdate(foodId,{$inc:{likeCount:1}})

    res.status(201).json({
        message:"food liked successfully",
        like
    })

   
}

async function saveFood(req,res){
    const {foodId}=req.body;
    const userId=req.user;
    const isAlreadySaved=await saveModel.findOne({user:user._id,food:foodId})

    if(isAlreadySaved){
        await saveModel.deleteOne({user:user._id,food:foodId})

        return res.status(200).json({
            message:"food unsaved successfully"
        })
    }

    const save=await saveModel.create({
        user:user._id,
        food:foodId
    })
    res.status(201).json({
        message:"food saved successfully",
        save
    })
}


module.exports={
    createFood,
    getFoodItem,
    likeFood,
    saveFood
}