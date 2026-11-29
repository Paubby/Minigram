import db from '../database/database.js';

//create post
export const createPost = (req, res) => {
    if(!req.file){
        return res.status(400).send('No se ha subido ninguna imagen');
    }

    const {caption} = req.body;
    const usuario = req.cookies.username;

    //consutamos el user id del usuario q esta creando el post 
    const user = db.prepare('select * from users where username = ?').get(usuario);
    if (!user) return res.redirect('/auth/login');

    //guardamos el post en la base de datos
    const insertPost = db.prepare('INSERT INTO posts (user_id, caption, image_filename) VALUES (?, ?, ?)');
    insertPost.run(user.id, caption, req.file.filename);

    // volvemos al feed para ver el post nuevo
    res.redirect('/post/feet');
}
