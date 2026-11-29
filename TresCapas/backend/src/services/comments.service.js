import db from '../database/database.js';

const listComments = async (req, res) => {
    const username = req.user.username;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.redirect('/auth/login');

    const sentencia = `SELECT comments.id, comments.content, comments.user_id, users.username, users.avatar_filename
        FROM comments
        INNER JOIN users ON comments.user_id = users.id
        WHERE comments.post_id = $1`;
    const valores = [req.params.postId];
    const result = await db.query(sentencia, valores);
    const comments = result.rows;

    res.json({ comments: comments.map(comment => ({ id: comment.id, content: comment.content, username: comment.username, avatar_filename: comment.avatar_filename, isOwner: comment.user_id === user.id })) });}

const createComment = async (req, res) =>{
    const username = req.user.username;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.redirect('/auth/login');

    const sentenciaInsert = 'INSERT INTO comments (user_id, post_id, content) VALUES ($1, $2, $3)';
    const valoresInsert = [user.id, req.params.postId, req.body.content];
    await db.query(sentenciaInsert, valoresInsert);

    res.json({ ok: true });
}

const deleteComment = async (req, res) => {
    const username = req.user.username;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.status(401).json({ message: 'No autorizado' });

    const sentenciaComment = 'SELECT * FROM comments WHERE id = $1';
    const valoresComment = [req.params.commentId];
    const resultComment = await db.query(sentenciaComment, valoresComment);
    const comment = resultComment.rows[0];
    if (!comment) return res.status(404).json({ message: 'Comentario no encontrado' });
    if (comment.user_id !== user.id) return res.status(403).json({ message: 'No autorizado' });

    const sentenciaDelete = 'DELETE FROM comments WHERE id = $1';
    const valoresDelete = [req.params.commentId];
    await db.query(sentenciaDelete, valoresDelete);

    res.json({ ok: true });
}

export { listComments, createComment, deleteComment };
