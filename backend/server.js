const express = require("express");

const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes =
    require("./routes/authRoutes");

const groupRoutes =
    require("./routes/groupRoutes");

const expenseRoutes =
    require("./routes/expenseRoutes");

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
    res.send("API Running");
});

app.use("/api/auth", authRoutes);

app.use("/api/groups", groupRoutes);

app.use("/api/expenses", expenseRoutes);

const PORT =
    process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on ${PORT}`
    );
});