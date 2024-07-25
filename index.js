const express = require('express');
const connectToDB =  require('./config/db.js');
const apiController = require('./controllers/storyController.js');

const app = express();
const port = process.env.PORT || 3000;

connectToDB();

apiController(app);
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});