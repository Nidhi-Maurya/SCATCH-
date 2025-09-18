
const mongoose=require('mongoose');
const dbgr= require("debug")("developement:mongoose");
const config = require('config');
   
mongoose.connect(`${config.get("MONGODB_URL")}/scatch`).then(function(){
  dbgr("connected");
  

}).catch(function(err){
  dbgr(err);
})



module.exports= mongoose.connection;