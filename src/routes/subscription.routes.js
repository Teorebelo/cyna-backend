const express = require('express');
const router = express.Router();
const controller = require('../controllers/subscription.controller');

router.get('/', controller.getAll.bind(controller));
router.get('/user/:userId', controller.getByUser.bind(controller));
router.post('/', controller.create.bind(controller));

module.exports = router;