import express from 'express';
import dotenv from 'dotenv';
import contactRouter from "./routes/contactRouter.js";

dotenv.config();
const app = express();

app.use("/api/contacts", contactRouter);

app.get("/api/contacts/:id",(req, res)=>{
       res.send(`Hello World ${req.params.id}`);
})
app.post("/api/contacts",(req, res)=>{
       res.send("Hello World");
})
app.put("/api/contacts/:id",(req,res)=>{
       res.send("Update world");
})
app.delete("/api/contacts/:id",(req,res)=>{
       res.send("Delete world");
})

const port=process.env.PORT || 5000;
app.listen(port , () =>{
       console.log(`Server is running on port ${port}`);
}
)