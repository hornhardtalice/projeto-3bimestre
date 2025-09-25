// Importar as bibliotecas necessárias
import express from "express";
import dotenv from "dotenv";
import prisma from "./db.js"; // Importar nossa conexão com o banco

// Carregar variáveis de ambiente do arquivo .env
dotenv.config();

// Criar aplicação Express
const app = express();

// Middleware para processar JSON nas requisições
app.use(express.json());

//Healthcheck
app.get("/", (_req, res) => res.json({ ok: true, service: "API 3º Bimestre" }));

//CREATE: POST /usuarios
app.post("/usuarios", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const novoUsuario = await prisma.user.create({
      data: { name, email, password }
    });

    res.status(201).json(novoUsuario);
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ error: "E-mail já cadastrado" });
    }

    res.status(500).json({ error: "Erro ao criar usuário" });
  }
});

//READ: GET /usuarios
app.get("/usuarios", async (_req, res) => {
  try {
    const usuarios = await prisma.user.findMany({
      orderBy: { id: "asc" }
    });
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: "Erro ao listar usuários" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

//ROTA DE TESTE
app.get('/status', (req, res) => {
  res.json({ message: "API Online" });
});

// POST /stores body: { name, userId }
app.post('/store', async (req, res) => {
  try {
    const {name, userId} = req.body
    const store = await prisma.store.create({
    data: { name, userId: number(userId) }

    })
    res.status(201).json(store)
  } catch (e) { res.status(400).json({ error: e.message})}
})

// GET /stores/: id -> retorna Loja + user (dono) + produtos
app.get('/stores/:id', async (req, res) => {
  try {
    const store = await prisma.store.findUnique({
      where: {id: Number (req.params.id) },
      include: { user: true, products: true }
    })
    if (!store) return res.status(404).json({ error: 'Loja não encontrada'})
    res.json(store)
  } catch(e) {res.status(400).json({error: e.message}) }
})
//Products (1-n /store)
// POST /products body: { name, price, storeId }
app.post('/products', async (req, res) => {
  try {
  const { name, price, storeId } = req.body
  const product = await prisma.product.create({
  data: { name, price: Number(price), storeId: Number(storeId) }
  })
  res.status(201).json(product)
  } catch (e) { res.status(400).json({ error: e.message }) }
  })
  // GET /products -> inclui a loja e o dono da loja
  app.get('/products', async (req, res) => {
  try {
  const products = await prisma.product.findMany({
  include: { store: { include: { user: true } } }
 });
res.json(products);

  } catch (e) { res.status(400).json({ error: e.message }) }
  })
  // routes/store.js
router.put('/:id', async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id);
    if (!store) return res.status(404).json({ error: 'Loja não encontrada' });

    await store.update(req.body);
    res.json(store);
  } catch (err) {
    res.status(500).json({ error: 'Loja não encontrada' });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    const store = await Store.findByPk(req.params.id);
    if (!store) return res.status(404).json({ error: 'Loja não encontrada' });

    await store.destroy();
    res.json({ message: 'Loja deletada com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar loja' });
  }
});
// routes/product.js
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produto não encontrado' });

    await product.update(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar produto' });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produto não encontrado' });

    await product.destroy();
    res.json({ message: 'Produto deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar produto' });
  }
});
// routes/user.js
const express = require('express');
const router = express.Router();
const { User } = require('../models');

// UPDATE - Atualizar usuário
router.put('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

    await user.update(req.body);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao atualizar usuário' });
  }
});

// DELETE - Deletar usuário
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });

    await user.destroy();
    res.json({ message: 'Usuário deletado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao deletar usuário' });
  }
});

module.exports = router;