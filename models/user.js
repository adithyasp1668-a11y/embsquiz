const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: String,
    currentQuestion: { type: Number, default: 0 },
    answers: [
        {
            question: Number,
            answer: String
        }
    ]
});

module.exports = mongoose.model("User", UserSchema);
