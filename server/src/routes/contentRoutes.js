import { Router } from 'express';
import { asyncHandler } from '../middlewares/asyncHandler.js';
import {
    getContentById,
    getContents,
    getLandingContents
} from '../controllers/contentController.js';

const router = Router();

router.get('/', asyncHandler(getContents));
router.get('/landing', asyncHandler(getLandingContents));
router.get('/:id', asyncHandler(getContentById));

export default router;
