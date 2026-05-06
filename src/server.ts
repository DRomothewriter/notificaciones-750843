import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import routes from './app/routes';

const PORT = parseInt(process.env.PORT || '8083', 10);
const APP_ENV = process.env.APP_ENV || 'local';

export const app = express();

app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/ping', (_req, res) => {
	res.json({ ping: 'pong', service: 'notificaciones', env: APP_ENV });
});

app.use(routes);

app.listen(PORT, () => {
	console.log(
		`[notificaciones] running on http://localhost:${PORT} (env=${APP_ENV})`,
	);
});
