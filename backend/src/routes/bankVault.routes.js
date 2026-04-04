import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as bankVaultController from '../controllers/bankVault.controller.js';

const router = Router();
router.use(authenticate);

router.get('/', bankVaultController.getVaults);
router.post('/', bankVaultController.createVault);
router.get('/:id', bankVaultController.getVault);
router.put('/:id', bankVaultController.updateVault);
router.delete('/:id', bankVaultController.deleteVault);

export default router;
