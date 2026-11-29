import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import db from '../database/database.js';
import { switchLikes, contLikes, leDiLike } from '../services/likes.service.js';

const likesRouter = Router();

// Aquí iran los metodos

// Devuelve contador de likes
likesRouter.get('/count/:postId', isAuth, contLikes);

// nos permite cambiar el esta de like para un post especifico
likesRouter.post('/switch-like/:postId', isAuth, switchLikes);

// nos devuelve si el usuario acutal le ha dado like
likesRouter.get('/doILike/:postId', isAuth, leDiLike);

export default likesRouter;