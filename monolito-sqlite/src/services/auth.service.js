import bcrypt from 'bcrypt';
import db from '../database/database.js';


//login
export const login = (req, res) => {
    const {username, password } = req.body

    const user = db.prepare('select * from users where username = ?').get(username)

    if(!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(400).send('Credenciales inválidas')
    }

    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    // en vez de una pagina de texto plano, mandamos al usuario a su feed
    res.redirect('/post/feet');
}

//logout
export const logout = (req, res) => {
    res.clearCookie('username');
    res.redirect('/');
}

//register 
export const register = async (req, res) => {
    const {username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).send('Faltan datos del registro')
    }

    //hash de contra
    const saltRound = 10;
    const hashedPassword = await bcrypt.hash(password, saltRound)

    //comprobar si el user existe
    const userExiste = db.prepare('select * from users where username = ? OR email = ?').get(username, email)

    if(userExiste) {
        return res.status(400).send('El usuario o el correo ya existe')
    }

    const stmt = db.prepare('INSERT INTO users (username, password, email) VALUES (?, ?, ?)');
    stmt.run(username, hashedPassword, email);

    //le metemos las cookies 
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    res.redirect('/post/feet');
}
