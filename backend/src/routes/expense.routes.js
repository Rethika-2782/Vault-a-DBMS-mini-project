import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import * as expenseController from '../controllers/expense.controller.js';

const router = Router();
router.use(authenticate);

router.get('/categories', expenseController.getCategories);
router.get('/salary', expenseController.getSalaryRecords);
router.post('/salary', expenseController.createSalaryRecord);
router.get('/', expenseController.getExpenses);
router.post('/', expenseController.createExpense);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

export default router;
