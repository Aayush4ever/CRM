const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const { permit } = require('../middleware/roles');
const ctrl = require('../controllers/usersController');

router.use(authenticate);

router.get('/', permit('ADMIN', 'MANAGER'), ctrl.listUsers);
router.get('/me', ctrl.me);
router.get('/:id', permit('ADMIN', 'MANAGER'), ctrl.getUser);
router.post('/', permit('ADMIN'), ctrl.createUser);
router.put('/:id', permit('ADMIN'), ctrl.updateUser);
router.delete('/:id', permit('ADMIN'), ctrl.deleteUser);

module.exports = router;