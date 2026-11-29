import bcrypt from 'bcrypt';
import db from '../database/database.js';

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

    console.log(username)
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    res.send('login Correcto')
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

    //le metemos las cookies 
    res.cookie('username', username, { maxAge: 900000, httpOnly: true });
    res.send(' Registro correcto');
}
