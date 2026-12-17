const express = require('express');
const {
  getAllMethods,
  getMethodById,
  createMethod,
  updateMethod,
  deleteMethod,
} = require('../controllers/methodController');
const { validateIdParam, validateMethodBody } = require('../middlewares/validator');

const router = express.Router();

router.get('/', getAllMethods);
router.get('/:id', validateIdParam, getMethodById);
router.post('/', validateMethodBody(false), createMethod);
router.put('/:id', validateIdParam, validateMethodBody(false), updateMethod);
router.patch('/:id', validateIdParam, validateMethodBody(true), updateMethod);
router.delete('/:id', validateIdParam, deleteMethod);

module.exports = router;
