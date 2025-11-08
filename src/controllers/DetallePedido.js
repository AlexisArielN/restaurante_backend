const { DetallePedido, Pedido, Plato } = require("../models");

class DetallePedidoController {
    static async obtenerDetallePedido(req, res) {
        try {
            const detalle = await DetallePedido.findAll({
                include: [
                    {
                        model: Pedido,
                        as: 'pedido'
                    },
                    {
                        model: Plato,
                        as: 'plato'
                    }
                ]
            });
            res.json(detalle);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
    }

    static async obtenerPorId(req, res) {
        try {
            const { id } = req.params;
            const detalle = await DetallePedido.findByPk(id, {
                include: [
                    {
                        model: Pedido,
                        as: 'pedido'
                    },
                    {
                        model: Plato,
                        as: 'plato'
                    }
                ]
            });
            if (!detalle) {
                return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
            }
            res.json(detalle);
        } catch (error) {
            res.status(500).json({error: error.message});
        }
    }

    static async obtenerPorPedido(req, res) {
        try {
            const { pedido_id } = req.params;
            const detalles = await DetallePedido.findAll({
                where: { pedido_id },
                include: [
                    {
                        model: Plato,
                        as: 'plato'
                    }
                ]
            });
            if (!detalles.length) {
                return res.status(404).json({ error: 'No se encontraron detalles para este pedido' });
            }
            res.json(detalles);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async crear(req, res) {
        try {
            const { pedido_id, plato_id, cantidad } = req.body;
            
            if (!pedido_id || !plato_id || !cantidad) {
                return res.status(400).json({ error: 'Faltan datos obligatorios' });
            }

            if (cantidad <= 0) {
                return res.status(400).json({ error: 'La cantidad debe ser mayor que 0' });
            }

            const pedido = await Pedido.findByPk(pedido_id);
            if (!pedido) {
                return res.status(404).json({ error: 'Pedido no encontrado' });
            }

            const plato = await Plato.findByPk(plato_id);
            if (!plato) {
                return res.status(404).json({ error: 'Plato no encontrado' });
            }

            const subtotal = parseFloat(plato.precio) * cantidad;

            const nuevoDetalle = await DetallePedido.create({
                pedido_id,
                plato_id,
                cantidad,
                subtotal
            });

            const detalleCompleto = await DetallePedido.findByPk(nuevoDetalle.id, {
                include: [
                    {
                        model: Plato,
                        as: 'plato'
                    },
                    {
                        model: Pedido,
                        as: 'pedido'
                    }
                ]
            });
            res.status(201).json(detalleCompleto);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async actualizar(req, res) {
        try {
            const {id} = req.params;
            const { cantidad } = req.body;

            const detalle = await DetallePedido.findByPk(id);
            if (!detalle) {
                return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
            }

            if (cantidad !== undefined) {
                if (cantidad <= 0) {
                    return res.status(400).json({ error: 'La cantidad debe ser mayor que 0' });
                }
                const plato = await Plato.findByPk(detalle.plato_id);
                const nuevoSubtotal = parseFloat(plato.precio) * cantidad;

                await detalle.update({
                    cantidad,
                    subtotal: nuevoSubtotal
                });
            }

            const detalleActualizado = await DetallePedido.findByPk(id, {
                include: [
                    {
                        model: Pedido,
                        as: 'pedido'
                    },
                    {
                        model: Plato,
                        as: 'plato'
                    }
                ]
            });

            res.json(detalleActualizado);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    static async eliminar(req, res) {
        try {
            const { id } = req.params;
            const detalle = await DetallePedido.findByPk(id);
            if (!detalle) {
                return res.status(404).json({ error: 'Detalle de pedido no encontrado' });
            }

            await detalle.destroy();
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = DetallePedidoController;