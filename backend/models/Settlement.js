const mongoose = require("mongoose");

const settlementSchema = mongoose.Schema({

    fromUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    toUser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    amount: {
        type: Number,
        required: true
    },

    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Group"
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    "Settlement",
    settlementSchema
);