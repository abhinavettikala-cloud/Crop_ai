import { Router } from 'express';
import { listFarms, getFarm, createFarm, updateFarm, deleteFarm } from '../controllers/farm.controller';
import { authenticateToken } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validateRequest';
import { CreateFarmSchema, UpdateFarmSchema } from '../schemas/farm.schema';

const router = Router();

router.use(authenticateToken);

router.get('/', listFarms);
router.get('/:id', getFarm);
router.post('/', validateRequest(CreateFarmSchema), createFarm);
router.put('/:id', validateRequest(UpdateFarmSchema), updateFarm);
router.delete('/:id', deleteFarm);

export default router;
