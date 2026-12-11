const express = require("express");
const router = express.Router();
const Student = require("../models/student");
router.post("/add", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();
        res.status(201).json({
            message: "Student added successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});
router.get("/all",async(req,res)=>{
    try{
        const students=await Student.find();
        res.json(students);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
});
router.put("/update/:id",async (req,res)=>
{
    try{
        const student=await 
        Student.findByIdAndUpdate(
            req.params.id,req.body,{
                new:true,runValidators:true
            }
        );
        if(!student)
        {
            return 
            res.status(404).json({message:"Student Not Found"});
        }
        res.json({message:"student Updated Successfully",student});
    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});
router.delete("/delete/:id",async(req,res)=>{
    try{
        const student=await
        Student.findByIdAndDelete(req.params.id);
        if(!student){
            returnres.status(404).json({message:"Students Not Found"});
        }
        res.json({message:"Student Delete"});
    }
        catch(error){

        res.status(404).json({message:error.message});
    }
});
module.exports=router;