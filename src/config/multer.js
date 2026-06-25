import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuração do armazenamento do arquivo
const storage = multer.diskStorage({
    // Onde a imagem vai ser salva
    destination: (req, file, cb) => {
        cb(null, path.join(__dirname, '../../public/uploads')); 
    },
    // Como vai ser o nome da imagem no servidor
    filename: (req, file, cb) => {
        const tempo = Date.now();
        const nomeOriginal = file.originalname.replace(/\s+/g, '-').toLowerCase(); 
        cb(null, `${tempo}-${nomeOriginal}`);
    }
});

// Filtro para garantir que o usuário só envie imagens
const fileFilter = (req, file, cb) => {
    const extensoesPermitidas = /jpeg|jpg|png|webp/;
    const extname = extensoesPermitidas.test(path.extname(file.originalname).toLowerCase());
    const mimetype = extensoesPermitidas.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true);
    } else {
        cb(new Error('Apenas imagens (jpeg, jpg, png, webp) são permitidas!'));
    }
};
 
const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 * 5 } // limite de 5MB por foto
});

export default upload;