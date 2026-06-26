import express from 'express';
import cors from 'cors';
import 'dotenv/config.js';

import router from "./routes/index.js"

const app = express();
const port = process.env.PORT

app.use(cors());
app.use(express.json())

app.use("/", router)

app.get("/",(req,res)=>{
   res.status(201).json({
    message:"Welcome",
    date: new Date()
   })

})

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);   
})