import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as diaryController from '../controllers/diary.controller.js';

const router = Router();
router.use(authenticate);

router.get('/', diaryController.getEntries);
router.post('/', diaryController.createEntry);
router.get('/:id', diaryController.getEntry);
router.put('/:id', diaryController.updateEntry);
router.delete('/:id', diaryController.deleteEntry);

export default router;
