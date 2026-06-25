import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import sequelize from './src/config/database.js';
import pocaoRoutes from './src/routes/pocoes.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const views = path.resolve(__dirname, 'public');

// =================================================================
// MIDDLEWARES 
// =================================================================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// =================================================================
// ROTAS DE API E PÁGINAS
// =================================================================
app.use(pocaoRoutes); 

// Quando acessar http://localhost:3000/gerencia, abre a tela de gerência
app.get('/gerencia', (req, res) => {res.sendFile(path.join(views, 'tela-gerencia.html'));});

// Dentro do seu server.js
sequelize.sync({ force: true }).then(() => {
    console.log('✔ Tabelas criadas na memória RAM.');
    app.listen(PORT, () => { console.log('🧙‍♂️ Servidor rodando...'); });
});