import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

export default function QuestionDetail() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [question, setQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [newAnswer, setNewAnswer] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const qRes = await api.get(`/questions/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        setQuestion(qRes.data);
        const aRes = await api.get(`/answers/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        setAnswers(aRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetch();
  }, [id, token]);

  const submitAnswer = async () => {
    try {
      await api.post('/answers', { question_id: id, answer: newAnswer }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setNewAnswer('');
      // refresh
      const aRes = await api.get(`/answers/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setAnswers(aRes.data);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to post answer');
    }
  };

  if (!question) return <div style={{ padding: 16 }}>Loading...</div>;

  return (
    <div style={{ padding: 16 }}>
      <h2>{question.question}</h2>
      <p>{question.question_description}</p>
      <h3>Answers</h3>
      <ul>
        {answers.map(a => <li key={a.answer_id}>{a.answer} — <small>{a.username}</small></li>)}
      </ul>
      <div>
        <textarea value={newAnswer} onChange={e=>setNewAnswer(e.target.value)} rows={4} cols={50} />
        <br />
        <button onClick={submitAnswer}>Post answer</button>
      </div>
    </div>
  );
}
