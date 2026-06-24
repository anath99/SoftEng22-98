import React, { useState } from 'react';
import './App.css';
import {Radio, Space, Input } from 'antd';
import { questionnaire } from './shared/holidaysurvey';
// import { questionnaire } from './shared/SNSsurvey';
// import { questionnaire } from './shared/surveyData';

export default function App() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [stringInput, setStringInput] = useState('')
    const [selectedOption, setSelectedOption] = useState(1);
    const questions = questionnaire.map((question)=>question.qtext);

    const onChange = (e) => {
        setSelectedOption(e.target.value);       
    };

	const handleInputText=(e) =>{
        setStringInput(e.target.value)
    } 

    const handleNext =()=>{ questionnaire[currentQuestion].options.map((answerOption) =>{ // set the next question
		if(stringInput!=='' || answerOption.optID===selectedOption ||  questionnaire[currentQuestion].required==="FALSE")
			setCurrentQuestion(answerOption.nextqID)
        });
    }

    return (
        <div className='app'>
            <div className='question-section'>
                <div className='question-count'>
                    <span>Ερώτηση {currentQuestion + 1}</span>/{questions.length}
                </div>
                <div className='question-text'>{questionnaire[currentQuestion].qtext}</div>
            </div>
            <div className='answer-section'>
				{questionnaire[currentQuestion].options.map((answerOption)=>(
					answerOption.opttxt==='<open string>' ? 
					<Input onChange={handleInputText}/>
					: 
					<Radio.Group onChange={onChange} value={selectedOption}>
						<Space direction="vertical">
				  		<Radio value={answerOption.optID}>{answerOption.opttxt}</Radio> 
				  		</Space>
			  		</Radio.Group>
				))}
                <button onClick={handleNext}>Επόμενο</button>
            </div>
        </ div>
    );
}