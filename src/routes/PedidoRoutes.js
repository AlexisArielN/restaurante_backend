const express = require('express');
const router = express.Router();
const PedidoController = require('../controllers/PedidoController');

router.get('/pedidos', PedidoController.obtenerTodos);
router.get('/pedidos/:id', PedidoController.obtenerPorId);
router.post('/pedidos', PedidoController.crear);
router.put('/pedidos/:id', PedidoController.actualizar);
router.delete('/pedidos/:id', PedidoController.eliminar);

module.exports = router;