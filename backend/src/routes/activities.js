const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { permit } = require('../middleware/roles');
const ctrl = require('../controllers/activitiesController');

router.use(authenticate);

router.post('/', permit('ADMIN','MANAGER','SALES'), ctrl.createActivity);
router.get('/lead/:leadId', permit('ADMIN','MANAGER','SALES'), ctrl.activitiesForLead);

module.exports = router;