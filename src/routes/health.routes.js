const express = require('express');
const router  = express.Router();
const pool    = require('../config/database');

router.get('/', (req, res) => {
  res.json({
    status:    'ok',
    service:   'cyna-api',
    uptime:    Math.floor(process.uptime()) + 's',
    timestamp: new Date().toISOString()
  });
});

router.get('/db', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', database: 'connected' });
  } catch (err) {
    res.status(503).json({ status: 'error', database: 'disconnected' });
  }
});

module.exports = router;