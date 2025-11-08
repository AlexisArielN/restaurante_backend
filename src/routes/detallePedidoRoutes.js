const express = require('express');
const router = express.Router();
const DetallePedidoController = require('../controllers/DetallePedido');

router.get('/detalle-pedido', DetallePedidoController.obtenerDetallePedido);
router.get('/detalle-pedido/:id', DetallePedidoController.obtenerPorId);
router.get('/pedidos/:pedido_id/detalles', DetallePedidoController.obtenerPorPedido);
router.post('/detalle-pedido', DetallePedidoController.crear);
router.put('/detalle-pedido/:id', DetallePedidoController.actualizar);
router.delete('/detalle-pedido/:id', DetallePedidoController.eliminar);

module.exports = router;