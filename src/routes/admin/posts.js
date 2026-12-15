import { Router } from 'express';
import { create, posts, addPost } from '../../controllers/admin/posts.js';

const router = Router();

router.get('/', posts);
router.route('/create').get(create).post(addPost);

export default router;
