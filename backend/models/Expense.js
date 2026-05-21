const mongoose = require("mongoose");

const expenseSchema = mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    amount: {
        type: Number,
        required: true
    },

    paidBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Group"
    },

    splitBetween: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    ]

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Expense",
    expenseSchema
);