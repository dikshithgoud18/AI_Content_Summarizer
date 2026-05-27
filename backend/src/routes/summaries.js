import express from 'express';
import multer from 'multer';
import { body, query } from 'express-validator';
import auth from '../middleware/auth.js';
import validate from '../middleware/validate.js';
import {
  createSummary,
  getHistory,
  getSummary,
  updateSummary,
  deleteSummary,
  analytics,
} from '../controllers/summarizeController.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 15 * 1024 * 1024 } });

router.use(auth);

router.post(
  '/',
  upload.single('file'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('mode').isIn(['short', 'detailed', 'bullet']).withMessage('Summary mode is required'),
  ],
  validate,
  createSummary
);

router.get('/', [query('search').optional().trim()], validate, getHistory);
router.get('/analytics', analytics);
router.get('/:id', getSummary);
router.put('/:id', [body('title').optional().trim()], validate, updateSummary);
router.delete('/:id', deleteSummary);

export default router;
