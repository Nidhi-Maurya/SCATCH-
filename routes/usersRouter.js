const express= require('express');
const router= express.Router();

router.get("/",function(req,res){
  res.send("hey123");
})




module.exports=router;