import express from "express";
import { ENV } from "./lib/env.js";
const app=express();
console.log("Port : ",ENV.PORT);

app.get("/",(req,res)=>{
    res.status(200).json({msg:"Success from backend"})
})

app.listen(ENV.PORT,()=>console.log(f`server is running on port${ENV.PORT}`));
