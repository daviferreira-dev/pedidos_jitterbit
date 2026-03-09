Instalar dependências:

Configurar variáveis de ambiente:
Crie um arquivo .env na raiz e adicione sua MONGO_URI e JWT_SECRET.

Rodar a aplicação:

📍 Endpoints Principais

POST /order: Cria um novo pedido realizando o mapping automático.


GET /order/:orderId: Busca os dados de um pedido específico.


GET /order/list: Lista todos os pedidos cadastrados (Opcional).


DELETE /order/:orderId: Remove um pedido (Requer autenticação JWT).