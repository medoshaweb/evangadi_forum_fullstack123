import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { QuestionProvider } from './context/QuestionContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import QuestionDetail from './pages/QuestionDetail';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <QuestionProvider>
          <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
            <Link to="/" style={{ marginRight: 8 }}>Home</Link>
            <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
            <Link to="/signup">Signup</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/questions/:id" element={<QuestionDetail />} />
          </Routes>
        </QuestionProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
