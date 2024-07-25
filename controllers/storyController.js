const Stories = require('../models/storyModel');
const bodyParser = require('body-parser');

module.exports = function(app){
    
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    app.get('story/fetch', function(req,res){

    })

    app.post('story/add', function(req,res){

    })

}