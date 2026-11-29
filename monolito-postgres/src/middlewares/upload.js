import multer from 'multer';
import { randomUUID } from 'crypto';
import path from 'path';

const storage = multer.diskStorage({
    destination: 'uploads/', //carpeta donde se va aguardar
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        cb(null, randomUUID() + extension);
    }
});

export const upload = multer({ storage }); //carpata donde guardar las imagenes subidas