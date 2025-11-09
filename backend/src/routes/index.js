const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth'));
router.use('/users', require('./users'));
router.use('/leads', require('./leads'));
router.use('/activities', require('./activities'));

router.get('/', (req, res) => res.json({ ok: true, version: 'v1' }));

module.exports = router;