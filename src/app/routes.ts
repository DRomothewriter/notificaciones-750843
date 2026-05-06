import { Router } from 'express';
import notificationsRoutes from './notifications/routes';

const router = Router();

router.use('/notify', notificationsRoutes);

export default router;
