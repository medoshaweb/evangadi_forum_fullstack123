import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { AuthContext } from './AuthContext';

export const QuestionContext = createContext();

export const QuestionProvider = ({ children }) => {
  const [questions, setQuestions] = useState([]);
  const { token } = useContext(AuthContext);

  const fetchQuestions = async () => {
    try {
      const res = await api.get('/questions', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setQuestions(res.data);
    } catch (err) {
      console.error('Failed to fetch questions:', err);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [token]);

  return (
    <QuestionContext.Provider value={{ questions, fetchQuestions }}>
      {children}
    </QuestionContext.Provider>
  );
};
