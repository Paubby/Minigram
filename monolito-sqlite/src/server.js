import express from 'express';
import bcrypt from 'bcrypt';
import db from './database/database.js';
import './database/init.js';   // crea las tablas si no existen (idempotente)
import cookieParser from 'cookie-parser';
import  mainRouter from './routers/main.route.js';
import authRouter from './routers/auth.router.js';
import postRouter from './routers/post.router.js';
import { addUserToLocals } from './middlewares/auth.js';
import likesRouter from './routers/likes.router.js';
import commentsRouter from './routers/comment.router.js';

const app = express()
const port = 3000

app.set('view engine', 'ejs');
app.set('views', './src/views');
app.use(express.urlencoded({ extended: true}))
app.use(express.json());
app.use(cookieParser());
app.use(addUserToLocals);

app.use('/uploads', express.static('uploads')); //imágenes subidas
app.use('/', mainRouter); //Rutas de la ap
app.use('/auth', authRouter); //Rutas de autenticacion
app.use('/post', postRouter); //Rutas de post
app.use('/like', likesRouter); //RUtas de likes
app.use('/comment', commentsRouter); //Rutas de comentarios


app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`)
})
