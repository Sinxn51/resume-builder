import { Router } from 'express';

const router = Router();

// Minimal placeholder auth routes to satisfy imports and prevent server errors
router.post('/login', (req, res) => {
  return res.json({ ok: true });
});

router.post('/signup', (req, res) => {
  return res.json({ ok: true });
});

export default router;




