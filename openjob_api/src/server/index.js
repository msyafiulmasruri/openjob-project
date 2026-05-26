import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from '../routes/index.js';
import ErrorHandler from '../middlewares/error.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

app.use(routes);
app.use(ErrorHandler);

export default app;
