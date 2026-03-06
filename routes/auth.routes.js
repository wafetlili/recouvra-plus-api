const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/inscrire', authController.inscrire);
router.post('/connecter', authController.connecter);

module.exports = router;