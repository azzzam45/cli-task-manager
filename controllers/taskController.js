const Task = require('../models/taskModel');

exports.listTasks = async (req, res) => {
    try {
        const { userId } = req.body; 
        if (!userId) return res.status(400).json({ error: 'userId is required' });

        const tasks = await Task.find({ user: userId });
        res.json({ success: true, tasks });
    } catch (error) {
        res.status(500).json({ error: 'Error fetching data from database' });
    }
};

exports.addTask = async (req, res) => {
    try {
        const { title, userId } = req.body;
        if (!title) return res.status(400).json({ error: 'Please write a title for the task' });
        if (!userId) return res.status(400).json({ error: 'userId is required to link the task' });

        const newTask = new Task({
            title,
            user: userId
        });

        await newTask.save();
        res.status(201).json({ message: 'Task added successfully', task: newTask });
    } catch (error) {
        res.status(500).json({ error: 'Error saving task to database' });
    }
};

exports.updateTask = async (req, res) => {
    try {
        const { id } = req.params; 

        const task = await Task.findById(id);
        if (!task) return res.status(404).json({ error: 'Task not found' });

        task.completed = !task.completed;
        await task.save();

        res.json({ message: 'Task updated successfully', task });
    } catch (error) {
        res.status(500).json({ error: 'Error updating task' });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedTask = await Task.findByIdAndDelete(id);
        if (!deletedTask) return res.status(404).json({ error: 'Task not found' });

        res.json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Error deleting task' });
    }
};