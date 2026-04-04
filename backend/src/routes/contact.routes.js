import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as contactController from '../controllers/contact.controller.js';

const router = Router();
router.use(authenticate);

router.get('/', contactController.getContacts);
router.post('/', contactController.createContact);
router.get('/:id', contactController.getContact);
router.put('/:id', contactController.updateContact);
router.delete('/:id', contactController.deleteContact);

export default router;
