//It is route for updating the location of user and provider;
import express from 'express';
import { updateUserLocation } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

//Route for users and providers to update location;
router.put('/update-location', protect, updateUserLocation);

export default router;
