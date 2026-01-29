const { Router } = require('express');
const controller = require('../controllers/user.controllers');

const router = Router();

router.get('/ping', (req, res) => {
	res.json({ message: 'pong 🏓' });
});

router.get('/', controller.getAll);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
