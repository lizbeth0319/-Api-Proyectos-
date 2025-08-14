import { GoogleGenerativeAI } from "@google/generative-ai";
import "dotenv/config";

// Inicializa la API de Gemini
const ai = new GoogleGenerativeAI({ apiKey: process.env.apikey });
const modelName = "gemini-1.5-flash"; 


const callGeminiAPI = async (prompt, history = []) => {
    const chat = ai.getGenerativeModel({ model: modelName }).startChat({
        history: history,
    });
    const result = await chat.sendMessage(prompt);
    return result.response.text();
};


export const generateTasks = async (req, res) => {
    try {
        const { projectDescription } = req.body;
        const prompt = `Actúa como un gestor de proyectos experto. Basado en la siguiente descripción del proyecto, genera una lista de tareas detalladas y accionables. Devuelve la respuesta en formato JSON, como un array de objetos, donde cada objeto tiene los campos "taskName", "description" y "estimatedHours".
        Descripción del proyecto: "${projectDescription}"`;

        const responseText = await callGeminiAPI(prompt);
        const tasks = JSON.parse(responseText);
        res.status(200).json({ tasks });

    } catch (error) {
        console.error("Error generating tasks:", error);
        res.status(500).json({ message: 'Error al generar tareas.', error: error.message });
    }
};


export const analyzeProject = async (req, res) => {
    try {
        const { projectDetails } = req.body;
        const prompt = `Analiza el siguiente proyecto y proporciona un informe detallado con sugerencias de mejora. Considera la descripción, las tareas, el equipo y los plazos.
        Detalles del proyecto: ${JSON.stringify(projectDetails)}`;

        const response = await callGeminiAPI(prompt);
        res.status(200).json({ analysis: response });

    } catch (error) {
        console.error("Error analyzing project:", error);
        res.status(500).json({ message: 'Error al analizar el proyecto.', error: error.message });
    }
};

export const estimateTime = async (req, res) => {
    try {
        const { tasks } = req.body;
        const prompt = `Estima el tiempo en horas para cada una de las siguientes tareas, asumiendo un programador de nivel medio. Devuelve la respuesta en formato JSON, como un array de objetos, con los campos "taskName" y "estimatedHours".
        Tareas: ${JSON.stringify(tasks)}`;

        const responseText = await callGeminiAPI(prompt);
        const estimations = JSON.parse(responseText);
        res.status(200).json({ estimations });
        
    } catch (error) {
        console.error("Error estimating time:", error);
        res.status(500).json({ message: 'Error al estimar el tiempo.', error: error.message });
    }
};


export const generateSummary = async (req, res) => {
    try {
        const { projectData } = req.body;
        const prompt = `Genera un resumen claro y conciso del progreso del siguiente proyecto, incluyendo las tareas completadas, pendientes y los hitos clave.
        Datos del proyecto: ${JSON.stringify(projectData)}`;

        const summary = await callGeminiAPI(prompt);
        res.status(200).json({ summary });

    } catch (error) {
        console.error("Error generating summary:", error);
        res.status(500).json({ message: 'Error al generar el resumen.', error: error.message });
    }
};


export const suggestImprovements = async (req, res) => {
    try {
        const { comments, states } = req.body;
        const prompt = `Analiza los siguientes comentarios y estados de tareas para sugerir mejoras específicas en la gestión y el flujo de trabajo del proyecto.
        Comentarios: ${JSON.stringify(comments)}
        Estados de tareas: ${JSON.stringify(states)}`;
        
        const suggestions = await callGeminiAPI(prompt);
        res.status(200).json({ suggestions });

    } catch (error) {
        console.error("Error suggesting improvements:", error);
        res.status(500).json({ message: 'Error al sugerir mejoras.', error: error.message });
    }
};