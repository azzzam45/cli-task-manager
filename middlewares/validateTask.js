const validateTask = (req, res, next) => {
    const { title } = req.body;
    if (!title || title.trim() === '') {
        return res.status(400).json({ 
            success: false, 
            message: 'write a task' 
        });
    }

    if (title.length > 100) {
        return res.status(400).json({ 
            success: false, 
            message: 'error more then 100 leteers.' 
        });
        
    }
    next();
};

module.exports = validateTask;