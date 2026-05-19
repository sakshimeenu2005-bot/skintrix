const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req,res)=>{
    res.send("Skintrix Backend Running 🚀");
});

app.post("/login",(req,res)=>{

    const {email, skinType} = req.body;

    if(!email || !skinType){
        return res.json({message:"Missing data"});
    }

    res.json({
        message:"Login successful",
        user:{
            email:email,
            skinType:skinType
        }
    });

});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});