const sequelize = require('../config/database');
const Plato = require('./plato');
const Presa = require('./presa')
const Mesa = require('./mesa');
const PlatoPresa = require('./platopresa');
const Pedido = require('./pedido');
const DetallePedido = require('./detallePedido');


// Relacion Plato - Presa (muchos a muchos)
Plato.belongsToMany(Presa, {
    through: PlatoPresa,
    foreignKey: 'plato_id',
    otherKey: 'presa_id',
    as: 'presas'
});

Presa.belongsToMany(Plato, {
    through: PlatoPresa,
    foreignKey: 'presa_id',
    otherKey: 'plato_id',
    as: 'platos'
});


// Relacion Mesa - Pedido (uno a muchos)
Mesa.hasMany(Pedido, {
    foreignKey: 'mesa_id',
    as: 'pedidos'
});

Pedido.belongsTo(Mesa, {
    foreignKey: 'mesa_id',
    as: 'mesa'
});


// Relacion Pedido - DetallePedido (uno a muchos)
Pedido.hasMany(DetallePedido, {
    foreignKey: 'pedido_id',
    as: 'detalles'
});

DetallePedido.belongsTo(Pedido, {
    foreignKey: 'pedido_id',
    as: 'pedido'
});


// Relacion Plato - DetallePedido (uno a muchos)
Plato.hasMany(DetallePedido, {
    foreignKey: 'plato_id',
    as: 'detalles'
});

DetallePedido.belongsTo(Plato, {
    foreignKey: 'plato_id',
    as: 'plato'
});

module.exports = {
    sequelize,
    Plato,
    Presa,
    PlatoPresa,
    Mesa,
    Pedido,
    DetallePedido
};
