import db from '../database/database.js'

// devuelve el usuario de la cookie, o null si esa cookie ya no existe
const getUser = (req) => {
    const username = req.cookies.username;
    if (!username) return null;
    return db.prepare('SELECT id FROM users WHERE username = ?').get(username);
}

const switchLikes = (req, res) => {
    const user = getUser(req);
    if (!user) return res.redirect('/auth/login');

    const likes = db.prepare('SELECT * FROM likes WHERE post_id = ? AND user_id = ?').get(req.params.postId, user.id);

    if (likes) {
        // Si ya existe un like, lo eliminamos
        db.prepare('DELETE FROM likes WHERE post_id = ? AND user_id = ?').run(req.params.postId, user.id);
    } else {
        // Si no existe un like, lo agregamos
        db.prepare('INSERT INTO likes (post_id, user_id) VALUES (?, ?)').run(req.params.postId, user.id);
    }
    res.redirect('/post/feet');
}

const contLikes = (req, res) => {
    const cuenta = db.prepare('SELECT COUNT(*) as count FROM likes WHERE post_id = ?').get(req.params.postId);
    res.json({ count: cuenta.count });
}

const leDiLike = (req, res) => {
    const user = getUser(req);
    if (!user) return res.redirect('/auth/login');

    const likes = db.prepare('SELECT * FROM likes WHERE post_id = ? AND user_id = ?').get(req.params.postId, user.id);
    if (likes) {
        res.json({ doILike: true });
    } else {
        res.json({ doILike: false });
    }
}

export { switchLikes, contLikes, leDiLike }
