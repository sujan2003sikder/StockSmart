const express = require('express');
const protect = require('../middleware/auth');

const {
    getSales
} = require('../controllers/salesController');

const router = express.Router();

router.get('/', protect, getSales);

module.exports = router;