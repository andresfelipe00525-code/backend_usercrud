const User = require('../models/user');

const getAll = async (req, res) => {
	const results = await User.findAll();
	return res.json(results);
};

const create = async (req, res) => {
	const result = await User.create(req.body);
	return res.status(201).json(result);
};

const remove = async (req, res) => {
	const { id } = req.params;
	await User.destroy({ where: { id } });
	return res.sendStatus(204);
};

const update = async (req, res) => {
	const { id } = req.params;
	const result = await User.update(req.body, {
		where: { id },
		returning: true,
	});
	if (result[0] === 0) return res.sendStatus(404);
	return res.json(result[1][0]);
};

module.exports = {
	getAll,
	create,
	remove,
	update,
};
