import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import { createPost, feed, deletePost } from '../services/post.service.js';
import { upload } from '../middlewares/upload.js';

export const postRouter = Router();

//crear post
postRouter.get('/create-post', isAuth, (req, res) => {
    res.render('posts/create-post');
});

postRouter.post('/create-post', isAuth, upload.single('image'), createPost);

// visualizar el feed de posts
postRouter.get('/feed', isAuth, feed);

// eliminar post (el servicio comprueba que el post es del usuario)
postRouter.delete('/delete-post/:id', isAuth, deletePost);

export default postRouter;
