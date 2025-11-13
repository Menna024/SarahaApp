import {Router} from 'express';
import * as authService from './auth.service.js';
import { loginScheema } from './auth.validation.js';
import { validation } from '../../middleware/validation.middleware.js';
const router = Router();

router.post('/signup', validation(signupSchema), authService.signup);
router.post('/login', validation(loginSchema), authService.login);
router.post('/refresh-token', authService.refreshToken);
router.post('update-password', validation(updatePasswordSchema), authService.updatePassword);
router.post('logout', authService.logout);
router.post('logout-all-devices', authService.logoutAllDevices);
export default router;