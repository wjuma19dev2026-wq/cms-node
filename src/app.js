import { join } from 'node:path';
import express from 'express';

import home from './routes/home/index.js';
import admin from './routes/admin/index.js';

const CURRENT_DIR = import.meta.dirname;
const PORT = process.env.PORT || 3000;

const app = express();

app.set('views', join(CURRENT_DIR, 'views'));
app.set('view engine', 'pug');

app.use(express.static(join(CURRENT_DIR, 'public')));
app.use('/', home);
app.use('/admin', admin);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
