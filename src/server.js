require('dotenv').config(); // 👈 PRIMERO

const app = require('./app');
const sequelize = require('./utils/connection');
require('./models/user');

const PORT = process.env.PORT || 8080;

const main = async () => {
	try {
		await sequelize.authenticate();
		console.log('✅ Database connected!');

		await sequelize.sync();
		console.log('✅ Tablas creadas');

		app.listen(PORT, () => {
			console.log(`🚀 Servidor en puerto ${PORT}`);
		});
	} catch (error) {
		console.error('❌ Error:', error);
	}
};

main();
