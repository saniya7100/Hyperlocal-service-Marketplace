import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';

const router = Router();

//only login user can access
router.get('/profile',protect, (req, res)=>{
    res.json({message: `hello, user ${req.user.id}`});
} )

//only admin can access
router.get('/admin-only', protect, authorize('admin'), (req,res)=>{
    res.json({message: `Welcome, Admin`});
})

//the router which can access by admin and manager
router.get('/manage', protect, authorize('admin','manager'), (req,res)=>{
    res.json({message: `hello admin, hello manager`});
})

export default router;