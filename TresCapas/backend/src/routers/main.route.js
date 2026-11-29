import { Router } from 'express';
import { isAuth } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';

const mainRouter = Router();

mainRouter.get('/', (req, res) => {
    res.render('index');
})

mainRouter.get('/protected', isAuth, (req, res) => {
    res.send('La ruta esta protegida me muera');
});

export { mainRouter };

export default mainRouter;