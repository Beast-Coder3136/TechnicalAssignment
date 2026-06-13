import express from 'express' ;
import dotenv from 'dotenv' ;
dotenv.config()
import eventRoute from './routes/eventRoutes.js'
import cors from 'cors' ;
import { connectDB } from './lib/db.js';
const app = express()
app.use(express.json())
app.use(cors({
  origin : ["http://localhost:5173","https://technical-assignment-rosy.vercel.app"],
  credentials : true 
}))

app.use("/api/events",eventRoute) ;


const port = process.env.PORT || 8000 ;
await connectDB() ;
app.listen( port , ()=>{
  console.log("Server is running on port "+port)
})


