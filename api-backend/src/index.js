require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const mongoose = require('mongoose');
const multer = require('multer');
const fs = require('fs');
const Questionnaire = require('./models/Questionnaire');
const Answer = require('./models/Answer');

app.use(express.json());
app.use(bodyParser.json())

const BASE_URL = '/intelliq_api';
const mongoString = process.env.DATABASE_URL;

//extra, justs shows welcome
app.get(`${BASE_URL}/`, (req, res) => { 
    console.log(res.statusCode)
    res.status(200).send('welcome')
})

mongoose.connect(mongoString, { useNewUrlParser: true, useUnifiedTopology: true });
const connection = mongoose.connection;

app.get(`${BASE_URL}/admin/healthcheck/`, (req, res) => {
    if (mongoose.connection.readyState === 1) {
        console.log('MongoDB is connected');
        res.status(200)        
        res.send({"status":"OK", "dbconnection":mongoString});
      } else {
        console.log('MongoDB is not connected');
        res.status(500)    
        res.send({"status":"failed", "dbconnection":mongoString});
    }
})

// Set up multer to handle file uploads
const upload = multer({ storage: multer.memoryStorage() });
//use upload.array because the file name is not known in advance
app.post(`${BASE_URL}/admin/questionnaire_upd`, upload.array('file'), (req, res) => { 
 
  const questionnaire = JSON.parse(req.files[0].buffer.toString());

  // Create a new questionnaire document
  const newQuestionnaire = new Questionnaire({
    questionnaireID: questionnaire.questionnaireID,
    questionnaireTitle: questionnaire.questionnaireTitle,
    keywords: questionnaire.keywords,
    questions: questionnaire.questions
  });

  // Save the questionnaire document to the database
  newQuestionnaire.save()
    .then(questionnaire => {
      console.log('helllooo quest', questionnaire)
      res.status(200).json({ message: 'Questionnaire uploaded successfully' });
    })
    .catch(error => {
      res.status(500).json({ error: error.message });
    });
});

//extra. inserts to db the json from post request
app.post(`${BASE_URL}/post`,async (req, res)=>{
    const questionnaire = new Questionnaire(req.body);
    console.log(questionnaire)
   try {
       const savedPost= await questionnaire.save();
       res.status(200).json(savedPost);
       console.log('saved')
   } catch (error) {
       console.log('error', error)
       res.status(500).json(error)
   }
})


app.post(`${BASE_URL}/admin/questionnaire_ins/:source`, (req, res) => {
  const source = req.params.source;
  fs.readFile(`../data/${source}`, 'utf8', (err, data) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Unable to read file" });
    } else {
      const questionnaireData = JSON.parse(data);
      Questionnaire.create(questionnaireData, (err, questionnaire) => {
        if (err) {
          console.error(err);
          res.status(500).json({ error: 'Unable to insert questionnaire' });
        } else {
          res.status(200).json({ message: 'Questionnaire inserted successfully' });
        }
      });
    }
  });
});

app.post(`${BASE_URL}/admin/resetall`, async (req, res) => {
 //if no collections exist 200 is returned, no error thrown
   try {
    // await Questionnaire.updateMany({}, {questionnaireID:"", questionnaireTitle: "", keywords: [], questions: [] });
    // await Answer.updateMany({},{questionnaireID:"", questionID:"",session:"",optionID:"", createdAt:0} )
    await Questionnaire.deleteMany({}) 
    await Answer.deleteMany({})
     res.status(200).send( {"status":"OK"});
   } catch (error) {
     res.status(500).send({"status":"failed", "reason":error} );
   }
 });


app.post(`${BASE_URL}/admin/resetq/:questionnaireID`, async (req, res) => {
    if(!req.params.questionnaireID){
        res.status(400).send("Bad Request, questionnaireID is required");
    }
   const questionnaireID = req.params.questionnaireID;
   console.log(req.params)
   try {
     await Answer.deleteMany({ questionnaireID }); //tis apanthseis ap to collection answers. oxi ta options!!
     // const questionnaire = await Questionnaire.findOne({ questionnaireID: questionnaireID });
     //   if(!questionnaire){
     //   console.log('den uparxei')
     //   return res.status(402).send('No Data, Questionnaire not found');
     // } 
 
     // questionnaire.questions.forEach(question => {
     //   question.options = [];
     // });
     
     // await questionnaire.save();
     res.status(200).send({"status":"OK"});
   } catch (error) {
       console.log(error)
     res.status(500).send({"status":"failed", "reason":error});
   }
 });
 

 app.get(`${BASE_URL}/questionnaire/:questionnaireID`, (req, res) => {
    if(!req.params.questionnaireID){
        res.status(400).send("Bad Request, questionnaireID is required");
    }
   Questionnaire
   .aggregate([
       {
         $match: { "questionnaireID": req.params.questionnaireID }
       },
       {
         $unwind: "$questions"
       },
       {
         $sort: {
           "questions.qID": 1
         }
       },
       {
         $group: {
           "_id": "$questionnaireID",
           "questionnaireTitle": { $first: "$questionnaireTitle" },
           "keywords": { $first: "$keywords" },
           "questions": {
             $push: {
               "qID": "$questions.qID",
               "qtext": "$questions.qtext",
               "required": "$questions.required",
               "type": "$questions.type"
             }
           }
         }
       }
     ]).exec((error, questionnaire) => {
       if (error) {
          console.error(error);
          return res.status(500).json('Error')
       }
       if(questionnaire.length===0){
           console.log('questionnaire not found')
          return res.status(402).json('No Data,questionnaire not found'); //402 status because of specification
       }
       else{
        console.log('HELLO', questionnaire)
          return res.status(200).send(questionnaire)
       }
    });
  });


  app.get(`${BASE_URL}/question/:questionnaireID/:questionID`, async (req, res) => {
    if(!req.params){
        res.status(400).send("Bad Request");
    }
   const { questionnaireID, questionID } = req.params;
   try {
     const questionnaire = await Questionnaire.findOne({ questionnaireID });
     if (!questionnaire) {
       return res.status(402).json(`No Data.Questionnaire with ID ${questionnaireID} not found` );
     }
     const question = questionnaire.questions.find(question => question.qID === questionID);
     if (!question) {
       return res.status(402).json(`No Data.question with ID ${questionID} not found` );
     }
     const { qtext, required, type } = question;    
     const options = question.options.sort((a, b) => a.optID.localeCompare(b.optID));
     res.status(200).json({ questionnaireID, questionID, qtext, required, type, options });
   } catch (error) {
     res.status(500).json({ error: 'Error retrieving question details' });
   }
 });
 
  app.post(`${BASE_URL}/doanswer/:questionnaireID/:questionID/:session/:optionID`, (req, res) => {
    if(!req.params){
        res.status(400).send("Bad Request");
    }
   // Create a new Answer document
   console.log(req.params)
   const answer = new Answer({
     questionnaireID: req.params.questionnaireID,
     questionID: req.params.questionID,
     session: req.params.session,
     optionID: req.params.optionID
   });
 
   // Save the Answer document
   answer.save()
     .then(() => {
       console.log('Answer saved successfully')
       res.status(200).json('OK'); //no object response
     })
     .catch(error => {
       res.status(500);
     });
 });


  app.get(`${BASE_URL}/getsessionanswers/:questionnaireID/:session`, (req, res) => {
    if(!req.params){
        res.status(400).send("Bad Request");
    }
   // mongoose find with multiple cretiria
   Answer.find({ questionnaireId: req.params.questionnaireID, session: req.params.session })
     .then(answers => {
       const result = { //result schema
         questionnaireId: req.params.questionnaireID,
         session: req.params.session,
         answers: []
       };
       console.log('answers', answers) //debugging
       answers.sort((a, b) => a.questionID.localeCompare(b.questionID));
       console.log('Sortedanswers', answers)
       //push answers back to object
       answers.forEach(answer => {
         result.answers.push({ qId: answer.questionID, ans: answer.optionID });
       });
       res.status(200).json(result);
     })
     .catch(error => {
       res.status(500).json({ error: error.message });
     });
 });


 app.get(`${BASE_URL}/getquestionanswers/:questionnaireID/:questionID`, (req, res) => {
    if(!req.params){
        res.status(400).send("Bad Request");
    }
   // Find all Answer documents for the questionnaire with questionnaireId and question with questionId
   Answer.find({ questionnaireId: req.params.questionnaireID, questionId: req.params.questionID })
     .sort({ createdAt: 1 }) // sort the answers chronologically
     .then(answers => {
       const result = {
         questionnaireId: req.params.questionnaireID,
         questionId: req.params.questionID,
         answers: []
       };
       answers.forEach(answer => {
         result.answers.push({ session: answer.session, ans: answer.optionID });
       });
 
       res.status(200).json(result);
     })
     .catch(error => {
       res.status(500).json({ error: error.message });
     });
 });

if (process.env.NODE_ENV !== 'test'){
app.listen(9103, () => {
    console.log(`Server Started at ${9103}`)
})
}

module.exports = app;