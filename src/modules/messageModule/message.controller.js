import {Router} from 'express';
const router = Router();


import * as messageService from './message.service.js';
import { sendMessageSchema } from './message.validation.js';
import { validation } from '../../middleware/validation.middleware.js';
router.post('/send-message',validation(sendMessageSchema),messageService.sendMessage);

export default router;