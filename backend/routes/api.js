const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { models } = require('../../database');

const ENTITY_MAP = {
  customers: models.Customer,
  products: models.Product,
  orders: models.Order,
  orderDetails: models.OrderDetail,
  payments: models.Payment,
  shipments: models.Shipment
};

function authMiddleware(req, res, next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error: 'Missing token' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if(payload.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    req.user = payload;
    next();
  }catch(e){
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Generic list
router.get('/:entity', authMiddleware, async (req, res) => {
  const entity = req.params.entity;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const items = await Model.findAll();
  res.json(items);
});

router.get('/:entity/:id', authMiddleware, async (req, res) => {
  const { entity, id } = req.params;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const item = await Model.findByPk(id);
  if(!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.post('/:entity', authMiddleware, async (req, res) => {
  const entity = req.params.entity;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const created = await Model.create(req.body);
  res.json(created);
});

router.put('/:entity/:id', authMiddleware, async (req, res) => {
  const { entity, id } = req.params;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const item = await Model.findByPk(id);
  if(!item) return res.status(404).json({ error: 'Not found' });
  await item.update(req.body);
  res.json(item);
});

router.delete('/:entity/:id', authMiddleware, async (req, res) => {
  const { entity, id } = req.params;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const item = await Model.findByPk(id);
  if(!item) return res.status(404).json({ error: 'Not found' });
  await item.destroy();
  res.json({ success: true });
});

module.exports = router;
