import { Router } from 'express';
import prisma from '../db.js';

const router = Router();

// CREATE
router.post('/', async (req, res) => {
  try {
    const { name, userId } = req.body;
    const store = await prisma.store.create({
      data: { name, userId: Number(userId) }
    });
    res.status(201).json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// READ ONE (com include)
router.get('/:id', async (req, res) => {
  try {
    const store = await prisma.store.findUnique({
      where: { id: Number(req.params.id) },
      include: { user: true, products: true }
    });
    if (!store) return res.status(404).json({ error: 'Loja não encontrada' });
    res.json(store);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// READ ALL
router.get('/', async (_req, res) => {
  try {
    const stores = await prisma.store.findMany({ include: { user: true, products: true } });
    res.json(stores);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// UPDATE
router.put('/:id', async (req, res) => {
  try {
    const { name, userId } = req.body;
    const store = await prisma.store.update({
      where: { id: Number(req.params.id) },
      data: { name, userId: Number(userId) }
    });
    res.json(store);
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Loja não encontrada' });
    }
    res.status(500).json({ error: 'Erro ao atualizar loja' });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    await prisma.store.delete({ where: { id: Number(req.params.id) } });
    res.json({ message: 'Loja deletada com sucesso' });
  } catch (err) {
    if (err.code === 'P2025') {
      return res.status(404).json({ error: 'Loja não encontrada' });
    }
    res.status(500).json({ error: 'Erro ao deletar loja' });
  }
});

export default router;
