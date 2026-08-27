import { Router } from 'express';
import { generateAdvisory, listAdvisories, getAdvisory, deleteAdvisory } from '../controllers/advisory.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validateRequest';
import { advisoryRateLimiter } from '../middleware/rateLimiter';
import { GenerateAdvisorySchema } from '../schemas/advisory.schema';

const router = Router();

router.use(authenticateToken);

router.post('/generate', advisoryRateLimiter, validateRequest(GenerateAdvisorySchema), generateAdvisory);
router.get('/', listAdvisories);
router.get('/:id', getAdvisory);
router.delete('/:id', deleteAdvisory);

export default router;
