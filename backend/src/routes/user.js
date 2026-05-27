import express from 'express';
import auth from '../middleware/auth.js';

const router = express.Router();

router.use(auth);

router.get('/profile', (req, res) => {
  res.json({ user: req.user });
});

export default router;
