import { Router } from 'express';
import { validarJWT } from '../middlewares/validar-jwt.js';
import {
    createState,
    updateState,
    getProjectStates,
    getTaskStates
} from '../controllers/States.js';

const router = Router();

router.get('/states/projects', validarJWT, getProjectStates);
router.get('/states/task', validarJWT, getTaskStates);

router.post('/states', validarJWT, createState);
router.put('/states/:id', validarJWT, updateState);

export default router;