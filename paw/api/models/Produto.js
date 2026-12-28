var mongoose = require('mongoose');

var produtoSchema = new mongoose.Schema({
    nome: { type: String, required: true },
    preco: { type: Number, required: true },
    stock: { type: Number, required: true, min: 0 },
    categoria: { 
        type: String, 
        enum: ['frutas e legumes', 'carne', 'peixe', 'bebidas', 'produtos de limpeza', 'padaria', 'laticinios'],
        required: true 
    },
    descricao: String, 
    unidade: { type: String, default: 'unid' },
    imagem: { type: String, default: '' },
    supermercado_id: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Utilizador',
        required: true
    }
});

module.exports = mongoose.model('Produto', produtoSchema);