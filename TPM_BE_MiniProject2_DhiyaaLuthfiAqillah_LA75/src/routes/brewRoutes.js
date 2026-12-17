const express = require('express');
const {
  getAllBrews,
  getBrewById,
  createBrew,
  updateBrew,
  deleteBrew,
} = require('../controllers/brewController');
const { validateIdParam, validateBrewBody } = require('../middlewares/validator');

const router = express.Router();

router.get('/', getAllBrews);
router.get('/:id', validateIdParam, getBrewById);
router.post('/', validateBrewBody(false), createBrew);
router.put('/:id', validateIdParam, validateBrewBody(false), updateBrew);
router.patch('/:id', validateIdParam, validateBrewBody(true), updateBrew);
router.delete('/:id', validateIdParam, deleteBrew);

module.exports = router;
