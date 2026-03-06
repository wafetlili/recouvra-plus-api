const express = require('express');
const router = express.Router();
const clientController = require('../controllers/client.controller');
const auth = require('../middleware/auth');
const role = require('../middleware/role');

// toutes les routes clients nécessitent auth
router.use(auth);

router.get('/', clientController.getClients);
router.get('/:id', clientController.getClient);
router.post('/', role('manager', 'admin'), clientController.creerClient);
router.put('/:id', role('manager', 'admin'), clientController.modifierClient);
router.delete('/:id', role('admin'), clientController.supprimerClient);

module.exports = router;