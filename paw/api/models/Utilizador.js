var mongoose = require('mongoose');

var utilizadorSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    
    telefone: String,
    morada: String,
    localizacao: String,

    tipo: { 
        type: String, 
        default: 'cliente',
        enum: ['cliente', 'supermercado', 'estafeta', 'admin']
    },
    validado: { type: Boolean, default: false },
    
    descricao: { type: String },
    horario: { type: String },
    metodos_entrega: { 
        type: [String], 
        default: ['levantamento em loja'],
        enum: ['levantamento em loja', 'entrega por estafeta']
    },
    custo_entrega: { type: Number, default: 0 }
});

module.exports = mongoose.model('Utilizador', utilizadorSchema);