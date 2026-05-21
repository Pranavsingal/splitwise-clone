const mongoose = require("mongoose");

const connectDB = async () => {

    try {

        // Validate MONGO_URI and provide a safe local fallback for development.
        const envUri = process.env.MONGO_URI;
        let uri = envUri;

        if (!envUri || envUri === "YOUR_MONGODB_URL") {
            console.warn(
                "MONGO_URI is not set or is a placeholder. Falling back to local MongoDB at mongodb://127.0.0.1:27017/splitwise for development."
            );
            uri = "mongodb://127.0.0.1:27017/splitwise";
        }

        // Basic scheme check to produce a clearer error than the Mongo driver error
        if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
            throw new Error(
                'Invalid MONGO_URI. It must start with "mongodb://" or "mongodb+srv://"'
            );
        }

        await mongoose.connect(uri);

        console.log("MongoDB Connected");

    } catch (error) {

        console.log(error);

        process.exit(1);
    }
};

module.exports = connectDB;