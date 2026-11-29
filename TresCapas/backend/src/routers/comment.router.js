import { isAuth } from '../middlewares/auth.js';
import db from '../database/database.js';
import { Router } from 'express';
import { listComments, createComment, deleteComment } from '../services/comments.service.js';

const commentsRouter = Router();

// nos devuelve todos los comentarios de un post especifico
commentsRouter.get('/list/:postId', isAuth, listComments);


// nos permite crear un comentario para post especifico
commentsRouter.post('/createPost/:postId', isAuth, createComment);


// eliminar un comentario espacifico
commentsRouter.delete('/delete/:commentId', isAuth, deleteComment);

export default commentsRouter;