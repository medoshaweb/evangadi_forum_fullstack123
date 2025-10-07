import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ username:'', first_name:'', last_name:'', email:'', password:'' });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert('Registered. Please login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Signup</h2>
      <form onSubmit={handle}>
        <input placeholder="Username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} /><br /><br />
        <input placeholder="First name" value={form.first_name} onChange={e=>setForm({...form, first_name:e.target.value})} /><br /><br />
        <input placeholder="Last name" value={form.last_name} onChange={e=>setForm({...form, last_name:e.target.value})} /><br /><br />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} /><br /><br />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} /><br /><br />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
}
