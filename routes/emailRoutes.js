import express from 'express';
import {
  sendConfirmationCode,
  verifyConfirmationCode,
} from '../controllers/emailController.js';

const router = express.Router();

router.post('/send-confirmation-code', sendConfirmationCode);
router.post('/verify-code', verifyConfirmationCode);

export default router;
