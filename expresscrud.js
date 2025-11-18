const express = require("express")

const app = express()
app.use(express.json())
app.use(express.urlencoded({ extended : true}))

const Sdata = [
    {
        id : 1,
        name : "Sujal soni",
        profession : "Full-Stack Devloper",
        experience : 3
    },
    {
        id : 2,
        name : "Sahil soni",
        profession : "Graphic Designer",
        experience : 1
    }
]

app.get('/show', (req,res)=>{
    res.send(Sdata)
})
app.get('/show/:id', (req,res)=>{
    const id = parseInt(req.params.id)
    const stid = Sdata.find((e)=> e.id == id)
    if(!stid){
        return res.status(404).json({message : "Data not found"})
    }
    res.status(201).json({message : "Data get successfully", data : stid})
})

app.post('/post', (req,res)=>{
    const { name , profession,experience} = req.body
    const stdata = {
        id : Sdata.length + 1,
        name,
        profession,
        experience : parseInt(experience)
    }
    Sdata.push(stdata)
    res.status(201).json({ message : "posted successfully", data : stdata})
})

app.put('/put/:id', (req,res)=>{
    const id = parseInt(req.params.id)
    const stid = Sdata.findIndex((e)=> e.id === id)
    const { name , profession ,experience} = req.body
    if(stid === -1){
        return res.status(404).json({message : "not found "})
    }
    const stdata = {
        id : stid,
        name,
        profession,
       experience
    }
    Sdata[stid] = stdata

    res.status(201).json({message : "data updated successfully", data : stdata})
    
})

app.delete("/delete/:id", (req,res)=>{
    const id = parseInt(req.params.id)
    const sid = Sdata.findIndex((e)=> e.id === id)
    if(sid === -1){
        res.status(404).json({message : "data not found"})
    }

    Sdata.splice(sid,1)
    res.status(201).json({message : "data deleted successfullly"})
})

app.listen(5000, ()=>{
    console.log("Server is working fine");
    
})