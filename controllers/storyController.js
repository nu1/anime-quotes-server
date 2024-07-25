const Story = require('../models/storyModel');
const bodyParser = require('body-parser');

module.exports = function(app){
    
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    app.get('/story/fetch', function(req,res){

    })

    app.post('/story/add', function (req,res){
        const storyData = req.body;
        Story.create(storyData)
        .then(function(results){
            res.send(results)
        }).catch(function(reason){
            res.status(500).send(JSON.stringify({reason}));
        })
    })

}