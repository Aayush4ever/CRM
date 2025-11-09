const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { permit } = require('../middleware/roles');
const ctrl = require('../controllers/leadsController');

router.use(authenticate);

// Everyone authenticated can create and view leads but owners restricted for update/delete except managers/admins
router.post('/', permit('ADMIN','MANAGER','SALES'), ctrl.createLead);
router.get('/', permit('ADMIN','MANAGER','SALES'), ctrl.listLeads);
router.get('/:id', permit('ADMIN','MANAGER','SALES'), ctrl.getLead);
router.put('/:id', permit('ADMIN','MANAGER','SALES'), ctrl.updateLead);
router.delete('/:id', permit('ADMIN','MANAGER'), ctrl.deleteLead);

module.exports = router;