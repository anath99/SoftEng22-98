const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
    questionnaireID: { 
        type: String, 
        required: true 
    },
    questionID: { 
        type: String, 
        required: true 
    },
    session: { 
        type: String, 
        required: true 
    },
    optionID: { 
        type: String, 
        required: true 
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
});

module.exports = mongoose.model('Answer', answerSchema);
