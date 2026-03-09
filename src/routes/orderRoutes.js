const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/OrderController');
const AuthController = require('../controllers/AuthController');
const auth = require('../middlewares/auth');

// Rota de Login para obter o Token JWT
router.post('/login', AuthController.login);

// Rotas de Pedidos
router.post('/', OrderController.createOrder); 
router.get('/:orderId', OrderController.getOrder);
router.delete('/:orderId', auth, OrderController.deleteOrder);

module.exports = router;