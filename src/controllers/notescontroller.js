const express = require("express");
const app = express();
const notes = require("../models/notesmodel");

app.post("/addnote", async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(401).json({
        message: "Enter required field's",
      });
    }
    const data = new notes({
      title: title,
      description: description,
    });
    const response = await data.save();
    return res.status(201).json({
      message: "Notes Added",
      response: response,
    });
  } catch (ex) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
});

app.get("/getnotes", async (req, res) => {
  try {
    const data = await notes.find();
    if (!data) {
      return res.status(400).json({
        message: "No Data Found",
      });
    }
    return res.status(200).json({
      data: data,
    });
  } catch (ex) {
    return res.status(500).json({
      message: "internal server error",
    });
  }
});

app.get('/search',async(req,res)=>{
    try{
        const {query}=req.query;
        if(!query){
            return res.status(401).json({
                message:"Enter query to search"
            })
        }
        const data=await notes.find({
        brandName: { $regex: query, $options: "i" },
      })
      .populate("notes");
       
        return res.status(200).json({
            data:data
        })
    }
    catch(ex){
        console.log(ex);
        return res.status(500).json({
            message:"internal server error"
        })
    }
})


module.exports=app;