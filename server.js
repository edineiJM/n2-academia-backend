const express = require('express');
const { PrismaClient } = require('@prisma/client');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Exemplo Simples de Swagger (Documentação OpenAPI)
const swaggerDocument = {
  openapi: '3.0.0',
  info: { title: 'API Academia', version: '1.0.0' },
  paths: {
    '/membros': {
      get: {
        summary: 'Lista Membros',
        responses: { '200': { description: 'Sucesso' } }
      }
    }
  }
};
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rota POST - Criar Membro
app.post('/membros', async (req, res) => {
  try {
    const membro = await prisma.membro.create({ data: req.body });
    res.status(201).json(membro);
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar membro' });
  }
});

// Rota GET - Listar Membros (Paginado)
app.get('/membros', async (req, res) => {
  const page = Number(req.query.page) || 0;
  const size = Number(req.query.size) || 10;
  const membros = await prisma.membro.findMany({
    skip: page * size,
    take: size,
  });
  res.json(membros);
});

// Exportamos o 'app' para os testes poderem usar sem abrir a porta 3000
module.exports = app;

// Só inicia o servidor se não estiver rodando testes
if (require.main === module) {
  app.listen(3000, () => console.log('API rodando na porta 3000'));
}