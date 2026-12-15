import { Router } from 'express';
const router = Router();

import { admin, all } from '../../controllers/admin/index.js';

router.all('/', all);
router.get('/dashboard', admin);

export default router;
