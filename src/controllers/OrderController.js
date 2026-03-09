const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    console.log('📥 Pedido recebido no servidor:', req.body);

    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    // Validação básica para ajudar no debug
    if (!numeroPedido || !items) {
      return res.status(400).json({ 
        error: 'Campos obrigatórios em falta', 
        message: 'Verifique se enviou numeroPedido e a lista de items.' 
      });
    }

    // Mapping: Português -> Inglês (Requisito do Desafio)
    const orderData = {
      orderId: numeroPedido,
      value: valorTotal,
      creationDate: new Date(dataCriacao),
      items: items.map(item => ({
        productId: Number(item.idItem),
        quantity: item.quantidadeItem,
        price: item.valorItem
      }))
    };

    const newOrder = await Order.create(orderData);
    console.log('✅ Pedido salvo com sucesso no MongoDB!');
    res.status(201).json(newOrder);
    
  } catch (error) {
    console.error('❌ Erro ao criar pedido:', error.message);
    res.status(400).json({ 
      error: 'Erro no mapeamento ou salvamento', 
      message: error.message 
    });
  }
};

exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno ao buscar pedido' });
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({ orderId: req.params.orderId });
    if (!order) return res.status(404).json({ error: 'Pedido não encontrado' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Erro ao eliminar pedido' });
  }
};