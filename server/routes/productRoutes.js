const express = require('express');
const protect = require('../middleware/auth');

const {
    getProducts,
    createProduct,
    getProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');

const {
    getMovements,
    createMovement
} = require('../controllers/movementController');

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getProducts)
    .post(createProduct);

router.route('/:id/movements')
    .get(getMovements)
    .post(createMovement);

router.route('/:id')
    .get(getProduct)
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;