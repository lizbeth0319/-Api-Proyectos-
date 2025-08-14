import Status from "../models/States.js";


export const createState = async (req, res) => {
    try {
        const { Name, description, type, isActive } = req.body;
        const status = new Status({ Name, description, type, isActive });
        await status.save();
        res.status(201).json(status);
    } catch (error) {
        res.status(400).json({ 
            message: 'Error al crear el estado', 
            error: error.message 
        });
    }
};

export const updateState = async (req, res) => {
    try {
        const status = await Status.findByIdAndUpdate(req.params.id, req.body, { 
            new: true,
            runValidators: true
        });
        if (!status) {
            return res.status(404).json({ message: 'Estado no encontrado' });
        }
        res.json(status);
    } catch (error) {
        res.status(400).json({ 
            message: 'Error al actualizar el estado', 
            error: error.message 
        });
    }
};

export const getProjectStates = async (req, res) => {
    try {
        const projectStates = await Status.find({ type: 'Project' }); 
        res.json(projectStates);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al obtener estados de proyectos', 
            error: error.message 
        });
    }
};

export const getTaskStates = async (req, res) => {
    try {
        const taskStates = await Status.find({ type: 'Task' }); 
        res.json(taskStates);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error al obtener estados de tareas', 
            error: error.message 
        });
    }
};

/* import State from '../models/States.js';

export const createState = async (req, res) => {
    try {
        const state = new State(req.body);
        await state.save();
        res.status(201).json(state);
    } catch (error) {
        res.status(400).json({ message: 'Error creating state', error });
    }
};

export const getAllStates = async (req, res) => {
    try {
        const states = await State.find();
        res.json(states);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching states', error });
    }
};

export const getStateById = async (req, res) => {
    try {
        const state = await State.findById(req.params.stateId);
        if (!state) return res.status(404).json({ message: 'State not found' });
        res.json(state);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching state', error });
    }
};

export const updateState = async (req, res) => {
    try {
        const state = await State.findByIdAndUpdate(req.params.stateId, req.body, { new: true });
        if (!state) return res.status(404).json({ message: 'State not found' });
        res.json(state);
    } catch (error) {
        res.status(400).json({ message: 'Error updating state', error });
    }
};

export const deleteState = async (req, res) => {
    try {
        const state = await State.findByIdAndDelete(req.params.stateId);
        if (!state) return res.status(404).json({ message: 'State not found' });
        res.json({ message: 'State deleted' });
    } catch (error) {
        res.status(400).json({ message: 'Error deleting state', error });
    }
};

export const getProjectStates = async (req, res) => {
    try {
        const projectStates = await State.find({ type: 'project' }); // Asumiendo que el modelo tiene un campo 'type'
        res.json(projectStates);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching project states', error });
    }
};
export const getTaskStates = async (req, res) => {
    try {
        const taskStates = await State.find({ type: 'task' }); // Asumiendo que el modelo tiene un campo 'type'
        res.json(taskStates);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching task states', error });
    }
};
 */
//queda en comentarios de momento
/* export const validateTransition = async (req, res) => {
    try {
        res.json({ message: 'Transition validated successfully' });
    } catch (error) {
        res.status(400).json({ message: 'Error validating transition', error });
    }
}; */