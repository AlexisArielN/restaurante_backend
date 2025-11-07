const { Pedido } = require('../models');

class PedidoController {
    static async obtenerTodos(req, res) {
        try {
            const pedidos = await Pedido.findAll();
            res.json(pedidos);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
    };

    static async obtenerPorId(req, res) {
        try {
            const { id } = req.params;
            const pedido = await Pedido.findByPk(id);
            if (!pedido) {
                return res.status(404).json({error: 'Pedido no encontrado'});
            }
            res.json(pedido);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
    };

    static async crear(req, res) {
        try {
            const nuevoPedido = await Pedido.create(req.body);
            res.status(201).json(nuevoPedido);
        } catch (error) {
            res.status(500).json({error: error.meesage});
        }
    };

    static async actualizar(req, res) {
        try {
            const pedido = await Pedido.findByPk(req.params.id);
            if (!pedido){
                return res.status(404).json({ error: 'Pedido no encontrado'});
            }
            const pedidoActualizado = await pedido.update(req.body);
            res.json(pedidoActualizado);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
    }

    static async eliminar(req, res) {
        try {
            const pedido = await Pedido.findByPk(req.params.id);
            if (!pedido) {
                return res.status(404).json({error: 'Pedido no encontrado'});
            }
            await pedido.destroy();
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message});
        }
    }
}

module.exports = PedidoController;