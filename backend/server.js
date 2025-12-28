import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import authRouter from './route/auth.router.js';
import cookieParser from 'cookie-parser';
import connectDB from './db/database.js';


const app = express();
dotenv.config();
connectDB();

app.use(cors({
    origin:[process.env.FRONTEND_URL],
    methods:["POST","GET","PUT","PATCH","DELETE"],
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())


//app.get("/",(req,res) =>{
    //res.send('api working...kauahsk')
//})
app.use("/api/auth", authRouter)


const port = process.env.PORT || 2000;



app.listen(port,() =>{
    console.log(`server run at http://localhost${port}`)
})