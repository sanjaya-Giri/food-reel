const express=require("express");
const foodController=require("../controllers/foodController")
const authMiddleware=require("../middlewares/authMiddlewares")
const router=express.Router();
const multer=require("multer");

const upload=multer({
    storage:multer.memoryStorage(),
})

router.post('/',authMiddleware.authFoodPartnerMiddleware,
    upload.single("video"),
    foodController.createFood)

router.get("/",
    authMiddleware.authUserMiddleware,
    foodController.getFoodItem
)

router.post("/like",authMiddleware.authUserMiddleware,
    foodController.likeFood)

router.post("/save",authMiddleware.authUserMiddleware,
    foodController.saveFood)
module.exports=router;