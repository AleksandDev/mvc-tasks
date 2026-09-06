const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Configuração do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Importa as rotas
const webRoutes = require('./routes/webRoutes');
const tarefaRoutes = require('./routes/tarefaRoutes');

app.use('/', webRoutes);
app.use('/api/tarefas', tarefaRoutes);

// Rota 404
app.use((req, res) => {
    res.status(404).render('error', {
        title: 'Página não encontrada',
        message: 'A página que você procura não existe.'
    });
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Front-end rodando em http://localhost:${PORT}`);
});

module.exports = app;