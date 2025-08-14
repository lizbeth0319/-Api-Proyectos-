import { Router } from 'express';
import { validarJWT } from "../middlewares/validar-jwt.js";   
import {
    generateTasks,
    analyzeProject,
    estimateTime,
    generateSummary,
    suggestImprovements
} from '../controllers/IA.js';

const router = Router();

// Rutas de la API de IA
router.post('/ai/generate-tasks', validarJWT, generateTasks);
router.post('/ai/analyze-project', validarJWT, analyzeProject);
router.post('/ai/estimate-time', validarJWT, estimateTime);
router.post('/ai/generate-summary', validarJWT, generateSummary);
router.post('/ai/suggest-improvements', validarJWT, suggestImprovements);

export default router;