import bcrypt from 'bcrypt';
import db from '../database/database.js';
import jwt from 'jsonwebtoken';

//login
export const login = async (req, res) => {
    const {username, password } = req.body
    console.log(username, password)

    const sentencia = 'SELECT * FROM users WHERE username = $1';
    const valores = [username];
    const result = await db.query(sentencia, valores);
    const user = result.rows[0];

    if(!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(400).send('Credenciales inválidas')
    }


    // eliminar cookie y poner jwt
    const token = jwt.sign({ username }, 'secret', { expiresIn: '1h' });
    res.json({ token });
}

//logout
export const logout = (req, res) => {
    res.clearCookie('username');
    res.send('Sesión cerrada correctamente')
}

//register 
export const register = async (req, res) => {
    const {username, email, password } = req.body
    console.log(username, email, password)

    //hash de contra
    const saltRound = 10;
    const hashedPassword = await bcrypt.hash(password, saltRound)

    //comprobar si el user existe
    const sentencia = 'SELECT * FROM users WHERE username = $1 OR email = $2';
    const valores = [username, email];
    const result = await db.query(sentencia, valores);
    const userExiste = result.rows[0];

    if(userExiste) {
        return res.status(400).send('El usuario o el correo ya existe')
    }

    const sentenciaInsert = 'INSERT INTO users (username, password, email) VALUES ($1, $2, $3)';
    const valoresInsert = [username, hashedPassword, email];
    await db.query(sentenciaInsert, valoresInsert);

    // mismo formato que el login: el frontend guarda el token y queda dentro
    const token = jwt.sign({ username }, 'secret', { expiresIn: '1h' });
    res.json({ token });
}
