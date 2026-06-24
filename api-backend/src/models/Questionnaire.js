const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
    optID: { type: String, required: true },
    opttxt: { type: String, required: true },
    nextqID: { type: String, required: true }
});

const questionSchema = new mongoose.Schema(
    {
        qID: { type: String, required: true },
        qtext: { type: String, required: true },
        required: { type: String, required: true },
        type: { type: String, required: true },
        options:[optionSchema]
    }
)
const questionnaireSchema = new mongoose.Schema({
    questionnaireID: { type: String, required: true },
    questionnaireTitle: { type: String, required: true },
    keywords: [{
        type: String
    }],
    questions:[questionSchema]
});

module.exports = mongoose.model('Questionnaire', questionnaireSchema);