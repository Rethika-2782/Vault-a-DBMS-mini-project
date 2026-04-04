import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as analyticsController from '../controllers/analytics.controller.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard-stats', analyticsController.getDashboardStats);
router.get('/expense-trends', analyticsController.getExpenseTrends);
router.get('/mood-distribution', analyticsController.getMoodDistribution);
router.get('/savings', analyticsController.getSavings);
router.get('/login-activity', analyticsController.getLoginActivity);

export default router;
