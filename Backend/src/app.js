import express from 'express'
import cookieParser from "cookie-parser";
import cors from 'cors'
import { userRouter } from './routes/user.routes.js';


export const app = express()


app.use('/api/v1/users', userRouter)