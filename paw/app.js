// 1. Carregar variáveis de ambiente do ficheiro .env
require('dotenv').config();

var express = require('express');
var mongoose = require('mongoose');
var path = require('path');
var session = require('express-session');

// Importação dos Routers
var indexRouter = require('./routes/index');
var adminRouter = require('./routes/admin');
var produtosRouter = require('./routes/produtos'); 
var estafetaRouter = require('./routes/estafeta'); 

var app = express();

// Configuração do motor de templates (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: false })); 
app.use(express.static(path.join(__dirname, 'public')));

// Configuração da Sessão
app.use(session({
    secret: process.env.SESSION_SECRET || 'segredo-paw-estg',
    resave: false,
    saveUninitialized: true
}));

// 2. Ligação ao MongoDB usando a variável de ambiente
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB ligado com sucesso via variáveis de ambiente!'))
    .catch(err => console.error('❌ Erro na ligação ao MongoDB:', err));

// Middleware para passar dados da sessão para todas as views 
app.use(function(req, res, next) {
    res.locals.userNome = req.session.userNome || null;
    res.locals.userTipo = req.session.userTipo || null;
    next();
});

// Definição das Rotas
app.use('/', indexRouter);      
app.use('/admin', adminRouter); 
app.use('/produtos', produtosRouter); 
app.use('/estafeta', estafetaRouter); 

// Inicialização do Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor a correr em http://localhost:${PORT}`);
});

module.exports = app;