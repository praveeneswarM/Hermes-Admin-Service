import { Router } from 'express';
import { policyController } from '../controllers/PolicyController';

const router = Router();

// Public endpoint for Hermes Customer Service consumption
router.get('/public', (req, res) => policyController.getAvailablePolicies(req, res));

// Admin-level policy management actions
router.get('/', (req, res) => policyController.getAllPolicies(req, res));
router.get('/:id', (req, res) => policyController.getPolicyById(req, res));
router.post('/', (req, res) => policyController.createPolicy(req, res));
router.put('/:id', (req, res) => policyController.updatePolicy(req, res));
router.delete('/:id', (req, res) => policyController.deletePolicy(req, res));

export default router;
