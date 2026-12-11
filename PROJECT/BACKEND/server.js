import express from "express"
import cors from "cors"
// import  employee from "./db.js"
const app=express()
app.use(express.json())
const port=7000
app.get("/",(req,res)=>{
    console.log("Hello world")
})
app.get("/api/employees",(req,res)=>{
    console.log("Hello world");
    res.end(`Hello worrld`);
})
app.post("/",(req,res)=>{

})

app.put("/",(req,res)=>{

})
app.listen(port,()=>{
    console.log(`Server running on ${port}`)
})
