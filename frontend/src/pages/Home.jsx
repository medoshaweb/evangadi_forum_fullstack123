import React, { useContext } from 'react';
import { QuestionContext } from '../context/QuestionContext';
import { Link } from 'react-router-dom';

export default function Home() {
  const { questions } = useContext(QuestionContext);

  return (
    <div style={{ padding: 16 }}>
      <h1>Questions</h1>
      {questions.length === 0 ? <p>No questions yet.</p> : (
        <ul>
          {questions.map(q => (
            <li key={q.question_id}>
              <Link to={`/questions/${q.question_id}`}>{q.question}</Link> — <small>by {q.username || 'Unknown'}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
