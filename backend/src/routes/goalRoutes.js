const express = require('express');
const goalController = require('../controllers/goalController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

router.get('/', goalController.list);
router.post('/', goalController.create);
router.put('/:id/contribute', goalController.contribute);
router.delete('/:id', goalController.remove);

module.exports = router;
