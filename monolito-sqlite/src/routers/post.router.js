import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import {createPost} from '../services/post.service.js';
import { upload } from '../middlewares/upload.js';
import db from '../database/database.js';

export const postRouter = Router();

//crear post
postRouter.get('/create-post', isAuth, (req, res) => {
    res.render('posts/create-post');
});

postRouter.post('/create-post', isAuth, upload.single('image'), createPost);

// visualizar post

postRouter.get('/feet', isAuth, (req, res) => {
       const posts = db.prepare(`
      SELECT posts.id, posts.caption, posts.image_filename, users.username
      FROM posts
      INNER JOIN users ON posts.user_id = users.id
      ORDER BY posts.id DESC LIMIT 20
   `).all();
    res.render('posts/feet', { posts });
});



postRouter.get('/delete-post/:id', isAuth, (req, res) => {
   // aseguramos de que el post pertenece al usuario que lo esta eliminando
   const {id} = req.params;
   //para leer el usuario de la cookie de sesion, necesitamos el middleware
   const username = req.cookies.username;
   const user = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
   if (!user) return res.redirect('/auth/login');

   const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
   if (!post) {
      return res.status(404).send('Post no encontrado');
   }
   // solo puedes borrar tus propios posts
   if (post.user_id !== user.id) {
      return res.status(403).send('No autorizado');
   }

   // los likes y comentarios caen solos: la tabla likes no tiene FK con ON DELETE
   // CASCADE, asi que los borramos explicitamente dentro de una transaccion
   db.transaction(() => {
      db.prepare('DELETE FROM likes WHERE post_id = ?').run(id);
      db.prepare('DELETE FROM comments WHERE post_id = ?').run(id);
      db.prepare('DELETE FROM posts WHERE id = ?').run(id);
   })();

   res.redirect('/post/feet');
});

export default postRouter;
