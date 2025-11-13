import {Router} from 'express';
const router = Router();
import * as userService from './user.service.js';

import { auth, isActive } from '../../middleware/auth.middleware.js';

router.get('/profile', auth, userService.getUserProfile);
router.patch('/update', auth,isActive, userService.updateUser);
router.delete('/delete', auth, userService.softDeleteUser); 
router.patch('/restore', auth({activation:false}), userService.restoreAccount); 
router.delete('/hard-delete/:id', auth, userService.hardDeleteUser);
export default router;