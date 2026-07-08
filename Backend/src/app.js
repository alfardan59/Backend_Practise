// //Server creation

// const express = require("express");

// const app = express();
// app.use(express.json())

// const notes = [];

// /*title,description */
// /*POST /notes */
// app.post("/notes", (req, res) => {
// //   console.log(req.body);
//   notes.push(req.body)

//   res.status(201).json({
//     message:"note created successfully"
//   })
// });

// /*GET /notes */
// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"Notes fetched successfully",
//         notes : notes
//     })
// })

// /*DELETE /notes/:index*/
// app.delete("/notes/:index",(req,res)=>{
    
//     const idx=req.params.index /* 1 */
//     delete notes[idx]
//     res.status(200).json({
//         message:"Notes deleted successfully"
//     })
// })

// /*PATCH /notes/index */
// app.patch('/notes/:index',(req,res)=>{

//     const idx=req.params.index

//     const description=req.body.description //We are changing description

//     if (!notes[idx]) {
//         return res.status(404).json({
//             message: "Note not found"
//         });
//     }

//     notes[idx].description=description //Update the description

//     res.status(200).json({
//         message:"Description updated successfully!"
//     })
// })

// module.exports = app;


const express=require("express")
const noteModel=require("./models/note.model")

const app=express()
app.use(express.json()) //middleware

/*
C -> Create - POST  POST/ => Create a note
R -> Read - GET     GET/notes =>Get all notes
U -> Update - PATCH PATCH/:index => Update a note
D -> Delete - DELETE DELETE/:index => Delete a note
*/


app.post("/notes",async (req,res)=>{
    const data=req.body
    await noteModel.create({
        title:data.title,
        description: data.description
    })
    res.status(201).json({
        message:"Note created successfully"
    })
})

app.get("/notes",async(req,res)=>{
    const notes = await noteModel.find() //This will always return an array of objects
    // const notes = await noteModel.findOne({  //findOne returns object instead of array
    //     title:"test_title-4"
    // })

    res.status(200).json({
        message:"notes fetched successfully!",
        notes:notes
    })
})

app.delete("/notes/:id",async(req,res)=>{
    const id= req.params.id

    await noteModel.findOneAndDelete({
        _id:id
    })
    res.status(200).json({
        message:"Note Deleted Successfully!"
    })
})

app.patch("/notes/:id",async(req,res)=>{
    const id=req.params.id
    const description=req.body.description

    await noteModel.findOneAndUpdate({_id:id},{description:description})

    res.status(200).json({
        message:"Note Updated Successfully!"
    })
})

module.exports=app