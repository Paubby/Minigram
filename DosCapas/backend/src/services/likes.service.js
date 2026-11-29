import db from '../database/database.js';

const countLikes = async (req, res) => {
    const sentencia = 'SELECT COUNT(*) AS count FROM likes WHERE post_id = $1';
    const valores = [req.params.postId];
    const result = await db.query(sentencia, valores);
    // COUNT(*) en postgres devuelve texto, por eso se convierte a numero
    res.json({ count: Number(result.rows[0].count) });
};

const switchLike = async (req, res) => {
    const username = req.cookies.username;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.redirect('/auth/login');

    const sentenciaLike = 'SELECT * FROM likes WHERE user_id = $1 AND post_id = $2';
    const valoresLike = [user.id, req.params.postId];
    const resultLike = await db.query(sentenciaLike, valoresLike);
    const like = resultLike.rows[0];

    if (like) {
        const sentenciaDelete = 'DELETE FROM likes WHERE user_id = $1 AND post_id = $2';
        const valoresDelete = [user.id, req.params.postId];
        await db.query(sentenciaDelete, valoresDelete);
    } else {
        const sentenciaInsert = 'INSERT INTO likes (user_id, post_id) VALUES ($1, $2)';
        const valoresInsert = [user.id, req.params.postId];
        await db.query(sentenciaInsert, valoresInsert);
    }

    res.redirect('/post/feet');
}

const doILike =  async (req, res) => {
    const username = req.cookies.username;

    const sentenciaUser = 'SELECT id FROM users WHERE username = $1';
    const valoresUser = [username];
    const resultUser = await db.query(sentenciaUser, valoresUser);
    const user = resultUser.rows[0];
    if (!user) return res.redirect('/auth/login');

    const sentenciaLike = 'SELECT * FROM likes WHERE user_id = $1 AND post_id = $2';
    const valoresLike = [user.id, req.params.postId];
    const resultLike = await db.query(sentenciaLike, valoresLike);
    const like = resultLike.rows[0];

    if (like) {
        res.json({ liked: true });
    } else {
        res.json({ liked: false });
    }
}

export { countLikes, switchLike, doILike };
