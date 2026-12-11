import { join } from 'node:path';
import express from 'express';

const CURRENT_DIR = import.meta.dirname;
const PORT = process.env.PORT || 3000;

const app = express();

app.set('views', join(CURRENT_DIR, 'views'));
app.set('view engine', 'pug');

app.use(express.static(join(CURRENT_DIR, 'public')));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
