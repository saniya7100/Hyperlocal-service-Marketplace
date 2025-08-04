import express from 'express';
import { addServiceToProvider } from '../controllers/providerController.js';
import { protect } from '../middleware/auth.js';
import validateAddServiceInput from '../middleware/validateAddServiceInput.js';

const router = express.Router();

router.post('/services', protect, validateAddServiceInput, addServiceToProvider);

export default router;
