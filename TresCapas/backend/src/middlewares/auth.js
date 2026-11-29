    import jwt from 'jsonwebtoken';
    
    const secretKey = 'secret'; 

    export const isAuth = (req, res, next) => {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1]; // borrar token
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    jwt.verify(token, secretKey, (err, response) => {
        if (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        console.log('Token válido:', response);
        req.user = response;
        next();
    });
}

    export const addUserToLocals = (req, res, next) => {
        const user = req.cookies.username; 
        if (user) {
            res.locals.user = user;
        }
        next();
    }
