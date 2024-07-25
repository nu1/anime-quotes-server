const express = require('express');
const connectToDB =  require('./config/db.js');
const storyController = require('./controllers/storyController.js');

const app = express();
const port = process.env.PORT || 3000;

app.get('/test', function(req, res) {
    res.send('test ok');
});

connectToDB();

storyController(app);

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});