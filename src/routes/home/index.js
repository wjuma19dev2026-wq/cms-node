import { Router } from 'express';
import { home, login, register } from '../../controllers/home/index.js';
const router = Router();

router.get('/', home);
router.get('/login', login);
router.get('/register', register);

export default router;
