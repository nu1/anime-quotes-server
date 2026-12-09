const Story = require('../models/storyModel');
const bodyParser = require('body-parser');

module.exports = function (app) {

    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    app.get('/story/fetch', async function (req, res) {

        const { cursor, limit = 10 } = req.query;
        let query = {};

        // If a cursor is provided, add it to the query
        if (cursor) {
            query._id = { $gt: cursor };
        }

        try {

            // Fetch stories using the cursor-based query
            const stories = await Story.find(query).sort({ _id: 1 }).limit(Number(limit));

            // Extract the next and previous cursor from the result
            const prevCursor = cursor && stories.length > 0 ? stories[0]._id : null;
            const nextCursor = stories.length > 0 ? stories[stories.length - 1]._id : null;

            // Return the paginated data
            return res.status(200).json({
                status: 200,
                nextCursor,
                prevCursor,
                totalResults: stories.length,
                stories,
            });

        } catch (error) {
            res.status(500).json({ reason: error?.message || String(error) });
        }

    })

    app.post('/story/add', function (req, res) {
        const storyData = req.body;
        Story.create(storyData)
            .then(function (results) {
                res.send(results)
            }).catch(function (reason) {
                res.status(500).send(JSON.stringify({ reason }));
            })
    })

}