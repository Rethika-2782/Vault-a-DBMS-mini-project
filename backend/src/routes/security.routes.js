import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as securityController from '../controllers/security.controller.js';

const router = Router();
router.use(authenticate);

router.post('/change-password', securityController.changePassword);
router.get('/2fa', securityController.get2FAStatus);
router.post('/2fa/enable', securityController.enable2FA);
router.post('/2fa/disable', securityController.disable2FA);
router.get('/sessions', securityController.getSessions);
router.post('/logout-all', securityController.logoutAll);

export default router;
