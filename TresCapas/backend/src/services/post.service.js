import db from '../database/database.js';

//crear post
export const createPost = async (req, res) => {
    if (!req.file) {
        return res.status(400).send('No se ha subido ninguna imagen');
    }

    const { caption } = req.body;
    const usuario = req.user.username;

    //consultamos el user id del usuario q esta creando el post
    const sentenciaUser = 'SELECT * FROM users WHERE username = $1';
    const valoresUser = [usuario];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];

    if (!user) return res.redirect('/auth/login');
    const userId = user.id;

    //guardamos el post en la base de datos
    const sentenciaInsert = 'INSERT INTO posts (user_id, caption, image_filename) VALUES ($1, $2, $3)';
    const valoresInsert = [userId, caption, req.file.filename];
    await db.query(sentenciaInsert, valoresInsert);

    res.json({ ok: true });
}

const feed = async (req, res) => {
    const sentencia = `
        SELECT posts.id, posts.caption, posts.image_filename, users.username, users.avatar_filename
        FROM posts
        INNER JOIN users ON posts.user_id = users.id
        ORDER BY posts.id DESC LIMIT 20
    `;
    const result = await db.query(sentencia);
    const posts = result.rows;

    // res.render('posts/feet', { posts });
    res.json(posts)
}

const deletePost = async (req, res) => {
    const { id } = req.params;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [req.user.username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.status(401).json({ error: 'No autenticado' });

    const sentenciaPost = 'SELECT * FROM posts WHERE id = $1';
    const valoresPost = [id];
    const resultPost = await db.query(sentenciaPost, valoresPost);
    const post = resultPost.rows[0];
    if (!post) return res.status(404).json({ error: 'Post no encontrado' });
    if (post.user_id !== user.id) return res.status(403).json({ error: 'No autorizado' });

    // en postgres la transaccion se hace con un cliente dedicado
    const client = await db.connect();
    try {
        await client.query('BEGIN');
        await client.query('DELETE FROM comments WHERE post_id = $1', [id]);
        await client.query('DELETE FROM likes WHERE post_id = $1', [id]);
        await client.query('DELETE FROM posts WHERE id = $1', [id]);
        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }

    res.json({ ok: true });
}

export { feed, deletePost };
