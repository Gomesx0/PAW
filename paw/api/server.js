require('dotenv').config();

var express = require('express');
var mongoose = require('mongoose');
var cors = require('cors');
var swaggerJsdoc = require('swagger-jsdoc');
var swaggerUi = require('swagger-ui-express');

var authRoutes = require('./routes/auth');
var produtosRoutes = require('./routes/produtos');
var encomendasRoutes = require('./routes/encomendas');
var supermercadosRoutes = require('./routes/supermercados');

var app = express();

// Permite pedidos do Angular (porta 4200)
app.use(cors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Configuração do Swagger
var swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Marketplace Supermercados - API REST',
            version: '1.0.0',
            description: 'Documentação da API REST para o frontoffice Angular do Marketplace de Supermercados Locais'
        },
        servers: [
            { url: 'http://localhost:3001', description: 'Servidor de Desenvolvimento' }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{ bearerAuth: [] }]
    },
    apis: ['./routes/*.js']
};

var swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Ligação ao MongoDB (mesma base de dados do M1)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ API ligada ao MongoDB'))
    .catch(err => console.error('❌ Erro MongoDB:', err));

// Rotas
app.use('/api/auth', authRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/encomendas', encomendasRoutes);
app.use('/api/supermercados', supermercadosRoutes);

var PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🚀 API a correr em http://localhost:${PORT}`);
    console.log(`📄 Swagger disponível em http://localhost:${PORT}/api-docs`);
});

module.exports = app;
