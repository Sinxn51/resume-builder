import { Router } from 'express';
import { createResume, listResumes, getResumeById, updateResume, deleteResume, getCompanySuggestions } from '../controllers/resumeController.js';

const router = Router();

router.get('/', listResumes);
router.get('/:id', getResumeById);
router.get('/:id/companies', getCompanySuggestions);
router.post('/', createResume);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);

export default router;
