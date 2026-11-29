import { Router } from 'express';
import { login, logout, register } from '../services/auth.service.js';

export const authRouter = Router()

authRouter.get('/register', (req, res) => {
    res.render('auth/register')
})

authRouter.post('/register', register)

//login rapido
// authRouter.get('/login', (req, res) => {
//     res.render('auth/login')
// })

authRouter.post('/login', login)

authRouter.get('/logout', logout)

export default authRouter