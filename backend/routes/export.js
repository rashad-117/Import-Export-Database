const express = require('express');
const router = express.Router();
const { models } = require('../../database');
const jwt = require('jsonwebtoken');
const CSV = require('fast-csv');
const PDFDocument = require('pdfkit');

function authMiddleware(req, res, next){
  let token = null;
  const auth = req.headers.authorization;
  if(auth && auth.split(' ')[1]) token = auth.split(' ')[1];
  if(!token && req.query && req.query.token) token = req.query.token;
  if(!token) return res.status(401).json({ error: 'Missing token' });
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    if(payload.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
    req.user = payload;
    next();
  }catch(e){
    return res.status(401).json({ error: 'Invalid token' });
  }
}

const ENTITY_MAP = {
  customers: models.Customer,
  products: models.Product,
  orders: models.Order,
  orderDetails: models.OrderDetail,
  payments: models.Payment,
  shipments: models.Shipment
};

// CSV export
router.get('/:entity/csv', authMiddleware, async (req, res) => {
  const entity = req.params.entity;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const items = await Model.findAll({ raw: true });
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${entity}.csv"`);
  const stream = CSV.format({ headers: true });
  stream.pipe(res);
  items.forEach(i => stream.write(i));
  stream.end();
});

// PDF export (simple table)
router.get('/:entity/pdf', authMiddleware, async (req, res) => {
  const entity = req.params.entity;
  const Model = ENTITY_MAP[entity];
  if(!Model) return res.status(404).json({ error: 'Unknown entity' });
  const items = await Model.findAll({ raw: true });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${entity}.pdf"`);
  const doc = new PDFDocument({ margin: 30, size: 'A4' });
  doc.pipe(res);
  doc.fontSize(18).text(entity.toUpperCase(), { align: 'center' });
  doc.moveDown();
  const keys = items.length ? Object.keys(items[0]) : [];
  // header
  doc.fontSize(10);
  const tableTop = doc.y;
  const colWidth = Math.max(60, Math.floor(480 / Math.max(1, keys.length)));
  keys.forEach((k, i) => {
    doc.text(k, 30 + i * colWidth, tableTop, { width: colWidth, continued: false });
  });
  doc.moveDown();
  items.forEach(row => {
    keys.forEach((k, i) => {
      let txt = row[k] === null || row[k] === undefined ? '' : String(row[k]);
      doc.text(txt, 30 + i * colWidth, doc.y, { width: colWidth, continued: false });
    });
    doc.moveDown();
  });
  doc.end();
});

module.exports = router;
