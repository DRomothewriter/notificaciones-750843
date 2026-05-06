import { Router } from 'express';
import * as controller from './controller';

const router = Router();

router.post('/sale', controller.notifySale);

export default router;
