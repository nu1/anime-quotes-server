const monogoose = require('mongoose');

const Schema = monogoose.Schema;

const storySchema = new Schema({
    title: String,
    character: String,
    quote: String,
    synopsis: String,
    characterThumbnailUrl: String,
    storyThumbnailUrl: String
});

const Story = monogoose.model('Story', storySchema);

module.exports = Story;