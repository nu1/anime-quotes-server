const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const storySchema = new Schema({
    title: String,
    character: String,
    quote: String,
    synopsis: String,
    characterThumbnailUrl: String,
    storyThumbnailUrl: String
});

const Story = mongoose.model('Story', storySchema);

module.exports = Story;