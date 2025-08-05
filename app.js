import cors from 'cors';
import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { test } from './backend/controllers/empleados.model.js';

dotenv.config();
mongoose.connect(process.env.urlBD,)
.then(() =>  {
    console.log("funciona la BD");
})
.catch((error) => {
    console.log("algo fallo en la BD")
})

const app = express();
app.use(cors());
app.listen(4000, () => {
    console.log("escuchando al servidor");
})

test();
