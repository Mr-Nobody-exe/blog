import express from 'express';
import {
  createBlog, getAllBlogs, getBlogBySlug, updateBlog, deleteBlog
} from '../controllers/blogController.js';
import { protect } from '../middlewares/auth.js';
import { upload } from '../utils/multerCloudinary.js';

const router = express.Router();

router.get('/', getAllBlogs);
router.get('/:slug', getBlogBySlug);
router.post('/', protect,  upload.single('image'), createBlog);
router.put('/:slug', protect,  upload.single('image'), updateBlog);
router.delete('/:slug', protect, deleteBlog);

export default router;
