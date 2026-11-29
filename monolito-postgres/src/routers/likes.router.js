import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import { switchLike, countLikes, doILike } from '../services/likes.service.js';

const likesRouter = Router();

// Aquí iran los metodos

// Devuelve contador de likes
likesRouter.get('/count/:postId', isAuth, countLikes);

// nos permite cambiar el esta de like para un post especifico
likesRouter.post('/switch-like/:postId', isAuth, switchLike);

// nos devuelve si el usuario acutal le ha dado like
likesRouter.get('/doILike/:postId', isAuth, doILike);

export default likesRouter;
