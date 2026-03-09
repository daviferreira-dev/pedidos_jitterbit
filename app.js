const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// ORDEM CORRETA: Importar 'path' primeiro, depois configurar o dotenv
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
app.use(express.json());

// Importação das rotas
const orderRoutes = require(path.join(__dirname, 'src', 'routes', 'orderRoutes'));

console.log('--- Diagnóstico de Conexão Persistente ---');

const connectDB = async () => {
    
    const uri = process.env.MONGO_URI;
    
    if (!uri) {
        console.error('❌ ERRO: A variável MONGO_URI não está no seu .env');
        return;
    }

    try {
        console.log('Tentando estabelecer conexão...');
        
        // Configurações otimizadas para evitar desconexões no Windows
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15000,
            socketTimeoutMS: 45000,
            family: 4 
        });
        
        console.log('✅ MongoDB Conectado com Sucesso!');
    } catch (err) {
        console.error('❌ FALHA INICIAL NA CONEXÃO:', err.message);
        console.log('Tentando reconectar em 5 segundos...');
        setTimeout(connectDB, 5000);
    }
};

// Eventos do Mongoose para monitorar quedas
mongoose.connection.on('error', err => {
    console.error('⚠️ Erro na conexão do MongoDB:', err.message);
});

mongoose.connection.on('disconnected', () => {
    console.log('🔌 MongoDB desconectado. Tentando reconectar...');
    connectDB();
});

// Iniciar a conexão
connectDB();

app.use('/order', orderRoutes);

app.get('/', (req, res) => {
    const state = mongoose.connection.readyState;
    const statusMap = { 0: 'Disconnected', 1: 'Connected', 2: 'Connecting', 3: 'Disconnecting' };
    
    res.json({ 
        status: 'API Jitterbit Online', 
        database: statusMap[state],
        env_check: !!process.env.MONGO_URI
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});
