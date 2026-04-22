import Task from '../models/Task.js';
import { taskSchema } from '../utils/validation.js';

// Fetch tasks
export const getTasks = async (req, res, next) => {
    try {
        let query = {};
        
        // Admin gets all tasks, regular user gets only their own
        if (req.user.role !== 'admin') {
            query.user = req.user.id;
        }

        const tasks = await Task.find(query).populate('user', 'name email');
        res.status(200).json(tasks);
    } catch (err) {
        next(err);
    }
};

// Create new task
export const createTask = async (req, res, next) => {
    try {
        const { error } = taskSchema.validate(req.body);
        if (error) {
            res.status(400);
            throw new Error(error.details[0].message);
        }

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status || 'pending',
            user: req.user.id,
        });

        res.status(201).json(task);
    } catch (err) {
        next(err);
    }
};

// Edit task
export const updateTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        // Check for user ownership if not Admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            res.status(401);
            throw new Error('User not authorized to update this task');
        }

        const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });

        res.status(200).json(updatedTask);
    } catch (err) {
        next(err);
    }
};

// Delete task
export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            res.status(404);
            throw new Error('Task not found');
        }

        // Check for user ownership if not Admin
        if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
            res.status(401);
            throw new Error('User not authorized to delete this task');
        }

        await task.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (err) {
        next(err);
    }
};
