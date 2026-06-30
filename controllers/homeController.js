const path = require('path');


exports.getHomePage = (req, res) => {
    try {
        res.sendFile(path.join(__dirname, '../views/index.html'));


       


        
        
    } catch (error) {
        res.status(500).send('error in the server');
    }
};