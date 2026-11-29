    export const isAuth = (req, res, next) => {
    const user = req.cookies.username;
    if (user) {
        next()
    } else {
        res.redirect('/auth/login');
    }
    }
    export const addUserToLocals = (req, res, next) => {
        const username = req.cookies.username;
        if (username) {
            res.locals.username = username;
        }
        next();
    }
    