import db from '../database/database.js'

// devuelve el usuario de la cookie, o null si esa cookie ya no existe
const getUser = (req) => {
    const username = req.cookies.username;
    if (!username) return null;
    return db.prepare('SELECT id FROM users WHERE username = ?').get(username);
}

const listComments = (req, res) => {
    const user = getUser(req);
    if (!user) return res.redirect('/auth/login');

    const comentarios = db.prepare(`
        SELECT comments.id, comments.content, comments.user_id, users.username
        FROM comments
        JOIN users ON comments.user_id = users.id
        WHERE comments.post_id = ?
        ORDER BY comments.id ASC
    `).all(req.params.postId);

    res.json({
        comments: comentarios.map(comentario => ({
            id: comentario.id,
            content: comentario.content,
            username: comentario.username,
            isOwner: comentario.user_id === user.id
        }))
    });
}

const createComment = (req, res) => {
    const user = getUser(req);
    if (!user) return res.redirect('/auth/login');

    const post = db.prepare('SELECT id FROM posts WHERE id = ?').get(req.params.postId);
    if (!post) return res.status(404).send('Post no encontrado');

    if (!req.body.content || !req.body.content.trim()) {
        return res.status(400).send('El comentario no puede estar vacio');
    }

    db.prepare('INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)')
        .run(req.params.postId, user.id, req.body.content.trim());

    res.redirect('/post/feet');
}

const deleteComment = (req, res) => {
    const user = getUser(req);
    if (!user) return res.redirect('/auth/login');

    // la ruta es /comment/delete/:commentId -> hay que leer commentId
    const { commentId } = req.params;
    const comentario = db.prepare('SELECT * FROM comments WHERE id = ?').get(commentId);
    if (!comentario) return res.status(404).send('Comentario no encontrado');
    if (comentario.user_id !== user.id) return res.status(403).send('No autorizado');

    db.prepare('DELETE FROM comments WHERE id = ?').run(commentId);

    res.redirect('/post/feet');
}

export { listComments, createComment, deleteComment }
