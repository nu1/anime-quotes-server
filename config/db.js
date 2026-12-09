const dotenv = require('dotenv');
const mongoose = require('mongoose');
dotenv.config();

const connectionString = process.env.DB_STRING;

const connectToDB = async () => {
    if (!connectionString) {
        console.error('DB_STRING environment variable is not set');
        return;
    }
    try {
        await mongoose.connect(connectionString, {
            autoIndex: true
        });
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('MongoDB connection error:', error);
    }
};

module.exports = connectToDB;