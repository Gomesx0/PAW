var mongoose = require('mongoose');

var encomendaSchema = new mongoose.Schema({
    grupo_id: { type: String, required: true }, 
    produtos: [{
        nome: String,
        quantidade: Number,
        preco: Number,
        produto_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto' }
    }],
    data: { type: Date, default: Date.now },
    valor_total: { type: Number, required: true },
    metodo_entrega: { 
        type: String, 
        required: true,
        enum: ['levantamento', 'estafeta', 'levantamento em loja']
    },
    estado: { 
        type: String, 
        default: 'pendente',
        enum: ['pendente', 'confirmada', 'em preparação', 'pronta', 'pronta para levantamento', 'em entrega', 'entregue', 'cancelada']
    },
    custo_entrega: { type: Number, default: 0 },
    cliente_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador' },
    supermercado_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', required: true },
    estafeta_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilizador', default: null }
});

module.exports = mongoose.model('Encomenda', encomendaSchema);