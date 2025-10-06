const express=require("express");
const foodPartnerController=require("../controllers/foodPartnerController")
const authMiddleware=require("../middlewares/authMiddlewares")

const router=express.Router();


router.get("/:id",
    authMiddleware.authUserMiddleware,
    foodPartnerController.getFoodPartnerById)

module.exports=router;